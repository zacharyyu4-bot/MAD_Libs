// Cloudflare Worker: serves the static game (dist/), /api/tts natural voice, and /api/sync KV storage.
import { generateSecMsGec, TRUSTED_CLIENT_TOKEN } from './secMsGec';

interface KVNamespaceLike {
  get: (key: string) => Promise<string | null>;
  put: (key: string, value: string) => Promise<void>;
}

interface Env {
  ASSETS: { fetch: (req: Request) => Promise<Response> };
  WORDBANK_KV?: KVNamespaceLike;
}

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

const WSS_BASE = 'https://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1';
const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0';

function escapeXml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function randomHex(bytes: number): string {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
}

const AUDIO_MARKER = new TextEncoder().encode('Path:audio\r\n');

function findMarker(buf: Uint8Array): number {
  const limit = Math.min(buf.length - AUDIO_MARKER.length, 300);
  outer: for (let i = 0; i <= limit; i++) {
    for (let j = 0; j < AUDIO_MARKER.length; j++) {
      if (buf[i + j] !== AUDIO_MARKER[j]) continue outer;
    }
    return i + AUDIO_MARKER.length;
  }
  return -1;
}

async function synthesize(text: string, voice: string, rate: string, clockOffsetMs = 0): Promise<Uint8Array> {
  const gec = await generateSecMsGec(clockOffsetMs);
  const wsUrl = `${WSS_BASE}?TrustedClientToken=${TRUSTED_CLIENT_TOKEN}&Sec-MS-GEC=${gec}&Sec-MS-GEC-Version=2-143.0.3650.96&ConnectionId=${randomHex(16)}`;

  const resp = await fetch(wsUrl, {
    headers: {
      Upgrade: 'websocket',
      'User-Agent': USER_AGENT,
      Origin: 'chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold',
    },
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const ws = (resp as any).webSocket as WebSocket | null;
  if (!ws) {
    // Retry once using the server clock if the token was rejected for clock skew
    const serverDate = resp.headers.get('date');
    if (resp.status === 403 && serverDate && clockOffsetMs === 0) {
      return synthesize(text, voice, rate, Date.parse(serverDate) - Date.now());
    }
    throw new Error(`Edge TTS handshake failed: HTTP ${resp.status}`);
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (ws as any).accept();

  return new Promise<Uint8Array>((resolve, reject) => {
    const chunks: Uint8Array[] = [];
    const timer = setTimeout(() => {
      try {
        ws.close();
      } catch {
        /* ignore */
      }
      reject(new Error('Edge TTS synthesis timed out'));
    }, 12000);

    ws.addEventListener('message', (event: MessageEvent) => {
      const data = event.data;
      if (typeof data === 'string') {
        if (data.includes('Path:turn.end')) {
          clearTimeout(timer);
          ws.close();
          const total = chunks.reduce((n, c) => n + c.length, 0);
          if (total === 0) {
            reject(new Error('Empty TTS audio'));
            return;
          }
          const out = new Uint8Array(total);
          let offset = 0;
          for (const c of chunks) {
            out.set(c, offset);
            offset += c.length;
          }
          resolve(out);
        }
        return;
      }
      const buf = new Uint8Array(data as ArrayBuffer);
      const start = findMarker(buf);
      if (start >= 0) chunks.push(buf.subarray(start));
    });

    ws.addEventListener('error', () => {
      clearTimeout(timer);
      reject(new Error('Edge TTS WebSocket error'));
    });

    ws.addEventListener('close', () => {
      clearTimeout(timer);
    });

    ws.send(
      `Content-Type:application/json; charset=utf-8\r\nPath:speech.config\r\n\r\n` +
        JSON.stringify({
          context: {
            synthesis: {
              audio: {
                metadataoptions: { sentenceBoundaryEnabled: 'false', wordBoundaryEnabled: 'false' },
                outputFormat: 'audio-24khz-48kbitrate-mono-mp3',
              },
            },
          },
        })
    );

    const ssml =
      `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="en-US">` +
      `<voice name="${voice}"><prosody pitch="+0Hz" rate="${rate}" volume="100">${escapeXml(text)}</prosody></voice></speak>`;

    ws.send(
      `X-RequestId:${randomHex(16)}\r\nContent-Type:application/ssml+xml\r\nPath:ssml\r\n\r\n${ssml}`
    );
  });
}

async function handleTts(request: Request, url: URL): Promise<Response> {
  const text = (url.searchParams.get('text') || '').trim().slice(0, 400);
  const persona = url.searchParams.get('persona') || 'kid';
  const speed = url.searchParams.get('speed') || 'normal';

  if (!text) return new Response('Missing text', { status: 400 });

  // Edge cache: repeated words/sentences are served instantly and cost nothing
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const cache = (caches as any).default as Cache;
  const cacheKey = new Request(url.toString(), { method: 'GET' });
  const cached = await cache.match(cacheKey);
  if (cached) return cached;

  try {
    const voice = VOICE_MAP[persona] || VOICE_MAP.kid;
    const rate = RATE_MAP[speed] || RATE_MAP.normal;
    const audio = await synthesize(text, voice, rate);
    const response = new Response(audio, {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'Cache-Control': 'public, max-age=86400',
      },
    });
    await cache.put(cacheKey, response.clone());
    return response;
  } catch (err) {
    return new Response(`TTS Error: ${err instanceof Error ? err.message : 'Unknown error'}`, {
      status: 502,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }
}

const KV_STATE_KEY = 'wordbank_state_v1';
const KV_PIN_KEY = 'parent_admin_pin_v1';

async function handleSync(request: Request, env: Env): Promise<Response> {
  const kv = env.WORDBANK_KV;
  if (!kv) {
    if (request.method === 'GET') {
      return Response.json({ state: null, hasPin: false, kvConfigured: false });
    }
    return Response.json({ ok: false, error: 'WORDBANK_KV not bound' }, { status: 501 });
  }

  if (request.method === 'GET') {
    const [rawState, existingPin] = await Promise.all([kv.get(KV_STATE_KEY), kv.get(KV_PIN_KEY)]);
    let state = null;
    if (rawState) {
      try {
        state = JSON.parse(rawState);
      } catch {
        state = null;
      }
    }
    return Response.json(
      { state, hasPin: Boolean(existingPin), kvConfigured: true },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  }

  if (request.method === 'PUT') {
    const providedPin = (request.headers.get('X-Admin-Pin') || '').trim();
    const existingPin = await kv.get(KV_PIN_KEY);

    if (existingPin) {
      if (!providedPin) {
        return Response.json({ ok: false, error: 'PIN required' }, { status: 401 });
      }
      if (providedPin !== existingPin) {
        return Response.json({ ok: false, error: 'Invalid PIN' }, { status: 403 });
      }
    } else {
      if (providedPin.length < 4) {
        return Response.json({ ok: false, error: 'Set at least a 4-digit PIN' }, { status: 401 });
      }
      await kv.put(KV_PIN_KEY, providedPin);
    }

    const bodyText = await request.text();
    JSON.parse(bodyText); // validate JSON
    await kv.put(KV_STATE_KEY, bodyText);
    return Response.json({ ok: true });
  }

  return new Response('Method not allowed', { status: 405 });
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/api/tts') {
      return handleTts(request, url);
    }
    if (url.pathname === '/api/sync') {
      return handleSync(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};
