import { SpeechSpeed, VerbActionType, VoicePersona } from '../types/game';
import { SentenceToken } from './grammar';

const SPEED_RATES: Record<SpeechSpeed, number> = {
  slow: 0.72,
  normal: 0.92,
  fast: 1.12,
};

let audioCtx: AudioContext | null = null;
let activeFallbackTimer: number | null = null;
let activeAudioEl: HTMLAudioElement | null = null;
let playbackSeq = 0;

/** Client-side Blob URL cache for zero-latency repeated words */
const clientAudioCache = new Map<string, string>();

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/** Tactile Lego click SFX */
export function playSnapSound() {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(520, now);
  osc.frequency.exponentialRampToValueAtTime(180, now + 0.06);
  gain.gain.setValueAtTime(0.22, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.07);
}

/** Playful pop SFX on word click */
export function playPopSound() {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(340, now);
  osc.frequency.exponentialRampToValueAtTime(660, now + 0.08);
  gain.gain.setValueAtTime(0.15, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.1);
}

/** Magic sparkle chime for grammar transformation or celebration */
export function playMagicSound() {
  const ctx = getAudioContext();
  if (!ctx) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, i) => {
    const now = ctx.currentTime + i * 0.065;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.24);
  });
}

/** Fun synthesized action sound for verb stage animation */
export function playActionSound(action?: VerbActionType) {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  if (action === 'consume') {
    [0, 0.18].forEach((offset) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now + offset);
      osc.frequency.exponentialRampToValueAtTime(90, now + offset + 0.1);
      gain.gain.setValueAtTime(0.14, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.11);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + 0.12);
    });
    return;
  }

  if (action === 'launch' || action === 'bounce_on') {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.22);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.25);
    return;
  }

  playMagicSound();
}

export function stopSpeech() {
  playbackSeq += 1;
  if (activeFallbackTimer !== null) {
    window.clearInterval(activeFallbackTimer);
    activeFallbackTimer = null;
  }
  if (activeAudioEl) {
    activeAudioEl.pause();
    activeAudioEl.onended = null;
    activeAudioEl.onerror = null;
    activeAudioEl.ontimeupdate = null;
    activeAudioEl = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function getFallbackVoice(persona: VoicePersona): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  if (persona === 'kid') {
    return (
      voices.find((v) => /Ana/i.test(v.name) && v.lang.startsWith('en')) ||
      voices.find((v) => /Jenny|Aria|Samantha|Zira/i.test(v.name) && v.lang.startsWith('en')) ||
      voices.find((v) => v.lang === 'en-US') ||
      null
    );
  }
  if (persona === 'male') {
    return (
      voices.find((v) => /Guy|David|Mark|Daniel|Alex|Google UK English Male/i.test(v.name)) ||
      voices.find((v) => v.lang === 'en-US') ||
      null
    );
  }
  return (
    voices.find((v) => /Jenny|Aria|Samantha|Zira|Google US English/i.test(v.name)) ||
    voices.find((v) => v.lang === 'en-US') ||
    null
  );
}

async function fetchNeuralAudioUrl(
  text: string,
  speed: SpeechSpeed,
  persona: VoicePersona
): Promise<string> {
  const key = `${persona}|${speed}|${text}`;
  const cached = clientAudioCache.get(key);
  if (cached) return cached;

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 4500);
  try {
    const params = new URLSearchParams({ text, persona, speed });
    const res = await fetch(`/api/tts?${params.toString()}`, {
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    clientAudioCache.set(key, url);
    return url;
  } finally {
    window.clearTimeout(timer);
  }
}

function speakWithBrowserFallback(
  text: string,
  speed: SpeechSpeed,
  persona: VoicePersona,
  tokens?: SentenceToken[],
  onActiveTokenIndex?: (index: number) => void,
  onComplete?: () => void
) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onComplete?.();
    return;
  }

  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'en-US';
  utter.rate = SPEED_RATES[speed];
  utter.pitch = persona === 'kid' ? 1.32 : persona === 'male' ? 0.88 : 1.05;
  const voice = getFallbackVoice(persona);
  if (voice) utter.voice = voice;

  if (tokens && tokens.length > 0 && onActiveTokenIndex) {
    const tokenStarts: number[] = [];
    let cursor = 0;
    tokens.forEach((tok) => {
      tokenStarts.push(cursor);
      cursor += tok.text.length + 1;
    });
    let boundarySupported = false;
    let currentIdx = 0;

    utter.onstart = () => {
      onActiveTokenIndex(0);
      const approxMs = Math.max(250, Math.round(400 / SPEED_RATES[speed]));
      activeFallbackTimer = window.setInterval(() => {
        if (!boundarySupported) {
          currentIdx += 1;
          if (currentIdx < tokens.length) onActiveTokenIndex(currentIdx);
        }
      }, approxMs);
    };

    utter.onboundary = (event) => {
      if (event.name === 'word' || typeof event.charIndex === 'number') {
        boundarySupported = true;
        let matched = 0;
        for (let i = 0; i < tokenStarts.length; i++) {
          if (event.charIndex >= tokenStarts[i]) matched = i;
        }
        onActiveTokenIndex(matched);
      }
    };
  }

  utter.onend = () => {
    if (activeFallbackTimer !== null) {
      window.clearInterval(activeFallbackTimer);
      activeFallbackTimer = null;
    }
    onActiveTokenIndex?.(-1);
    onComplete?.();
  };

  utter.onerror = () => {
    if (activeFallbackTimer !== null) {
      window.clearInterval(activeFallbackTimer);
      activeFallbackTimer = null;
    }
    onActiveTokenIndex?.(-1);
    onComplete?.();
  };

  window.speechSynthesis.speak(utter);
}

/** Speak a single word using natural Edge Neural Voice (with instant cache + offline fallback) */
export function speakWord(
  text: string,
  speed: SpeechSpeed = 'normal',
  persona: VoicePersona = 'kid'
) {
  stopSpeech();
  const mySeq = playbackSeq;

  fetchNeuralAudioUrl(text, speed, persona)
    .then((url) => {
      if (mySeq !== playbackSeq) return;
      const audio = new Audio(url);
      activeAudioEl = audio;
      audio.play().catch(() => {
        if (mySeq === playbackSeq) {
          speakWithBrowserFallback(text, speed, persona);
        }
      });
    })
    .catch(() => {
      if (mySeq === playbackSeq) {
        speakWithBrowserFallback(text, speed, persona);
      }
    });
}

/** Speak a full sentence using natural Edge Neural Voice + karaoke token highlighting */
export function speakSentence(
  tokens: SentenceToken[],
  speed: SpeechSpeed = 'normal',
  persona: VoicePersona = 'kid',
  onActiveTokenIndex?: (index: number) => void,
  onComplete?: () => void
) {
  if (tokens.length === 0) {
    onComplete?.();
    return;
  }

  stopSpeech();
  const mySeq = playbackSeq;
  const fullText = `${tokens.map((t) => t.text).join(' ')}.`;

  // Precompute proportional weights for karaoke highlighting along audio timeline
  const weights = tokens.map((t) => Math.max(2, t.text.length));
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  const cumulative: number[] = [];
  let acc = 0;
  weights.forEach((w) => {
    acc += w / totalWeight;
    cumulative.push(acc);
  });

  fetchNeuralAudioUrl(fullText, speed, persona)
    .then((url) => {
      if (mySeq !== playbackSeq) return;
      const audio = new Audio(url);
      activeAudioEl = audio;

      audio.onplay = () => {
        if (mySeq === playbackSeq) onActiveTokenIndex?.(0);
      };

      audio.ontimeupdate = () => {
        if (mySeq !== playbackSeq || !audio.duration || !onActiveTokenIndex) return;
        const progress = Math.min(0.999, audio.currentTime / audio.duration);
        const idx = cumulative.findIndex((c) => progress < c);
        onActiveTokenIndex(idx >= 0 ? idx : tokens.length - 1);
      };

      audio.onended = () => {
        if (mySeq !== playbackSeq) return;
        activeAudioEl = null;
        onActiveTokenIndex?.(-1);
        onComplete?.();
      };

      audio.onerror = () => {
        if (mySeq !== playbackSeq) return;
        activeAudioEl = null;
        speakWithBrowserFallback(fullText, speed, persona, tokens, onActiveTokenIndex, onComplete);
      };

      audio.play().catch(() => {
        if (mySeq === playbackSeq) {
          speakWithBrowserFallback(fullText, speed, persona, tokens, onActiveTokenIndex, onComplete);
        }
      });
    })
    .catch(() => {
      if (mySeq === playbackSeq) {
        speakWithBrowserFallback(fullText, speed, persona, tokens, onActiveTokenIndex, onComplete);
      }
    });
}
