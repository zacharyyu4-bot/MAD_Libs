import { ColorSwatch, PosColorMap, PosType, SubTagMap } from '../types/game';

/** 10 child-friendly, accessible high-contrast Lego color swatches */
export const CHILD_SAFE_COLORS: ColorSwatch[] = [
  {
    id: 'royal-blue',
    name: '寶藍',
    bg: '#3B82F6',
    border: '#1D4ED8',
    stud: '#60A5FA',
    softBg: '#EFF6FF',
    softBorder: '#93C5FD',
    text: '#1D4ED8',
    onBgText: '#FFFFFF',
  },
  {
    id: 'coral-red',
    name: '珊瑚紅',
    bg: '#EF4444',
    border: '#B91C1C',
    stud: '#F87171',
    softBg: '#FEF2F2',
    softBorder: '#FCA5A5',
    text: '#B91C1C',
    onBgText: '#FFFFFF',
  },
  {
    id: 'leaf-green',
    name: '草木綠',
    bg: '#22C55E',
    border: '#15803D',
    stud: '#4ADE80',
    softBg: '#F0FDF4',
    softBorder: '#86EFAC',
    text: '#15803D',
    onBgText: '#FFFFFF',
  },
  {
    id: 'sunny-orange',
    name: '陽光橘',
    bg: '#F59E0B',
    border: '#B45309',
    stud: '#FBBF24',
    softBg: '#FFFBEB',
    softBorder: '#FCD34D',
    text: '#B45309',
    onBgText: '#FFFFFF',
  },
  {
    id: 'peach-pink',
    name: '蜜桃粉',
    bg: '#EC4899',
    border: '#BE185D',
    stud: '#F472B6',
    softBg: '#FDF2F8',
    softBorder: '#F9A8D4',
    text: '#BE185D',
    onBgText: '#FFFFFF',
  },
  {
    id: 'mint-emerald',
    name: '薄荷綠',
    bg: '#10B981',
    border: '#047857',
    stud: '#34D399',
    softBg: '#ECFDF5',
    softBorder: '#6EE7B7',
    text: '#047857',
    onBgText: '#FFFFFF',
  },
  {
    id: 'grape-purple',
    name: '葡萄紫',
    bg: '#A855F7',
    border: '#7E22CE',
    stud: '#C084FC',
    softBg: '#FAF5FF',
    softBorder: '#D8B4FE',
    text: '#7E22CE',
    onBgText: '#FFFFFF',
  },
  {
    id: 'sky-teal',
    name: '天空青',
    bg: '#06B6D4',
    border: '#0E7490',
    stud: '#22D3EE',
    softBg: '#ECFEFF',
    softBorder: '#67E8F9',
    text: '#0E7490',
    onBgText: '#FFFFFF',
  },
  {
    id: 'lemon-yellow',
    name: '檸檬黃',
    bg: '#EAB308',
    border: '#A16207',
    stud: '#FDE047',
    softBg: '#FEFCE8',
    softBorder: '#FDE047',
    text: '#854D0E',
    onBgText: '#422006',
  },
  {
    id: 'warm-cocoa',
    name: '暖可可',
    bg: '#92400E',
    border: '#78350F',
    stud: '#B45309',
    softBg: '#FEF3C7',
    softBorder: '#F59E0B',
    text: '#78350F',
    onBgText: '#FFFFFF',
  },
];

export const DEFAULT_POS_COLORS: PosColorMap = {
  subject: 'royal-blue',
  verb: 'coral-red',
  noun: 'leaf-green',
  adjective: 'sunny-orange',
  conjunction: 'lemon-yellow',
  adverb: 'peach-pink',
  preposition: 'mint-emerald',
  place: 'grape-purple',
  time: 'sky-teal',
  pronoun: 'royal-blue',
  auxiliary: 'warm-cocoa',
  determiner: 'sunny-orange',
};

export const POS_META: Record<
  PosType,
  { label: string; enLabel: string; hint: string; emoji: string }
> = {
  subject: {
    label: '主詞',
    enLabel: 'WHO',
    hint: '誰在做這件事？（與名詞字庫相通，怎麼配都好玩！）',
    emoji: '🐾',
  },
  verb: {
    label: '動詞',
    enLabel: 'DOES',
    hint: '做了什麼動作？',
    emoji: '⚡',
  },
  noun: {
    label: '名詞',
    enLabel: 'WHAT',
    hint: '對象是什麼？（與主詞字庫相通！）',
    emoji: '🎁',
  },
  adjective: {
    label: '形容詞',
    enLabel: 'ADJ',
    hint: '長什麼樣子？',
    emoji: '✨',
  },
  conjunction: {
    label: '連接詞',
    enLabel: 'CONJ',
    hint: '把詞或句子連起來（and / but / because...）',
    emoji: '🔗',
  },
  adverb: {
    label: '副詞',
    enLabel: 'ADV',
    hint: '怎麼做這個動作？（快慢／情緒）',
    emoji: '💨',
  },
  preposition: {
    label: '介係詞',
    enLabel: 'PREP',
    hint: '相對位置在哪裡？（上下／前後）',
    emoji: '🧭',
  },
  place: {
    label: '地點',
    enLabel: 'WHERE',
    hint: '在哪裡發生？',
    emoji: '📍',
  },
  time: {
    label: '時間',
    enLabel: 'WHEN',
    hint: '什麼時候發生？',
    emoji: '⏰',
  },
  pronoun: {
    label: '代名詞',
    enLabel: 'PRON',
    hint: '代替人或物（I / you / he / she / they...）',
    emoji: '👤',
  },
  auxiliary: {
    label: '助動詞/Be',
    enLabel: 'AUX',
    hint: '幫助表達時態、能力與狀態（is / can / will...）',
    emoji: '🔧',
  },
  determiner: {
    label: '限定詞',
    enLabel: 'DET',
    hint: '冠詞與數量詞（the / a / some / many / two...）',
    emoji: '🔢',
  },
};

export const POS_ORDER: PosType[] = [
  'subject',
  'verb',
  'noun',
  'adjective',
  'conjunction',
  'place',
  'time',
  'adverb',
  'preposition',
  'pronoun',
  'auxiliary',
  'determiner',
];

export const CORE_DAILY_TAG = '日常核心';

export const DEFAULT_SUB_TAGS: SubTagMap = {
  subject: [CORE_DAILY_TAG, '動物', '人物與職業', '奇幻角色', '食物飲料', '校園文具', '生活與玩具', '自然交通', 'Fry 常見詞'],
  verb: [CORE_DAILY_TAG, '吃喝日常', '運動動作', '互動與學習', 'Fry 常見詞'],
  noun: [CORE_DAILY_TAG, '食物飲料', '校園文具', '生活與玩具', '自然交通', '動物', '人物與職業', '奇幻角色', 'Fry 常見詞'],
  adjective: [CORE_DAILY_TAG, '大小外觀', '顏色', '情緒與狀態', 'Fry 常見詞'],
  conjunction: [CORE_DAILY_TAG, '並列轉折', '因果條件', '時間連接'],
  adverb: [CORE_DAILY_TAG, '速度節奏', '情緒與方式', '聲音程度', 'Fry 常見詞'],
  preposition: [CORE_DAILY_TAG, '上下內外', '前後旁邊', '方向與伴隨', 'Fry 常見詞'],
  place: [CORE_DAILY_TAG, '居家室內', '校園社區', '自然與奇幻', 'Fry 常見詞'],
  time: [CORE_DAILY_TAG, '一天時段', '過去與未來', '季節天氣', '頻率與節日', 'Fry 常見詞'],
  pronoun: [CORE_DAILY_TAG, '人稱主格', '受格與所有格', '指示與疑問', '不定代名詞'],
  auxiliary: [CORE_DAILY_TAG, 'Be 動詞', '助動詞', '否定縮寫'],
  determiner: [CORE_DAILY_TAG, '冠詞', '數量與範圍', '數字序數'],
};

export function getWordTags(word: { subTag?: string; tags?: string[] }): string[] {
  if (word.tags && word.tags.length > 0) return word.tags;
  return word.subTag ? [word.subTag] : [];
}

export function getSwatchById(id: string): ColorSwatch {
  return CHILD_SAFE_COLORS.find((c) => c.id === id) ?? CHILD_SAFE_COLORS[0];
}
