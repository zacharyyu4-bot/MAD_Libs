import React from 'react';
import { WordItem } from '../types/game';
import { DOODLE_MAP } from './doodles/DoodlePaths';
import { PosDoodleIcon } from './doodles/UiDoodles';
import { useCustomDoodleAsset } from '../hooks/useCustomDoodleAsset';

interface DoodleIconProps {
  word: WordItem;
  className?: string;
  /** 'ink' = black hand-drawn line art (for white paper stage); 'brick' = crisp line icon inheriting brick text color */
  variant?: 'ink' | 'brick';
}

/**
 * Smart keyword-to-doodle matcher so Fry Sight Words & newly uploaded words
 * automatically reuse matching hand-drawn line-art icons instead of emojis!
 */
const KEYWORD_TO_DOODLE_ID: Record<string, string> = {
  dog: 'sub-dog',
  dogs: 'sub-dog',
  cat: 'sub-cat',
  cats: 'sub-cat',
  rabbit: 'sub-rabbit',
  lion: 'sub-lion',
  elephant: 'sub-elephant',
  panda: 'sub-panda',
  monkey: 'sub-monkey',
  frog: 'sub-frog',
  penguin: 'sub-penguin',
  unicorn: 'sub-unicorn',
  horse: 'sub-unicorn',
  octopus: 'sub-octopus',
  fish: 'sub-octopus',
  dinosaur: 'sub-dinosaur',
  robot: 'sub-robot',
  machine: 'sub-robot',
  engine: 'sub-robot',
  alien: 'sub-alien',
  boy: 'sub-boy',
  son: 'sub-boy',
  brother: 'sub-boy',
  man: 'sub-boy',
  men: 'sub-boy',
  father: 'sub-boy',
  uncle: 'sub-boy',
  sir: 'sub-boy',
  king: 'sub-boy',
  girl: 'sub-girl',
  sister: 'sub-girl',
  mother: 'sub-girl',
  woman: 'sub-girl',
  women: 'sub-girl',
  lady: 'sub-girl',
  wife: 'sub-girl',
  grandma: 'sub-grandma',
  teacher: 'sub-teacher',
  astronaut: 'sub-astronaut',
  apple: 'noun-apple',
  fruit: 'noun-apple',
  pizza: 'noun-pizza',
  banana: 'noun-banana',
  cake: 'noun-cake',
  cookie: 'noun-cake',
  hamburger: 'noun-hamburger',
  ice: 'adj-icy',
  milk: 'noun-icecream',
  water: 'verb-wash',
  book: 'noun-book',
  page: 'noun-book',
  story: 'noun-book',
  dictionary: 'noun-book',
  paper: 'noun-homework',
  letter: 'noun-homework',
  note: 'noun-homework',
  pencil: 'noun-pencil',
  write: 'noun-pencil',
  draw: 'verb-paint',
  paint: 'verb-paint',
  car: 'noun-car',
  truck: 'noun-car',
  train: 'noun-car',
  wheels: 'noun-skateboard',
  ball: 'noun-ball',
  star: 'noun-star',
  stars: 'noun-star',
  flower: 'noun-flower',
  flowers: 'noun-flower',
  rose: 'noun-flower',
  plant: 'noun-flower',
  tree: 'place-park',
  forest: 'place-jungle',
  sun: 'time-noon',
  moon: 'place-moon',
  night: 'time-midnight',
  morning: 'time-morning',
  rain: 'time-rainy',
  snow: 'time-snowy',
  winter: 'time-snowy',
  summer: 'time-noon',
  spring: 'noun-flower',
  fire: 'adj-spicy',
  hot: 'adj-spicy',
  cold: 'adj-icy',
  heart: 'verb-hug',
  love: 'verb-hug',
  music: 'verb-sing-to',
  song: 'verb-sing-to',
  sing: 'verb-sing-to',
  melody: 'verb-sing-to',
  bed: 'place-bedroom',
  house: 'place-castle',
  home: 'place-castle',
  building: 'place-castle',
  school: 'place-classroom',
  class: 'place-classroom',
  room: 'place-bedroom',
  sea: 'place-beach',
  ocean: 'place-beach',
  river: 'place-beach',
  lake: 'place-beach',
  waves: 'place-beach',
  eat: 'verb-eat',
  food: 'verb-eat',
  kick: 'verb-kick',
  run: 'verb-chase',
  walk: 'verb-chase',
  chase: 'verb-chase',
  jump: 'verb-jump-on',
  wash: 'verb-wash',
  clean: 'verb-wash',
  wear: 'verb-wear',
  hat: 'verb-wear',
  throw: 'verb-throw',
  hug: 'verb-hug',
  kiss: 'verb-kiss',
  red: 'adj-spicy',
  blue: 'adj-icy',
  yellow: 'adj-golden',
  gold: 'adj-golden',
  purple: 'adj-purple',
  big: 'adj-giant',
  large: 'adj-giant',
  huge: 'adj-giant',
  giant: 'adj-giant',
  small: 'adj-tiny',
  little: 'adj-tiny',
  tiny: 'adj-tiny',
  happy: 'adv-happily',
  smile: 'adv-happily',
  fast: 'adv-quickly',
  quick: 'adv-quickly',
  quickly: 'adv-quickly',
  slowly: 'adv-slowly',
  loud: 'adv-loudly',
  loudly: 'adv-loudly',
  quiet: 'adv-quietly',
  quietly: 'adv-quietly',
  on: 'prep-on',
  upon: 'prep-on',
  under: 'prep-under',
  below: 'prep-under',
  in: 'prep-in',
  into: 'prep-in',
  inside: 'prep-inside',
  within: 'prep-inside',
  above: 'prep-above',
  over: 'prep-above',
  behind: 'prep-behind',
  near: 'prep-near',
  beside: 'prep-beside',
  around: 'prep-around',
  outside: 'prep-outside',
  between: 'prep-next-to',
};

export function resolveDoodleId(word: WordItem): string | null {
  if (DOODLE_MAP[word.id]) return word.id;
  const clean = word.text.toLowerCase().trim();
  if (KEYWORD_TO_DOODLE_ID[clean] && DOODLE_MAP[KEYWORD_TO_DOODLE_ID[clean]]) {
    return KEYWORD_TO_DOODLE_ID[clean];
  }
  const first = clean.split(/\s+/)[0];
  if (KEYWORD_TO_DOODLE_ID[first] && DOODLE_MAP[KEYWORD_TO_DOODLE_ID[first]]) {
    return KEYWORD_TO_DOODLE_ID[first];
  }
  return null;
}

export const DoodleIcon: React.FC<DoodleIconProps> = ({
  word,
  className = 'w-8 h-8',
  variant = 'ink',
}) => {
  const customAssetSrc = useCustomDoodleAsset(word.id);

  // Custom Google Flow / uploaded artwork image support
  const imgSrc = word.visual.type === 'image' ? word.visual.value : customAssetSrc;
  if (imgSrc) {
    return (
      <img
        src={imgSrc}
        alt={word.text}
        className={`${className} object-contain`}
      />
    );
  }

  const matchedId = resolveDoodleId(word);
  if (matchedId) {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        stroke="currentColor"
        strokeWidth={variant === 'brick' ? 3.8 : 3.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-label={word.text}
      >
        {DOODLE_MAP[matchedId]}
      </svg>
    );
  }

  // Unified zero-emoji hand-drawn POS doodle fallback!
  return <PosDoodleIcon pos={word.pos} className={className} />;
};
