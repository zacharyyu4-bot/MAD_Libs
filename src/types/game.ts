export type PosType =
  | 'subject'
  | 'verb'
  | 'noun'
  | 'adjective'
  | 'conjunction'
  | 'adverb'
  | 'preposition'
  | 'place'
  | 'time'
  | 'pronoun'
  | 'auxiliary'
  | 'determiner';

export type DifficultyLevel = 1 | 2 | 3;

export type SpeechSpeed = 'slow' | 'normal' | 'fast';

export type VoicePersona = 'kid' | 'female' | 'male';

export interface VisualAsset {
  type: 'emoji' | 'svg' | 'image';
  value: string;
}

export type MicroAnimType =
  | 'bounce'
  | 'wiggle'
  | 'spin'
  | 'chomp'
  | 'float'
  | 'pulse'
  | 'shake'
  | 'sparkle'
  | 'zoom';

export type VerbActionType =
  | 'consume'
  | 'launch'
  | 'affection'
  | 'chase'
  | 'bounce_on'
  | 'paint'
  | 'wash'
  | 'wear'
  | 'fly_with'
  | 'sing_to'
  | 'sleep'
  | 'swim'
  | 'laugh'
  | 'tumble';

export type AdjEffectType =
  | 'giant'
  | 'tiny'
  | 'sleepy'
  | 'stinky'
  | 'purple'
  | 'rainbow'
  | 'icy'
  | 'fiery'
  | 'bouncy'
  | 'invisible'
  | 'golden'
  | 'angry';

export type AdverbStyleType =
  | 'fast'
  | 'slow'
  | 'happy'
  | 'loud'
  | 'quiet'
  | 'wild'
  | 'gentle';

export type PrepPositionType =
  | 'on'
  | 'under'
  | 'in'
  | 'behind'
  | 'next_to'
  | 'above'
  | 'in_front';

export type PlaceSceneType =
  | 'park'
  | 'moon'
  | 'bathtub'
  | 'classroom'
  | 'kitchen'
  | 'jungle'
  | 'castle'
  | 'beach'
  | 'zoo'
  | 'bedroom';

export type TimeMoodType =
  | 'morning'
  | 'noon'
  | 'sunset'
  | 'midnight'
  | 'rainy'
  | 'snowy'
  | 'party'
  | 'stormy';

export type BodyRigType = 'biped' | 'quadruped';

export type TenseType = 'present' | 'past' | 'future';

export type VerbFormChoice = 'base' | 'present_s' | 'past' | 'future';

export type DeterminerChoice = 'the' | 'a' | 'an' | 'my' | 'none';

export interface WordItem {
  id: string;
  text: string;
  zh: string;
  pos: PosType;
  subTag?: string;
  tags?: string[];
  grade?: string;
  visual: VisualAsset;
  microAnim: MicroAnimType;
  plural?: boolean;
  uncountable?: boolean;
  properNoun?: boolean;
  thirdPerson?: string;
  /** Irregular or explicit past tense form (e.g., eat -> ate) */
  pastTense?: string;
  /** Default preposition needed when this verb/place/time is used without explicit prep in Lv1/Lv2 */
  defaultPrep?: string;
  /** Whether a place/time naturally takes 'the' / 'a' / 'my' before it when combined with defaultPrep */
  defaultArticle?: string;
  /** Time word tense hint: past (yesterday), present (every day), future (tomorrow) */
  tense?: TenseType;
  bodyRig?: BodyRigType;
  verbAction?: VerbActionType;
  adjEffect?: AdjEffectType;
  adverbStyle?: AdverbStyleType;
  prepPosition?: PrepPositionType;
  placeScene?: PlaceSceneType;
  timeMood?: TimeMoodType;
  isCustom?: boolean;
}

export type SlotKey =
  | 'subjectDet'
  | 'subjectAdj'
  | 'subject'
  | 'auxiliary'
  | 'verb'
  | 'nounAdj'
  | 'noun'
  | 'conjunction'
  | 'adverb'
  | 'preposition'
  | 'place'
  | 'time';

export interface SentenceDraft {
  subjectDet?: WordItem | null;
  subjectAdj?: WordItem | null;
  subject?: WordItem | null;
  auxiliary?: WordItem | null;
  verb?: WordItem | null;
  nounAdj?: WordItem | null;
  noun?: WordItem | null;
  conjunction?: WordItem | null;
  adverb?: WordItem | null;
  preposition?: WordItem | null;
  place?: WordItem | null;
  time?: WordItem | null;
}

export interface StorySentenceTemplate {
  id: string;
  prefix?: string;
  fixed?: Partial<Record<SlotKey, string>>;
  blanks: SlotKey[];
}

export interface StoryTemplate {
  id: string;
  title: string;
  titleEn: string;
  emoji: string;
  description: string;
  sentences: StorySentenceTemplate[];
  isCustom?: boolean;
}

export interface ColorSwatch {
  id: string;
  name: string;
  bg: string;
  border: string;
  stud: string;
  softBg: string;
  softBorder: string;
  text: string;
  onBgText: string;
}

export type PosColorMap = Record<PosType, string>;
export type SubTagMap = Record<PosType, string[]>;
