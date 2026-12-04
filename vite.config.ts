import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';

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
    },
    configurePreviewServer(server) {
      server.middlewares.use(handleTtsMiddleware);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), edgeTtsPlugin()],
});
