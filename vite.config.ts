import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import fs from 'fs';
import path from 'path';

const VOICE_MAP: Record<string, string> = {
  kid: 'en-US-AnaNeural',
  female: 'en-US-JennyNeural',
  male: 'en-US-GuyNeural',
};

const RATE_MAP: Record<string, string> = {
  slow: '-22%',
  normal: '-4%',
  fast: '+12%',
};

const ttsMemoryCache = new Map<string, Buffer>();

function edgeTtsPlugin(): Plugin {
  const handleTtsMiddleware = async (
    req: { url?: string },
    res: {
      statusCode: number;
      setHeader: (k: string, v: string) => void;
      end: (chunk?: Buffer | string) => void;
    },
    next: () => void
  ) => {
    if (!req.url || !req.url.startsWith('/api/tts')) {
      return next();
    }

    try {
      const parsed = new URL(req.url, 'http://localhost');
      const text = (parsed.searchParams.get('text') || '').trim().slice(0, 400);
      const persona = parsed.searchParams.get('persona') || 'kid';
      const speed = parsed.searchParams.get('speed') || 'normal';

      if (!text) {
        res.statusCode = 400;
        res.end('Missing text');
        return;
      }

      const voice = VOICE_MAP[persona] || VOICE_MAP.kid;
      const rate = RATE_MAP[speed] || RATE_MAP.normal;
      const cacheKey = `${voice}|${rate}|${text}`;

      const cached = ttsMemoryCache.get(cacheKey);
      if (cached) {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'audio/mpeg');
        res.setHeader('Cache-Control', 'public, max-age=86400');
        res.end(cached);
        return;
      }

      const tts = new MsEdgeTTS({ connectionTimeoutMs: 8000, synthesisTimeoutMs: 12000 });
      await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
      const { audioStream } = tts.toStream(text, { rate });

      const chunks: Buffer[] = [];
      await new Promise<void>((resolve, reject) => {
        audioStream.on('data', (chunk: Buffer) => chunks.push(Buffer.from(chunk)));
        audioStream.on('end', () => resolve());
        audioStream.on('error', (err: Error) => reject(err));
      });
      tts.close();

      const audioBuffer = Buffer.concat(chunks);
      if (audioBuffer.length === 0) {
        throw new Error('Empty TTS audio buffer');
      }

      if (ttsMemoryCache.size > 200) {
        const firstKey = ttsMemoryCache.keys().next().value;
        if (firstKey) ttsMemoryCache.delete(firstKey);
      }
      ttsMemoryCache.set(cacheKey, audioBuffer);

      res.statusCode = 200;
      res.setHeader('Content-Type', 'audio/mpeg');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.end(audioBuffer);
    } catch (err) {
      res.statusCode = 502;
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.end(`TTS Error: ${err instanceof Error ? err.message : 'Unknown error'}`);
    }
  };

  return {
    name: 'edge-neural-tts',
    configureServer(server) {
      server.middlewares.use(handleTtsMiddleware);
      server.middlewares.use((req, res, next) => {
        if (!req.url || !req.url.startsWith('/api/sync')) return next();
        const syncFile = path.resolve('.local-sync.json');
        const readStore = (): { state: unknown; pin: string } => {
          try {
            if (fs.existsSync(syncFile)) {
              return JSON.parse(fs.readFileSync(syncFile, 'utf-8'));
            }
          } catch {
            /* ignore */
          }
          return { state: null, pin: '' };
        };

        if (req.method === 'GET') {
          const store = readStore();
          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/json');
          res.end(
            JSON.stringify({
              state: store.state,
              hasPin: Boolean(store.pin),
              kvConfigured: true,
            })
          );
          return;
        }

        if (req.method === 'PUT') {
          const chunks: Buffer[] = [];
          req.on('data', (c: Buffer) => chunks.push(c));
          req.on('end', () => {
            const store = readStore();
            const providedPin = String(req.headers['x-admin-pin'] || '').trim();
            if (store.pin && providedPin !== store.pin) {
              res.statusCode = providedPin ? 403 : 401;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ ok: false }));
              return;
            }
            if (!store.pin && providedPin.length < 4) {
              res.statusCode = 401;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ ok: false }));
              return;
            }
            const nextState = JSON.parse(Buffer.concat(chunks).toString('utf-8'));
            fs.writeFileSync(
              syncFile,
              JSON.stringify({ state: nextState, pin: store.pin || providedPin })
            );
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ ok: true }));
          });
          return;
        }

        res.statusCode = 405;
        res.end();
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use(handleTtsMiddleware);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), edgeTtsPlugin()],
});
