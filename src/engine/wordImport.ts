import nlp from 'compromise';
import {
  AdjEffectType,
  BodyRigType,
  MicroAnimType,
  PosType,
  StorySentenceTemplate,
  StoryTemplate,
  VerbActionType,
  WordItem,
} from '../types/game';

export interface ImageRecognitionResult {
  rawText: string;
  words: WordItem[];
  stories: StoryTemplate[];
  engineUsed: 'offline' | 'gemini';
}

const DEFAULT_EMOJI_BY_POS: Record<PosType, string> = {
  subject: '🐾',
  verb: '⚡',
  noun: '🎁',
  adjective: '✨',
  conjunction: '🔗',
  adverb: '💨',
  preposition: '🧭',
  place: '📍',
  time: '⏰',
  pronoun: '👤',
  auxiliary: '🔧',
  determiner: '🔢',
};

const QUICK_EMOJI_MAP: Record<string, string> = {
  dog: '🐶',
  cat: '🐱',
  bird: '🐦',
  fish: '🐟',
  bear: '🐻',
  lion: '🦁',
  tiger: '🐯',
  elephant: '🐘',
  rabbit: '🐰',
  pig: '🐷',
  cow: '🐮',
  duck: '🦆',
  boy: '👦',
  girl: '👧',
  baby: '👶',
  king: '🤴',
  queen: '👸',
  monster: '👾',
  dragon: '🐉',
  ghost: '👻',
  apple: '🍎',
  banana: '🍌',
  cake: '🍰',
  cookie: '🍪',
  milk: '🥛',
  water: '💧',
  book: '📖',
  pencil: '✏️',
  ball: '⚽',
  car: '🚗',
  bus: '🚌',
  train: '🚂',
  star: '⭐',
  flower: '🌸',
  tree: '🌳',
  shoe: '👟',
  hat: '👒',
  phone: '📱',
  eat: '🍽️',
  drink: '🥤',
  run: '🏃',
  jump: '🦘',
  sleep: '😴',
  swim: '🏊',
  fly: '🕊️',
  sing: '🎤',
  dance: '💃',
  read: '📖',
  draw: '🎨',
  play: '🎮',
  cook: '🍳',
  big: '🏔️',
  small: '🔍',
  happy: '😊',
  sad: '😢',
  fast: '⚡',
  slow: '🐢',
  hot: '🔥',
  cold: '🧊',
  red: '🔴',
  blue: '🔵',
  green: '🟢',
  yellow: '🟡',
  funny: '🤡',
  cute: '🥰',
};

function guessEmoji(text: string, pos: PosType): string {
  const lower = text.toLowerCase().trim();
  if (QUICK_EMOJI_MAP[lower]) return QUICK_EMOJI_MAP[lower];
  const first = lower.split(/\s+/)[0];
  if (QUICK_EMOJI_MAP[first]) return QUICK_EMOJI_MAP[first];
  return DEFAULT_EMOJI_BY_POS[pos];
}

function guessVerbAction(text: string): VerbActionType {
  const w = text.toLowerCase();
  if (/eat|drink|bite|lick|chew|taste/.test(w)) return 'consume';
  if (/kick|throw|toss|push|hit|shoot/.test(w)) return 'launch';
  if (/hug|kiss|love|pet|like/.test(w)) return 'affection';
  if (/chase|run|follow|catch/.test(w)) return 'chase';
  if (/jump|hop|bounce|step/.test(w)) return 'bounce_on';
  if (/paint|draw|color/.test(w)) return 'paint';
  if (/wash|clean|splash/.test(w)) return 'wash';
  if (/wear|put on/.test(w)) return 'wear';
  if (/sing|talk|shout|read/.test(w)) return 'sing_to';
  return 'bounce_on';
}

function guessAdjEffect(text: string): AdjEffectType {
  const w = text.toLowerCase();
  if (/big|giant|huge|tall|fat/.test(w)) return 'giant';
  if (/small|tiny|little|short/.test(w)) return 'tiny';
  if (/sleep|tired|lazy/.test(w)) return 'sleepy';
  if (/stink|smell|dirty/.test(w)) return 'stinky';
  if (/purple|violet/.test(w)) return 'purple';
  if (/cold|ice|icy|cool|frozen/.test(w)) return 'icy';
  if (/hot|spicy|fire|warm/.test(w)) return 'fiery';
  if (/angry|mad|scary/.test(w)) return 'angry';
  if (/gold|shiny|bright|happy|cute/.test(w)) return 'golden';
  if (/fast|bouncy|funny|silly/.test(w)) return 'bouncy';
  return 'rainbow';
}

function guessBodyRig(text: string): BodyRigType {
  const w = text.toLowerCase();
  if (
    /dog|cat|puppy|kitten|lion|tiger|bear|panda|wolf|fox|horse|unicorn|cow|pig|sheep|goat|deer|elephant|giraffe|rabbit|bunny|frog|turtle|mouse|hamster|monkey|zebra|hippo|rhino|camel|donkey/.test(
      w
    )
  ) {
    return 'quadruped';
  }
  return 'biped';
}

export function createCustomWord(input: {
  text: string;
  zh?: string;
  pos: PosType;
  subTag?: string;
  emoji?: string;
  microAnim?: MicroAnimType;
  bodyRig?: BodyRigType;
  verbAction?: VerbActionType;
}): WordItem {
  const cleanText = input.text.trim();
  const id = `custom-${input.pos}-${cleanText.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Math.random()
    .toString(36)
    .slice(2, 6)}`;

  return {
    id,
    text: cleanText,
    zh: input.zh?.trim() || cleanText,
    pos: input.pos,
    subTag: input.subTag?.trim() || undefined,
    visual: {
      type: 'emoji',
      value: input.emoji?.trim() || guessEmoji(cleanText, input.pos),
    },
    microAnim: input.microAnim || 'bounce',
    bodyRig: input.pos === 'subject' ? input.bodyRig || guessBodyRig(cleanText) : undefined,
    verbAction: input.pos === 'verb' ? input.verbAction || guessVerbAction(cleanText) : undefined,
    adjEffect: input.pos === 'adjective' ? guessAdjEffect(cleanText) : undefined,
    adverbStyle: input.pos === 'adverb' ? 'happy' : undefined,
    prepPosition: input.pos === 'preposition' ? 'next_to' : undefined,
    placeScene: input.pos === 'place' ? 'park' : undefined,
    timeMood: input.pos === 'time' ? 'morning' : undefined,
    isCustom: true,
  };
}

/** Classify raw English text into words & Mad Libs sentences using compromise NLP */
export function analyzeTextToWordsAndStories(
  rawText: string,
  engineUsed: 'offline' | 'gemini' = 'offline'
): ImageRecognitionResult {
  const wordsMap = new Map<string, WordItem>();
  const storySentences: StorySentenceTemplate[] = [];

  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.replace(/[^a-zA-Z0-9\s,'".!?-]/g, ' ').replace(/\s+/g, ' ').trim())
    .filter((l) => l.length >= 2);

  const addCandidate = (text: string, pos: PosType) => {
    const clean = text.toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g, '').trim();
    if (clean.length < 2 || clean.length > 26) return;
    if (/^(the|a|an|is|are|am|was|were|be|to|of|and|or|but|it|this|that)$/.test(clean)) return;
    const key = `${pos}:${clean}`;
    if (!wordsMap.has(key)) {
      wordsMap.set(key, createCustomWord({ text: clean, pos }));
    }
  };

  lines.forEach((line, idx) => {
    const doc = nlp(line);
    const wordCount = line.split(/\s+/).length;

    // Detect place phrases like "in the park", "at school", "on the table"
    if (/^(in|on|at|under|near)\s+/i.test(line) && wordCount <= 4) {
      if (/(morning|night|noon|evening|day|week|monday|sunday|summer|winter|birthday|lunch|dinner|breakfast)/i.test(line)) {
        addCandidate(line, 'time');
      } else {
        addCandidate(line, 'place');
      }
      return;
    }

    // If it looks like a full sentence (4+ words with verb and noun)
    const verbs = doc.verbs().toInfinitive().out('array') as string[];
    const nouns = doc.nouns().toSingular().out('array') as string[];
    const adjs = doc.adjectives().out('array') as string[];

    if (wordCount >= 4 && verbs.length > 0 && nouns.length > 0) {
      // Extract words from the sentence
      verbs.forEach((v) => addCandidate(v.split(/\s+/)[0], 'verb'));
      adjs.forEach((a) => addCandidate(a, 'adjective'));
      nouns.forEach((n, i) => {
        const cleaned = n.replace(/^(a|an|the|my|your|his|her)\s+/i, '').trim();
        addCandidate(cleaned, i === 0 ? 'subject' : 'noun');
      });

      // Also build a Mad Libs blank sentence template from this recognized sentence!
      const blanks: StorySentenceTemplate['blanks'] =
        adjs.length > 0 ? ['subjectAdj', 'subject', 'verb', 'noun'] : ['subject', 'verb', 'noun'];
      if (/(in|on|at)\s/i.test(line)) {
        blanks.push('place');
      }
      storySentences.push({
        id: `ocr-sent-${idx}-${Date.now()}`,
        prefix: idx === 0 ? 'Look!' : idx === 1 ? 'Then,' : 'And,',
        blanks,
      });
      return;
    }

    // Otherwise treat line as single word or short vocabulary item(s)
    const tokens = line.split(/[,;/]+/).map((t) => t.trim()).filter(Boolean);
    tokens.forEach((tok) => {
      const tDoc = nlp(tok);
      if (tDoc.verbs().length > 0 && tDoc.nouns().length === 0) {
        addCandidate(tDoc.verbs().toInfinitive().out('text') || tok, 'verb');
      } else if (tDoc.adjectives().length > 0 && tDoc.nouns().length === 0) {
        addCandidate(tok, 'adjective');
      } else if (/(morning|night|midnight|today|tomorrow|winter|summer|birthday)/i.test(tok)) {
        addCandidate(tok, 'time');
      } else if (/(park|school|zoo|beach|home|kitchen|room|moon|castle)/i.test(tok)) {
        addCandidate(tok.startsWith('in ') || tok.startsWith('at ') ? tok : `in the ${tok}`, 'place');
      } else if (/(dog|cat|bird|boy|girl|teacher|robot|alien|panda|monkey|frog|lion|bear|king|queen|mom|dad)/i.test(tok)) {
        addCandidate(tok, 'subject');
      } else {
        addCandidate(tok, 'noun');
      }
    });
  });

  const stories: StoryTemplate[] = [];
  if (storySentences.length > 0) {
    stories.push({
      id: `custom-story-${Date.now()}`,
      title: '圖片辨識自訂故事',
      titleEn: 'My Photo Story',
      emoji: '📸',
      description: `從上傳的圖片自動轉換的 ${storySentences.length} 句 Mad Libs 句型！`,
      sentences: storySentences.slice(0, 5),
      isCustom: true,
    });
  }

  return {
    rawText,
    words: Array.from(wordsMap.values()),
    stories,
    engineUsed,
  };
}

/** Engine 1 (Default, Free, Offline): Tesseract.js OCR + compromise NLP */
export async function recognizeImageOffline(
  file: File,
  onProgress?: (pct: number, statusText: string) => void
): Promise<ImageRecognitionResult> {
  onProgress?.(10, '正在載入離線文字辨識引擎...');
  const Tesseract = await import('tesseract.js');
  const result = await Tesseract.recognize(file, 'eng', {
    logger: (m) => {
      if (m.status === 'recognizing text' && typeof m.progress === 'number') {
        onProgress?.(20 + Math.round(m.progress * 70), '正在辨識圖片中的英文單字與句子...');
      }
    },
  });

  onProgress?.(95, '正在自動分類詞性與句型...');
  const rawText = result.data.text || '';
  const parsed = analyzeTextToWordsAndStories(rawText, 'offline');
  onProgress?.(100, '辨識完成！');
  return parsed;
}

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const base64 = dataUrl.split(',')[1] || '';
      resolve(base64);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/** Engine 2 (Optional): Gemini Vision API for high-accuracy textbook/handwriting extraction */
export async function recognizeImageWithGemini(
  file: File,
  apiKey: string,
  onProgress?: (pct: number, statusText: string) => void
): Promise<ImageRecognitionResult> {
  onProgress?.(20, '正在準備圖片...');
  const base64 = await fileToBase64(file);
  const mimeType = file.type || 'image/jpeg';

  onProgress?.(50, '正在透過 Gemini AI 精準辨識單字、詞性與句型...');

  const prompt = `You are helping an elementary-school English Mad Libs game.
Inspect this image (textbook page, flashcard, worksheet, or handwritten note) and extract:
1. English vocabulary words or short phrases, classified into one of these 6 POS categories: "subject" (animals/people/characters), "verb" (base form action), "noun" (objects/food/things), "adjective", "place" (prepositional phrase like "in the park"), "time" (like "in the morning").
2. If there are full English sentences, also convert them into a short Mad Libs story template.

Return ONLY valid JSON (no markdown fences) with this schema:
{
  "rawText": "transcribed text",
  "words": [
    { "text": "elephant", "zh": "大象", "pos": "subject", "emoji": "🐘" }
  ],
  "storyTitle": "Optional Traditional Chinese title if sentences found",
  "storySentences": [
    { "prefix": "First,", "blanks": ["subjectAdj", "subject", "verb", "noun"] }
  ]
}`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
    apiKey.trim()
  )}`;

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            { text: prompt },
            { inline_data: { mime_type: mimeType, data: base64 } },
          ],
        },
      ],
      generationConfig: {
        responseMimeType: 'application/json',
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini API 錯誤 (${res.status}): ${errText.slice(0, 140)}`);
  }

  const data = await res.json();
  const textOut: string = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
  onProgress?.(90, '正在整理辨識結果...');

  const parsedJson = JSON.parse(textOut);
  const validPos: PosType[] = [
    'subject',
    'verb',
    'noun',
    'adjective',
    'conjunction',
    'adverb',
    'preposition',
    'place',
    'time',
    'pronoun',
    'auxiliary',
    'determiner',
  ];

  const words: WordItem[] = Array.isArray(parsedJson.words)
    ? parsedJson.words
        .filter((w: { text?: string; pos?: string }) => w?.text && validPos.includes(w.pos as PosType))
        .map((w: { text: string; zh?: string; pos: PosType; emoji?: string }) =>
          createCustomWord({
            text: w.text,
            zh: w.zh || w.text,
            pos: w.pos,
            emoji: w.emoji,
          })
        )
    : [];

  const stories: StoryTemplate[] = [];
  if (Array.isArray(parsedJson.storySentences) && parsedJson.storySentences.length > 0) {
    stories.push({
      id: `ai-story-${Date.now()}`,
      title: parsedJson.storyTitle || 'AI 圖片自訂故事',
      titleEn: 'AI Photo Story',
      emoji: '🪄',
      description: '由 Gemini 視覺辨識從圖片自動轉換的 Mad Libs 故事模板！',
      sentences: parsedJson.storySentences.slice(0, 5).map(
        (s: { prefix?: string; blanks?: StorySentenceTemplate['blanks'] }, idx: number) => ({
          id: `ai-sent-${idx}-${Date.now()}`,
          prefix: s.prefix || (idx === 0 ? 'First,' : 'Then,'),
          blanks:
            Array.isArray(s.blanks) && s.blanks.length > 0
              ? s.blanks
              : ['subject', 'verb', 'noun'],
        })
      ),
      isCustom: true,
    });
  }

  onProgress?.(100, 'AI 辨識完成！');
  return {
    rawText: parsedJson.rawText || '',
    words,
    stories,
    engineUsed: 'gemini',
  };
}

/** Parse uploaded JSON or CSV word list */
export async function parseWordsFromDataFile(file: File): Promise<WordItem[]> {
  const text = await file.text();
  const validPos: PosType[] = [
    'subject',
    'verb',
    'noun',
    'adjective',
    'conjunction',
    'adverb',
    'preposition',
    'place',
    'time',
    'pronoun',
    'auxiliary',
    'determiner',
  ];

  if (file.name.toLowerCase().endsWith('.json')) {
    const raw = JSON.parse(text);
    const list = Array.isArray(raw) ? raw : raw.words || [];
    return list
      .filter((item: { text?: string; pos?: string }) => item?.text && validPos.includes(item.pos as PosType))
      .map((item: { text: string; zh?: string; pos: PosType; emoji?: string }) =>
        createCustomWord({
          text: item.text,
          zh: item.zh,
          pos: item.pos,
          emoji: item.emoji,
        })
      );
  }

  // CSV format: text,pos,zh,emoji (header optional)
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const out: WordItem[] = [];
  lines.forEach((line, idx) => {
    const cols = line.split(',').map((c) => c.trim().replace(/^"|"$/g, ''));
    if (idx === 0 && cols[0].toLowerCase() === 'text') return;
    const wordText = cols[0];
    const posCandidate = (cols[1] || 'noun').toLowerCase() as PosType;
    const pos: PosType = validPos.includes(posCandidate) ? posCandidate : 'noun';
    const zh = cols[2] || wordText;
    const emoji = cols[3] || undefined;
    if (wordText) {
      out.push(createCustomWord({ text: wordText, pos, zh, emoji }));
    }
  });
  return out;
}
