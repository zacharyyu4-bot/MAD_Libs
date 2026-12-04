import { StoryTemplate } from '../types/game';

export const INITIAL_STORIES: StoryTemplate[] = [
  {
    id: 'story-crazy-morning',
    title: '早上的超級大災難',
    titleEn: 'The Crazy Morning Disaster',
    emoji: '🥞',
    description: '今天早上一起床，家裡就發生了不可思議的搞笑事件！',
    sentences: [
      {
        id: 'cm-1',
        prefix: 'First,',
        fixed: { time: 'time-morning' },
        blanks: ['subjectAdj', 'subject', 'verb', 'noun', 'place'],
      },
      {
        id: 'cm-2',
        prefix: 'Suddenly,',
        blanks: ['subject', 'verb', 'nounAdj', 'noun'],
      },
      {
        id: 'cm-3',
        prefix: 'Finally,',
        fixed: { place: 'place-classroom' },
        blanks: ['subject', 'verb', 'noun', 'time'],
      },
    ],
  },
  {
    id: 'story-alien-school',
    title: '外星人來上學',
    titleEn: 'Alien Visits Our School',
    emoji: '🛸',
    description: '外星轉學生來到學校，結果把教室搞得天翻地覆！',
    sentences: [
      {
        id: 'as-1',
        prefix: 'One day,',
        fixed: { subject: 'sub-alien', place: 'place-classroom' },
        blanks: ['subjectAdj', 'verb', 'nounAdj', 'noun'],
      },
      {
        id: 'as-2',
        prefix: 'Next,',
        blanks: ['subject', 'verb', 'noun', 'place'],
      },
      {
        id: 'as-3',
        prefix: 'In the end,',
        blanks: ['subjectAdj', 'subject', 'verb', 'noun', 'time'],
      },
    ],
  },
  {
    id: 'story-secret-kitchen',
    title: '半夜的秘密廚房',
    titleEn: 'Midnight Secret Kitchen',
    emoji: '🍕',
    description: '半夜十二點，廚房裡傳來奇怪的聲音，原來大家在開派對！',
    sentences: [
      {
        id: 'sk-1',
        prefix: 'Shhh!',
        fixed: { place: 'place-kitchen', time: 'time-midnight' },
        blanks: ['subject', 'verb', 'nounAdj', 'noun'],
      },
      {
        id: 'sk-2',
        prefix: 'Then,',
        blanks: ['subjectAdj', 'subject', 'verb', 'noun'],
      },
      {
        id: 'sk-3',
        prefix: 'Surprise!',
        blanks: ['subject', 'verb', 'noun', 'place', 'time'],
      },
    ],
  },
];
