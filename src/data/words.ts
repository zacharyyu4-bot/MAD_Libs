import { WordItem } from '../types/game';
import { CORE_DAILY_TAG } from './colors';
import { FRY_SIGHT_WORDS } from './frySightWords';

/**
 * Taiwan Elementary School Grades 1–6 (國小 1~6 年級) + Fry's 1–1000 Sight Words
 * Organized across 12 POS main categories with thematic sub-tags.
 */
const CORE_WORDS: WordItem[] = [
  // ==================== 1. SUBJECTS (主詞 - 28詞) ====================
  // 動物
  { id: 'sub-dog', text: 'dog', zh: '狗狗', pos: 'subject', subTag: '動物', grade: 'G1-2', visual: { type: 'emoji', value: '🐶' }, microAnim: 'bounce', bodyRig: 'quadruped' },
  { id: 'sub-cat', text: 'cat', zh: '貓咪', pos: 'subject', subTag: '動物', grade: 'G1-2', visual: { type: 'emoji', value: '🐱' }, microAnim: 'wiggle', bodyRig: 'quadruped' },
  { id: 'sub-rabbit', text: 'rabbit', zh: '兔子', pos: 'subject', subTag: '動物', grade: 'G1-2', visual: { type: 'emoji', value: '🐰' }, microAnim: 'bounce', bodyRig: 'quadruped' },
  { id: 'sub-pig', text: 'pig', zh: '小豬', pos: 'subject', subTag: '動物', grade: 'G1-2', visual: { type: 'emoji', value: '🐷' }, microAnim: 'wiggle', bodyRig: 'quadruped' },
  { id: 'sub-bird', text: 'bird', zh: '小鳥', pos: 'subject', subTag: '動物', grade: 'G1-2', visual: { type: 'emoji', value: '🐦' }, microAnim: 'float', bodyRig: 'biped' },
  { id: 'sub-duck', text: 'duck', zh: '鴨子', pos: 'subject', subTag: '動物', grade: 'G1-2', visual: { type: 'emoji', value: '🦆' }, microAnim: 'wiggle', bodyRig: 'biped' },
  { id: 'sub-frog', text: 'frog', zh: '青蛙', pos: 'subject', subTag: '動物', grade: 'G1-2', visual: { type: 'emoji', value: '🐸' }, microAnim: 'bounce', bodyRig: 'quadruped' },
  { id: 'sub-panda', text: 'panda', zh: '熊貓', pos: 'subject', subTag: '動物', grade: 'G3-4', visual: { type: 'emoji', value: '🐼' }, microAnim: 'wiggle', bodyRig: 'quadruped' },
  { id: 'sub-monkey', text: 'monkey', zh: '猴子', pos: 'subject', subTag: '動物', grade: 'G3-4', visual: { type: 'emoji', value: '🐵' }, microAnim: 'bounce', bodyRig: 'quadruped' },
  { id: 'sub-lion', text: 'lion', zh: '獅子', pos: 'subject', subTag: '動物', grade: 'G3-4', visual: { type: 'emoji', value: '🦁' }, microAnim: 'shake', bodyRig: 'quadruped' },
  { id: 'sub-tiger', text: 'tiger', zh: '老虎', pos: 'subject', subTag: '動物', grade: 'G3-4', visual: { type: 'emoji', value: '🐯' }, microAnim: 'bounce', bodyRig: 'quadruped' },
  { id: 'sub-elephant', text: 'elephant', zh: '大象', pos: 'subject', subTag: '動物', grade: 'G3-4', visual: { type: 'emoji', value: '🐘' }, microAnim: 'pulse', bodyRig: 'quadruped' },
  { id: 'sub-penguin', text: 'penguin', zh: '企鵝', pos: 'subject', subTag: '動物', grade: 'G3-4', visual: { type: 'emoji', value: '🐧' }, microAnim: 'wiggle', bodyRig: 'biped' },
  { id: 'sub-octopus', text: 'octopus', zh: '章魚', pos: 'subject', subTag: '動物', grade: 'G5-6', visual: { type: 'emoji', value: '🐙' }, microAnim: 'float', bodyRig: 'biped' },
  { id: 'sub-bear', text: 'bear', zh: '熊', pos: 'subject', subTag: '動物', grade: 'G1-2', visual: { type: 'emoji', value: '🐻' }, microAnim: 'bounce', bodyRig: 'quadruped' },

  // 人物與職業
  { id: 'sub-boy', text: 'boy', zh: '男孩', pos: 'subject', subTag: '人物與職業', grade: 'G1-2', visual: { type: 'emoji', value: '👦' }, microAnim: 'bounce', bodyRig: 'biped' },
  { id: 'sub-girl', text: 'girl', zh: '女孩', pos: 'subject', subTag: '人物與職業', grade: 'G1-2', visual: { type: 'emoji', value: '👧' }, microAnim: 'bounce', bodyRig: 'biped' },
  { id: 'sub-grandma', text: 'Grandma', zh: '阿嬤', pos: 'subject', subTag: '人物與職業', grade: 'G1-2', visual: { type: 'emoji', value: '👵' }, microAnim: 'pulse', properNoun: true, bodyRig: 'biped' },
  { id: 'sub-teacher', text: 'teacher', zh: '老師', pos: 'subject', subTag: '人物與職業', grade: 'G1-2', visual: { type: 'emoji', value: '🧑‍🏫' }, microAnim: 'pulse', bodyRig: 'biped' },
  { id: 'sub-doctor', text: 'doctor', zh: '醫生', pos: 'subject', subTag: '人物與職業', grade: 'G3-4', visual: { type: 'emoji', value: '🧑‍⚕️' }, microAnim: 'pulse', bodyRig: 'biped' },
  { id: 'sub-chef', text: 'chef', zh: '廚師', pos: 'subject', subTag: '人物與職業', grade: 'G3-4', visual: { type: 'emoji', value: '🧑‍🍳' }, microAnim: 'wiggle', bodyRig: 'biped' },
  { id: 'sub-astronaut', text: 'astronaut', zh: '太空人', pos: 'subject', subTag: '人物與職業', grade: 'G5-6', visual: { type: 'emoji', value: '🧑‍🚀' }, microAnim: 'float', bodyRig: 'biped' },
  { id: 'sub-police', text: 'police officer', zh: '警察', pos: 'subject', subTag: '人物與職業', grade: 'G5-6', visual: { type: 'emoji', value: '👮' }, microAnim: 'pulse', bodyRig: 'biped' },

  // 奇幻角色
  { id: 'sub-robot', text: 'robot', zh: '機器人', pos: 'subject', subTag: '奇幻角色', grade: 'G3-4', visual: { type: 'emoji', value: '🤖' }, microAnim: 'shake', bodyRig: 'biped' },
  { id: 'sub-alien', text: 'alien', zh: '外星人', pos: 'subject', subTag: '奇幻角色', grade: 'G3-4', visual: { type: 'emoji', value: '👽' }, microAnim: 'float', bodyRig: 'biped' },
  { id: 'sub-dinosaur', text: 'dinosaur', zh: '恐龍', pos: 'subject', subTag: '奇幻角色', grade: 'G3-4', visual: { type: 'emoji', value: '🦖' }, microAnim: 'bounce', bodyRig: 'biped' },
  { id: 'sub-unicorn', text: 'unicorn', zh: '獨角獸', pos: 'subject', subTag: '奇幻角色', grade: 'G5-6', visual: { type: 'emoji', value: '🦄' }, microAnim: 'sparkle', bodyRig: 'quadruped' },
  { id: 'sub-monster', text: 'monster', zh: '怪獸', pos: 'subject', subTag: '奇幻角色', grade: 'G3-4', visual: { type: 'emoji', value: '👾' }, microAnim: 'shake', bodyRig: 'biped' },

  // ==================== 2. VERBS (動詞 - 24詞，純單字不含介係詞，含過去式詞態) ====================
  // 吃喝日常
  { id: 'verb-eat', text: 'eat', zh: '吃掉', pos: 'verb', subTag: '吃喝日常', grade: 'G1-2', visual: { type: 'emoji', value: '🍽️' }, microAnim: 'chomp', pastTense: 'ate', verbAction: 'consume' },
  { id: 'verb-drink', text: 'drink', zh: '喝掉', pos: 'verb', subTag: '吃喝日常', grade: 'G1-2', visual: { type: 'emoji', value: '🥤' }, microAnim: 'chomp', pastTense: 'drank', verbAction: 'consume' },
  { id: 'verb-lick', text: 'lick', zh: '舔一口', pos: 'verb', subTag: '吃喝日常', grade: 'G3-4', visual: { type: 'emoji', value: '👅' }, microAnim: 'chomp', pastTense: 'licked', verbAction: 'consume' },
  { id: 'verb-cook', text: 'cook', zh: '煮', pos: 'verb', subTag: '吃喝日常', grade: 'G3-4', visual: { type: 'emoji', value: '🍳' }, microAnim: 'wiggle', pastTense: 'cooked', verbAction: 'wash' },
  { id: 'verb-wash', text: 'wash', zh: '洗泡泡', pos: 'verb', subTag: '吃喝日常', grade: 'G1-2', visual: { type: 'emoji', value: '🫧' }, microAnim: 'float', thirdPerson: 'washes', pastTense: 'washed', verbAction: 'wash' },
  { id: 'verb-wear', text: 'wear', zh: '戴在頭上', pos: 'verb', subTag: '吃喝日常', grade: 'G3-4', visual: { type: 'emoji', value: '🎩' }, microAnim: 'bounce', pastTense: 'wore', verbAction: 'wear' },
  { id: 'verb-buy', text: 'buy', zh: '買', pos: 'verb', subTag: '吃喝日常', grade: 'G3-4', visual: { type: 'emoji', value: '🛍️' }, microAnim: 'bounce', pastTense: 'bought', verbAction: 'wear' },
  { id: 'verb-clean', text: 'clean', zh: '打掃', pos: 'verb', subTag: '吃喝日常', grade: 'G3-4', visual: { type: 'emoji', value: '🧹' }, microAnim: 'wiggle', pastTense: 'cleaned', verbAction: 'wash' },

  // 運動動作
  { id: 'verb-kick', text: 'kick', zh: '踢飛', pos: 'verb', subTag: '運動動作', grade: 'G1-2', visual: { type: 'emoji', value: '🦵' }, microAnim: 'shake', pastTense: 'kicked', verbAction: 'launch' },
  { id: 'verb-throw', text: 'throw', zh: '丟出去', pos: 'verb', subTag: '運動動作', grade: 'G3-4', visual: { type: 'emoji', value: '💨' }, microAnim: 'spin', pastTense: 'threw', verbAction: 'launch' },
  { id: 'verb-catch', text: 'catch', zh: '接住', pos: 'verb', subTag: '運動動作', grade: 'G3-4', visual: { type: 'emoji', value: '🧤' }, microAnim: 'bounce', thirdPerson: 'catches', pastTense: 'caught', verbAction: 'affection' },
  { id: 'verb-chase', text: 'chase', zh: '追著跑', pos: 'verb', subTag: '運動動作', grade: 'G3-4', visual: { type: 'emoji', value: '🏃' }, microAnim: 'wiggle', pastTense: 'chased', verbAction: 'chase' },
  { id: 'verb-jump-on', text: 'jump', zh: '跳', pos: 'verb', subTag: '運動動作', grade: 'G1-2', visual: { type: 'emoji', value: '🦘' }, microAnim: 'bounce', thirdPerson: 'jumps', pastTense: 'jumped', defaultPrep: 'on', verbAction: 'bounce_on' },
  { id: 'verb-push', text: 'push', zh: '推開', pos: 'verb', subTag: '運動動作', grade: 'G3-4', visual: { type: 'emoji', value: '✋' }, microAnim: 'shake', thirdPerson: 'pushes', pastTense: 'pushed', verbAction: 'launch' },
  { id: 'verb-ride', text: 'ride', zh: '騎', pos: 'verb', subTag: '運動動作', grade: 'G3-4', visual: { type: 'emoji', value: '🚲' }, microAnim: 'zoom', pastTense: 'rode', verbAction: 'bounce_on' },
  { id: 'verb-dance-with', text: 'dance', zh: '跳舞', pos: 'verb', subTag: '運動動作', grade: 'G1-2', visual: { type: 'emoji', value: '💃' }, microAnim: 'wiggle', thirdPerson: 'dances', pastTense: 'danced', defaultPrep: 'with', verbAction: 'sing_to' },

  // 互動與學習
  { id: 'verb-hug', text: 'hug', zh: '抱抱', pos: 'verb', subTag: '互動與學習', grade: 'G1-2', visual: { type: 'emoji', value: '🤗' }, microAnim: 'pulse', pastTense: 'hugged', verbAction: 'affection' },
  { id: 'verb-kiss', text: 'kiss', zh: '親親', pos: 'verb', subTag: '互動與學習', grade: 'G1-2', visual: { type: 'emoji', value: '💋' }, microAnim: 'pulse', thirdPerson: 'kisses', pastTense: 'kissed', verbAction: 'affection' },
  { id: 'verb-paint', text: 'paint', zh: '塗鴉', pos: 'verb', subTag: '互動與學習', grade: 'G1-2', visual: { type: 'emoji', value: '🎨' }, microAnim: 'wiggle', pastTense: 'painted', verbAction: 'paint' },
  { id: 'verb-draw', text: 'draw', zh: '畫畫', pos: 'verb', subTag: '互動與學習', grade: 'G1-2', visual: { type: 'emoji', value: '✏️' }, microAnim: 'wiggle', pastTense: 'drew', verbAction: 'paint' },
  { id: 'verb-read', text: 'read', zh: '閱讀', pos: 'verb', subTag: '互動與學習', grade: 'G1-2', visual: { type: 'emoji', value: '📖' }, microAnim: 'pulse', pastTense: 'read', verbAction: 'sing_to' },
  { id: 'verb-sing-to', text: 'sing', zh: '唱歌', pos: 'verb', subTag: '互動與學習', grade: 'G1-2', visual: { type: 'emoji', value: '🎤' }, microAnim: 'sparkle', thirdPerson: 'sings', pastTense: 'sang', defaultPrep: 'to', verbAction: 'sing_to' },
  { id: 'verb-find', text: 'find', zh: '找到', pos: 'verb', subTag: '互動與學習', grade: 'G3-4', visual: { type: 'emoji', value: '🔎' }, microAnim: 'zoom', pastTense: 'found', verbAction: 'affection' },
  { id: 'verb-share', text: 'share', zh: '分享', pos: 'verb', subTag: '互動與學習', grade: 'G5-6', visual: { type: 'emoji', value: '🤝' }, microAnim: 'pulse', pastTense: 'shared', verbAction: 'affection' },

  // ==================== 3. NOUNS (名詞 - 30詞) ====================
  // 食物飲料
  { id: 'noun-apple', text: 'apple', zh: '蘋果', pos: 'noun', subTag: '食物飲料', grade: 'G1-2', visual: { type: 'emoji', value: '🍎' }, microAnim: 'wiggle' },
  { id: 'noun-banana', text: 'banana', zh: '香蕉', pos: 'noun', subTag: '食物飲料', grade: 'G1-2', visual: { type: 'emoji', value: '🍌' }, microAnim: 'wiggle' },
  { id: 'noun-pizza', text: 'pizza', zh: '披薩', pos: 'noun', subTag: '食物飲料', grade: 'G1-2', visual: { type: 'emoji', value: '🍕' }, microAnim: 'spin' },
  { id: 'noun-hamburger', text: 'hamburger', zh: '漢堡', pos: 'noun', subTag: '食物飲料', grade: 'G3-4', visual: { type: 'emoji', value: '🍔' }, microAnim: 'chomp' },
  { id: 'noun-cake', text: 'cake', zh: '蛋糕', pos: 'noun', subTag: '食物飲料', grade: 'G1-2', visual: { type: 'emoji', value: '🍰' }, microAnim: 'bounce' },
  { id: 'noun-cookie', text: 'cookie', zh: '餅乾', pos: 'noun', subTag: '食物飲料', grade: 'G1-2', visual: { type: 'emoji', value: '🍪' }, microAnim: 'chomp' },
  { id: 'noun-icecream', text: 'ice cream', zh: '冰淇淋', pos: 'noun', subTag: '食物飲料', grade: 'G1-2', visual: { type: 'emoji', value: '🍦' }, microAnim: 'float', uncountable: true },
  { id: 'noun-milk', text: 'milk', zh: '牛奶', pos: 'noun', subTag: '食物飲料', grade: 'G1-2', visual: { type: 'emoji', value: '🥛' }, microAnim: 'wiggle', uncountable: true },
  { id: 'noun-broccoli', text: 'broccoli', zh: '花椰菜', pos: 'noun', subTag: '食物飲料', grade: 'G3-4', visual: { type: 'emoji', value: '🥦' }, microAnim: 'bounce', uncountable: true },
  { id: 'noun-egg', text: 'egg', zh: '雞蛋', pos: 'noun', subTag: '食物飲料', grade: 'G1-2', visual: { type: 'emoji', value: '🥚' }, microAnim: 'wiggle' },
  { id: 'noun-watermelon', text: 'watermelon', zh: '西瓜', pos: 'noun', subTag: '食物飲料', grade: 'G3-4', visual: { type: 'emoji', value: '🍉' }, microAnim: 'bounce' },

  // 校園文具
  { id: 'noun-book', text: 'book', zh: '書本', pos: 'noun', subTag: '校園文具', grade: 'G1-2', visual: { type: 'emoji', value: '📖' }, microAnim: 'pulse' },
  { id: 'noun-pencil', text: 'pencil', zh: '鉛筆', pos: 'noun', subTag: '校園文具', grade: 'G1-2', visual: { type: 'emoji', value: '✏️' }, microAnim: 'wiggle' },
  { id: 'noun-eraser', text: 'eraser', zh: '橡皮擦', pos: 'noun', subTag: '校園文具', grade: 'G1-2', visual: { type: 'emoji', value: '🧽' }, microAnim: 'shake' },
  { id: 'noun-backpack', text: 'backpack', zh: '書包', pos: 'noun', subTag: '校園文具', grade: 'G3-4', visual: { type: 'emoji', value: '🎒' }, microAnim: 'bounce' },
  { id: 'noun-homework', text: 'homework', zh: '功課', pos: 'noun', subTag: '校園文具', grade: 'G3-4', visual: { type: 'emoji', value: '📝' }, microAnim: 'shake', uncountable: true },
  { id: 'noun-ruler', text: 'ruler', zh: '尺', pos: 'noun', subTag: '校園文具', grade: 'G1-2', visual: { type: 'emoji', value: '📏' }, microAnim: 'wiggle' },

  // 生活與玩具
  { id: 'noun-sofa', text: 'sofa', zh: '沙發', pos: 'noun', subTag: '生活與玩具', grade: 'G3-4', visual: { type: 'emoji', value: '🛋️' }, microAnim: 'bounce' },
  { id: 'noun-sock', text: 'sock', zh: '臭襪子', pos: 'noun', subTag: '生活與玩具', grade: 'G1-2', visual: { type: 'emoji', value: '🧦' }, microAnim: 'wiggle' },
  { id: 'noun-toilet', text: 'toilet', zh: '馬桶', pos: 'noun', subTag: '生活與玩具', grade: 'G3-4', visual: { type: 'emoji', value: '🚽' }, microAnim: 'pulse' },
  { id: 'noun-umbrella', text: 'umbrella', zh: '雨傘', pos: 'noun', subTag: '生活與玩具', grade: 'G3-4', visual: { type: 'emoji', value: '☂️' }, microAnim: 'spin' },
  { id: 'noun-balloon', text: 'balloon', zh: '氣球', pos: 'noun', subTag: '生活與玩具', grade: 'G1-2', visual: { type: 'emoji', value: '🎈' }, microAnim: 'float' },
  { id: 'noun-ball', text: 'soccer ball', zh: '足球', pos: 'noun', subTag: '生活與玩具', grade: 'G1-2', visual: { type: 'emoji', value: '⚽' }, microAnim: 'bounce' },
  { id: 'noun-skateboard', text: 'skateboard', zh: '滑板', pos: 'noun', subTag: '生活與玩具', grade: 'G5-6', visual: { type: 'emoji', value: '🛹' }, microAnim: 'zoom' },
  { id: 'noun-guitar', text: 'guitar', zh: '吉他', pos: 'noun', subTag: '生活與玩具', grade: 'G5-6', visual: { type: 'emoji', value: '🎸' }, microAnim: 'wiggle' },

  // 自然交通
  { id: 'noun-car', text: 'car', zh: '汽車', pos: 'noun', subTag: '自然交通', grade: 'G1-2', visual: { type: 'emoji', value: '🚗' }, microAnim: 'zoom' },
  { id: 'noun-bicycle', text: 'bicycle', zh: '腳踏車', pos: 'noun', subTag: '自然交通', grade: 'G3-4', visual: { type: 'emoji', value: '🚲' }, microAnim: 'zoom' },
  { id: 'noun-train', text: 'train', zh: '火車', pos: 'noun', subTag: '自然交通', grade: 'G3-4', visual: { type: 'emoji', value: '🚂' }, microAnim: 'zoom' },
  { id: 'noun-flower', text: 'flower', zh: '花朵', pos: 'noun', subTag: '自然交通', grade: 'G1-2', visual: { type: 'emoji', value: '🌸' }, microAnim: 'float' },
  { id: 'noun-star', text: 'star', zh: '星星', pos: 'noun', subTag: '自然交通', grade: 'G1-2', visual: { type: 'emoji', value: '⭐' }, microAnim: 'sparkle' },

  // ==================== 4. ADJECTIVES (形容詞 - 22詞) ====================
  // 大小外觀
  { id: 'adj-giant', text: 'giant', zh: '巨大的', pos: 'adjective', subTag: '大小外觀', grade: 'G3-4', visual: { type: 'emoji', value: '🏔️' }, microAnim: 'zoom', adjEffect: 'giant' },
  { id: 'adj-big', text: 'big', zh: '大的', pos: 'adjective', subTag: '大小外觀', grade: 'G1-2', visual: { type: 'emoji', value: '⬆️' }, microAnim: 'zoom', adjEffect: 'giant' },
  { id: 'adj-tiny', text: 'tiny', zh: '超迷你的', pos: 'adjective', subTag: '大小外觀', grade: 'G3-4', visual: { type: 'emoji', value: '🔍' }, microAnim: 'pulse', adjEffect: 'tiny' },
  { id: 'adj-small', text: 'small', zh: '小的', pos: 'adjective', subTag: '大小外觀', grade: 'G1-2', visual: { type: 'emoji', value: '⬇️' }, microAnim: 'pulse', adjEffect: 'tiny' },
  { id: 'adj-cute', text: 'cute', zh: '可愛的', pos: 'adjective', subTag: '大小外觀', grade: 'G1-2', visual: { type: 'emoji', value: '🎀' }, microAnim: 'sparkle', adjEffect: 'rainbow' },
  { id: 'adj-invisible', text: 'invisible', zh: '隱形的', pos: 'adjective', subTag: '大小外觀', grade: 'G5-6', visual: { type: 'emoji', value: '👻' }, microAnim: 'float', adjEffect: 'invisible' },

  // 顏色
  { id: 'adj-red', text: 'red', zh: '紅色的', pos: 'adjective', subTag: '顏色', grade: 'G1-2', visual: { type: 'emoji', value: '🔴' }, microAnim: 'pulse', adjEffect: 'fiery' },
  { id: 'adj-blue', text: 'blue', zh: '藍色的', pos: 'adjective', subTag: '顏色', grade: 'G1-2', visual: { type: 'emoji', value: '🔵' }, microAnim: 'pulse', adjEffect: 'icy' },
  { id: 'adj-yellow', text: 'yellow', zh: '黃色的', pos: 'adjective', subTag: '顏色', grade: 'G1-2', visual: { type: 'emoji', value: '🟡' }, microAnim: 'pulse', adjEffect: 'golden' },
  { id: 'adj-green', text: 'green', zh: '綠色的', pos: 'adjective', subTag: '顏色', grade: 'G1-2', visual: { type: 'emoji', value: '🟢' }, microAnim: 'pulse', adjEffect: 'stinky' },
  { id: 'adj-purple', text: 'purple', zh: '紫色的', pos: 'adjective', subTag: '顏色', grade: 'G1-2', visual: { type: 'emoji', value: '🟣' }, microAnim: 'pulse', adjEffect: 'purple' },
  { id: 'adj-golden', text: 'golden', zh: '金閃閃的', pos: 'adjective', subTag: '顏色', grade: 'G5-6', visual: { type: 'emoji', value: '✨' }, microAnim: 'sparkle', adjEffect: 'golden' },
  { id: 'adj-rainbow', text: 'rainbow', zh: '彩虹的', pos: 'adjective', subTag: '顏色', grade: 'G3-4', visual: { type: 'emoji', value: '🌈' }, microAnim: 'sparkle', adjEffect: 'rainbow' },

  // 情緒與狀態
  { id: 'adj-happy', text: 'happy', zh: '開心的', pos: 'adjective', subTag: '情緒與狀態', grade: 'G1-2', visual: { type: 'emoji', value: '😊' }, microAnim: 'bounce', adjEffect: 'golden' },
  { id: 'adj-angry', text: 'angry', zh: '氣噗噗的', pos: 'adjective', subTag: '情緒與狀態', grade: 'G1-2', visual: { type: 'emoji', value: '💢' }, microAnim: 'shake', adjEffect: 'angry' },
  { id: 'adj-sleepy', text: 'sleepy', zh: '愛睏的', pos: 'adjective', subTag: '情緒與狀態', grade: 'G3-4', visual: { type: 'emoji', value: '💤' }, microAnim: 'float', adjEffect: 'sleepy' },
  { id: 'adj-hungry', text: 'hungry', zh: '肚子餓的', pos: 'adjective', subTag: '情緒與狀態', grade: 'G1-2', visual: { type: 'emoji', value: '🤤' }, microAnim: 'chomp', adjEffect: 'bouncy' },
  { id: 'adj-funny', text: 'funny', zh: '好笑的', pos: 'adjective', subTag: '情緒與狀態', grade: 'G3-4', visual: { type: 'emoji', value: '🤡' }, microAnim: 'wiggle', adjEffect: 'rainbow' },
  { id: 'adj-stinky', text: 'stinky', zh: '臭臭的', pos: 'adjective', subTag: '情緒與狀態', grade: 'G3-4', visual: { type: 'emoji', value: '💨' }, microAnim: 'wiggle', adjEffect: 'stinky' },
  { id: 'adj-icy', text: 'icy', zh: '冰冰的', pos: 'adjective', subTag: '情緒與狀態', grade: 'G3-4', visual: { type: 'emoji', value: '🧊' }, microAnim: 'shake', adjEffect: 'icy' },
  { id: 'adj-spicy', text: 'spicy', zh: '火辣的', pos: 'adjective', subTag: '情緒與狀態', grade: 'G5-6', visual: { type: 'emoji', value: '🔥' }, microAnim: 'shake', adjEffect: 'fiery' },
  { id: 'adj-bouncy', text: 'bouncy', zh: '彈跳的', pos: 'adjective', subTag: '情緒與狀態', grade: 'G3-4', visual: { type: 'emoji', value: '🏀' }, microAnim: 'bounce', adjEffect: 'bouncy' },

  // ==================== 5. ADVERBS (副詞 - 14詞) ====================
  // 速度節奏
  { id: 'adv-quickly', text: 'quickly', zh: '快速地', pos: 'adverb', subTag: '速度節奏', grade: 'G3-4', visual: { type: 'emoji', value: '⚡' }, microAnim: 'zoom', adverbStyle: 'fast' },
  { id: 'adv-slowly', text: 'slowly', zh: '慢慢地', pos: 'adverb', subTag: '速度節奏', grade: 'G3-4', visual: { type: 'emoji', value: '🐢' }, microAnim: 'float', adverbStyle: 'slow' },
  { id: 'adv-suddenly', text: 'suddenly', zh: '突然地', pos: 'adverb', subTag: '速度節奏', grade: 'G5-6', visual: { type: 'emoji', value: '💥' }, microAnim: 'shake', adverbStyle: 'fast' },
  { id: 'adv-early', text: 'early', zh: '提早地', pos: 'adverb', subTag: '速度節奏', grade: 'G3-4', visual: { type: 'emoji', value: '🌅' }, microAnim: 'bounce', adverbStyle: 'gentle' },

  // 情緒與方式
  { id: 'adv-happily', text: 'happily', zh: '開心地', pos: 'adverb', subTag: '情緒與方式', grade: 'G3-4', visual: { type: 'emoji', value: '😄' }, microAnim: 'bounce', adverbStyle: 'happy' },
  { id: 'adv-carefully', text: 'carefully', zh: '小心地', pos: 'adverb', subTag: '情緒與方式', grade: 'G5-6', visual: { type: 'emoji', value: '🧐' }, microAnim: 'pulse', adverbStyle: 'slow' },
  { id: 'adv-bravely', text: 'bravely', zh: '勇敢地', pos: 'adverb', subTag: '情緒與方式', grade: 'G5-6', visual: { type: 'emoji', value: '🦸' }, microAnim: 'zoom', adverbStyle: 'wild' },
  { id: 'adv-lazily', text: 'lazily', zh: '懶洋洋地', pos: 'adverb', subTag: '情緒與方式', grade: 'G5-6', visual: { type: 'emoji', value: '🦥' }, microAnim: 'float', adverbStyle: 'slow' },
  { id: 'adv-angrily', text: 'angrily', zh: '生氣地', pos: 'adverb', subTag: '情緒與方式', grade: 'G5-6', visual: { type: 'emoji', value: '😤' }, microAnim: 'shake', adverbStyle: 'wild' },
  { id: 'adv-politely', text: 'politely', zh: '有禮貌地', pos: 'adverb', subTag: '情緒與方式', grade: 'G5-6', visual: { type: 'emoji', value: '🎩' }, microAnim: 'pulse', adverbStyle: 'gentle' },

  // 聲音程度
  { id: 'adv-loudly', text: 'loudly', zh: '大聲地', pos: 'adverb', subTag: '聲音程度', grade: 'G3-4', visual: { type: 'emoji', value: '📢' }, microAnim: 'shake', adverbStyle: 'loud' },
  { id: 'adv-quietly', text: 'quietly', zh: '安靜地', pos: 'adverb', subTag: '聲音程度', grade: 'G3-4', visual: { type: 'emoji', value: '🤫' }, microAnim: 'float', adverbStyle: 'quiet' },
  { id: 'adv-wildly', text: 'wildly', zh: '瘋狂地', pos: 'adverb', subTag: '聲音程度', grade: 'G5-6', visual: { type: 'emoji', value: '🌪️' }, microAnim: 'spin', adverbStyle: 'wild' },
  { id: 'adv-gently', text: 'gently', zh: '溫柔地', pos: 'adverb', subTag: '聲音程度', grade: 'G5-6', visual: { type: 'emoji', value: '🪶' }, microAnim: 'float', adverbStyle: 'gentle' },

  // ==================== 6. PREPOSITIONS (介係詞 - 12詞) ====================
  // 上下內外
  { id: 'prep-on', text: 'on', zh: '在…上面', pos: 'preposition', subTag: '上下內外', grade: 'G1-2', visual: { type: 'emoji', value: '⬆️' }, microAnim: 'bounce', prepPosition: 'on' },
  { id: 'prep-under', text: 'under', zh: '在…下面', pos: 'preposition', subTag: '上下內外', grade: 'G1-2', visual: { type: 'emoji', value: '⬇️' }, microAnim: 'pulse', prepPosition: 'under' },
  { id: 'prep-in', text: 'in', zh: '在…裡面', pos: 'preposition', subTag: '上下內外', grade: 'G1-2', visual: { type: 'emoji', value: '📦' }, microAnim: 'pulse', prepPosition: 'in' },
  { id: 'prep-above', text: 'above', zh: '在…上方', pos: 'preposition', subTag: '上下內外', grade: 'G5-6', visual: { type: 'emoji', value: '☁️' }, microAnim: 'float', prepPosition: 'above' },

  // 前後旁邊
  { id: 'prep-next-to', text: 'next to', zh: '在…旁邊', pos: 'preposition', subTag: '前後旁邊', grade: 'G3-4', visual: { type: 'emoji', value: '↔️' }, microAnim: 'wiggle', prepPosition: 'next_to' },
  { id: 'prep-behind', text: 'behind', zh: '在…後面', pos: 'preposition', subTag: '前後旁邊', grade: 'G3-4', visual: { type: 'emoji', value: '⬅️' }, microAnim: 'wiggle', prepPosition: 'behind' },
  { id: 'prep-in-front-of', text: 'in front of', zh: '在…前面', pos: 'preposition', subTag: '前後旁邊', grade: 'G3-4', visual: { type: 'emoji', value: '➡️' }, microAnim: 'bounce', prepPosition: 'in_front' },
  { id: 'prep-near', text: 'near', zh: '在…附近', pos: 'preposition', subTag: '前後旁邊', grade: 'G3-4', visual: { type: 'emoji', value: '📍' }, microAnim: 'pulse', prepPosition: 'next_to' },
  { id: 'prep-beside', text: 'beside', zh: '在…一旁', pos: 'preposition', subTag: '前後旁邊', grade: 'G5-6', visual: { type: 'emoji', value: '🤝' }, microAnim: 'wiggle', prepPosition: 'next_to' },

  // 方向與伴隨
  { id: 'prep-around', text: 'around', zh: '繞著…周圍', pos: 'preposition', subTag: '方向與伴隨', grade: 'G5-6', visual: { type: 'emoji', value: '🔄' }, microAnim: 'spin', prepPosition: 'next_to' },
  { id: 'prep-outside', text: 'outside', zh: '在…外面', pos: 'preposition', subTag: '方向與伴隨', grade: 'G3-4', visual: { type: 'emoji', value: '🚪' }, microAnim: 'zoom', prepPosition: 'in_front' },
  { id: 'prep-inside', text: 'inside', zh: '在…內部', pos: 'preposition', subTag: '方向與伴隨', grade: 'G3-4', visual: { type: 'emoji', value: '🏠' }, microAnim: 'pulse', prepPosition: 'in' },

  // ==================== 7. PLACES (地點 - 16詞，純單字不含介係詞) ====================
  // 居家室內
  { id: 'place-kitchen', text: 'kitchen', zh: '廚房', pos: 'place', subTag: '居家室內', grade: 'G1-2', visual: { type: 'emoji', value: '🍳' }, microAnim: 'wiggle', defaultPrep: 'in', defaultArticle: 'the', placeScene: 'kitchen' },
  { id: 'place-bathtub', text: 'bathtub', zh: '浴缸', pos: 'place', subTag: '居家室內', grade: 'G3-4', visual: { type: 'emoji', value: '🛁' }, microAnim: 'wiggle', defaultPrep: 'in', defaultArticle: 'the', placeScene: 'bathtub' },
  { id: 'place-bedroom', text: 'bedroom', zh: '臥室', pos: 'place', subTag: '居家室內', grade: 'G1-2', visual: { type: 'emoji', value: '🛏️' }, microAnim: 'pulse', defaultPrep: 'in', defaultArticle: 'the', placeScene: 'bedroom' },
  { id: 'place-livingroom', text: 'living room', zh: '客廳', pos: 'place', subTag: '居家室內', grade: 'G3-4', visual: { type: 'emoji', value: '🛋️' }, microAnim: 'pulse', defaultPrep: 'in', defaultArticle: 'the', placeScene: 'bedroom' },

  // 校園社區
  { id: 'place-classroom', text: 'classroom', zh: '教室', pos: 'place', subTag: '校園社區', grade: 'G1-2', visual: { type: 'emoji', value: '🏫' }, microAnim: 'pulse', defaultPrep: 'in', defaultArticle: 'the', placeScene: 'classroom' },
  { id: 'place-library', text: 'library', zh: '圖書館', pos: 'place', subTag: '校園社區', grade: 'G3-4', visual: { type: 'emoji', value: '📚' }, microAnim: 'pulse', defaultPrep: 'in', defaultArticle: 'the', placeScene: 'classroom' },
  { id: 'place-park', text: 'park', zh: '公園', pos: 'place', subTag: '校園社區', grade: 'G1-2', visual: { type: 'emoji', value: '🌳' }, microAnim: 'float', defaultPrep: 'in', defaultArticle: 'the', placeScene: 'park' },
  { id: 'place-zoo', text: 'zoo', zh: '動物園', pos: 'place', subTag: '校園社區', grade: 'G1-2', visual: { type: 'emoji', value: '🦁' }, microAnim: 'bounce', defaultPrep: 'at', defaultArticle: 'the', placeScene: 'zoo' },
  { id: 'place-supermarket', text: 'supermarket', zh: '超市', pos: 'place', subTag: '校園社區', grade: 'G3-4', visual: { type: 'emoji', value: '🛒' }, microAnim: 'zoom', defaultPrep: 'at', defaultArticle: 'the', placeScene: 'classroom' },
  { id: 'place-hospital', text: 'hospital', zh: '醫院', pos: 'place', subTag: '校園社區', grade: 'G5-6', visual: { type: 'emoji', value: '🏥' }, microAnim: 'pulse', defaultPrep: 'at', defaultArticle: 'the', placeScene: 'classroom' },

  // 自然與奇幻
  { id: 'place-beach', text: 'beach', zh: '海灘', pos: 'place', subTag: '自然與奇幻', grade: 'G3-4', visual: { type: 'emoji', value: '🏖️' }, microAnim: 'float', defaultPrep: 'on', defaultArticle: 'the', placeScene: 'beach' },
  { id: 'place-jungle', text: 'jungle', zh: '叢林', pos: 'place', subTag: '自然與奇幻', grade: 'G3-4', visual: { type: 'emoji', value: '🌴' }, microAnim: 'bounce', defaultPrep: 'in', defaultArticle: 'the', placeScene: 'jungle' },
  { id: 'place-mountain', text: 'mountain', zh: '山上', pos: 'place', subTag: '自然與奇幻', grade: 'G3-4', visual: { type: 'emoji', value: '⛰️' }, microAnim: 'float', defaultPrep: 'on', defaultArticle: 'the', placeScene: 'park' },
  { id: 'place-moon', text: 'moon', zh: '月球', pos: 'place', subTag: '自然與奇幻', grade: 'G3-4', visual: { type: 'emoji', value: '🌕' }, microAnim: 'float', defaultPrep: 'on', defaultArticle: 'the', placeScene: 'moon' },
  { id: 'place-castle', text: 'castle', zh: '城堡', pos: 'place', subTag: '自然與奇幻', grade: 'G5-6', visual: { type: 'emoji', value: '🏰' }, microAnim: 'sparkle', defaultPrep: 'in', defaultArticle: 'a', placeScene: 'castle' },
  { id: 'place-space', text: 'outer space', zh: '外太空', pos: 'place', subTag: '自然與奇幻', grade: 'G5-6', visual: { type: 'emoji', value: '🚀' }, microAnim: 'float', defaultPrep: 'in', placeScene: 'moon' },

  // ==================== 8. TIMES (時間 - 22詞，含過去／現在／未來時態標記) ====================
  // 過去與未來（會觸發過去式／未來式動詞變化！）
  { id: 'time-yesterday', text: 'yesterday', zh: '昨天（過去）', pos: 'time', subTag: '過去與未來', grade: 'G3-4', visual: { type: 'emoji', value: '⏪' }, microAnim: 'wiggle', tense: 'past', timeMood: 'sunset' },
  { id: 'time-last-night', text: 'last night', zh: '昨晚（過去）', pos: 'time', subTag: '過去與未來', grade: 'G3-4', visual: { type: 'emoji', value: '🌙' }, microAnim: 'float', tense: 'past', timeMood: 'midnight' },
  { id: 'time-last-week', text: 'last week', zh: '上週（過去）', pos: 'time', subTag: '過去與未來', grade: 'G5-6', visual: { type: 'emoji', value: '📆' }, microAnim: 'pulse', tense: 'past', timeMood: 'morning' },
  { id: 'time-two-days-ago', text: 'two days ago', zh: '兩天前（過去）', pos: 'time', subTag: '過去與未來', grade: 'G5-6', visual: { type: 'emoji', value: '⏳' }, microAnim: 'shake', tense: 'past', timeMood: 'sunset' },
  { id: 'time-tomorrow', text: 'tomorrow', zh: '明天（未來）', pos: 'time', subTag: '過去與未來', grade: 'G3-4', visual: { type: 'emoji', value: '⏩' }, microAnim: 'zoom', tense: 'future', timeMood: 'morning' },
  { id: 'time-tonight', text: 'tonight', zh: '今晚（未來）', pos: 'time', subTag: '過去與未來', grade: 'G3-4', visual: { type: 'emoji', value: '✨' }, microAnim: 'sparkle', tense: 'future', timeMood: 'midnight' },
  { id: 'time-next-week', text: 'next week', zh: '下週（未來）', pos: 'time', subTag: '過去與未來', grade: 'G5-6', visual: { type: 'emoji', value: '🚀' }, microAnim: 'zoom', tense: 'future', timeMood: 'noon' },
  { id: 'time-soon', text: 'soon', zh: '很快（未來）', pos: 'time', subTag: '過去與未來', grade: 'G5-6', visual: { type: 'emoji', value: '⚡' }, microAnim: 'bounce', tense: 'future', timeMood: 'noon' },

  // 一天時段（純單字，Lv.2 自動補 in/at）
  { id: 'time-morning', text: 'morning', zh: '早上', pos: 'time', subTag: '一天時段', grade: 'G1-2', visual: { type: 'emoji', value: '🌅' }, microAnim: 'float', defaultPrep: 'in', defaultArticle: 'the', tense: 'present', timeMood: 'morning' },
  { id: 'time-noon', text: 'lunchtime', zh: '午餐時間', pos: 'time', subTag: '一天時段', grade: 'G1-2', visual: { type: 'emoji', value: '☀️' }, microAnim: 'spin', defaultPrep: 'at', tense: 'present', timeMood: 'noon' },
  { id: 'time-afternoon', text: 'afternoon', zh: '下午', pos: 'time', subTag: '一天時段', grade: 'G1-2', visual: { type: 'emoji', value: '🌤️' }, microAnim: 'float', defaultPrep: 'in', defaultArticle: 'the', tense: 'present', timeMood: 'noon' },
  { id: 'time-sunset', text: 'evening', zh: '傍晚', pos: 'time', subTag: '一天時段', grade: 'G3-4', visual: { type: 'emoji', value: '🌇' }, microAnim: 'pulse', defaultPrep: 'in', defaultArticle: 'the', tense: 'present', timeMood: 'sunset' },
  { id: 'time-midnight', text: 'midnight', zh: '半夜', pos: 'time', subTag: '一天時段', grade: 'G5-6', visual: { type: 'emoji', value: '🌙' }, microAnim: 'sparkle', defaultPrep: 'at', tense: 'present', timeMood: 'midnight' },
  { id: 'time-stormy', text: 'breakfast', zh: '早餐時間', pos: 'time', subTag: '一天時段', grade: 'G3-4', visual: { type: 'emoji', value: '⏰' }, microAnim: 'shake', defaultPrep: 'at', tense: 'present', timeMood: 'morning' },

  // 季節天氣
  { id: 'time-rainy', text: 'rainy day', zh: '下雨天', pos: 'time', subTag: '季節天氣', grade: 'G3-4', visual: { type: 'emoji', value: '🌧️' }, microAnim: 'wiggle', defaultPrep: 'on', defaultArticle: 'a', tense: 'present', timeMood: 'rainy' },
  { id: 'time-snowy', text: 'winter', zh: '冬天', pos: 'time', subTag: '季節天氣', grade: 'G3-4', visual: { type: 'emoji', value: '❄️' }, microAnim: 'float', defaultPrep: 'in', tense: 'present', timeMood: 'snowy' },
  { id: 'time-summer', text: 'summer', zh: '夏天', pos: 'time', subTag: '季節天氣', grade: 'G3-4', visual: { type: 'emoji', value: '🌻' }, microAnim: 'spin', defaultPrep: 'in', tense: 'present', timeMood: 'noon' },
  { id: 'time-spring', text: 'spring', zh: '春天', pos: 'time', subTag: '季節天氣', grade: 'G3-4', visual: { type: 'emoji', value: '🌸' }, microAnim: 'float', defaultPrep: 'in', tense: 'present', timeMood: 'morning' },

  // 頻率與節日
  { id: 'time-everyday', text: 'every day', zh: '每天', pos: 'time', subTag: '頻率與節日', grade: 'G1-2', visual: { type: 'emoji', value: '📅' }, microAnim: 'pulse', tense: 'present', timeMood: 'noon' },
  { id: 'time-weekend', text: 'weekends', zh: '週末', pos: 'time', subTag: '頻率與節日', grade: 'G3-4', visual: { type: 'emoji', value: '🎈' }, microAnim: 'bounce', defaultPrep: 'on', tense: 'present', timeMood: 'party' },
  { id: 'time-party', text: 'birthday', zh: '生日', pos: 'time', subTag: '頻率與節日', grade: 'G1-2', visual: { type: 'emoji', value: '🎉' }, microAnim: 'sparkle', defaultPrep: 'on', defaultArticle: 'my', tense: 'present', timeMood: 'party' },

  // 日常核心補充詞（確保所有基礎對話高頻詞齊全）
  { id: 'verb-close', text: 'close', zh: '關上', pos: 'verb', subTag: '吃喝日常', grade: 'G1-2', visual: { type: 'emoji', value: '🚪' }, microAnim: 'shake', pastTense: 'closed', verbAction: 'wear' },
  { id: 'adj-sad', text: 'sad', zh: '難過的', pos: 'adjective', subTag: '情緒與狀態', grade: 'G1-2', visual: { type: 'emoji', value: '😢' }, microAnim: 'float', adjEffect: 'sleepy' },
  { id: 'adv-really', text: 'really', zh: '真的很', pos: 'adverb', subTag: '聲音程度', grade: 'G3-4', visual: { type: 'emoji', value: '❗' }, microAnim: 'pulse', adverbStyle: 'loud' },
  { id: 'place-home', text: 'home', zh: '家裡', pos: 'place', subTag: '居家室內', grade: 'G1-2', visual: { type: 'emoji', value: '🏠' }, microAnim: 'pulse', defaultPrep: 'at', placeScene: 'bedroom' },
  { id: 'noun-water-core', text: 'water', zh: '水', pos: 'noun', subTag: '食物飲料', grade: 'G1-2', visual: { type: 'emoji', value: '💧' }, microAnim: 'float', uncountable: true },
];

/**
 * Curated 50~100 high-frequency functional words (excluding nouns) for "日常核心",
 * plus ~28 everyday nouns (which don't count toward the 50~100 limit).
 */
const DAILY_CORE_KEYS = new Set<string>([
  // Pronouns (10)
  'pronoun:i', 'pronoun:you', 'pronoun:he', 'pronoun:she', 'pronoun:it',
  'pronoun:we', 'pronoun:they', 'pronoun:this', 'pronoun:that', 'pronoun:what',
  // Auxiliaries / Be (9)
  'auxiliary:am', 'auxiliary:is', 'auxiliary:are', 'auxiliary:was',
  'auxiliary:do', 'auxiliary:can', 'auxiliary:will', "auxiliary:don't", "auxiliary:can't",
  // Verbs (38 — includes get, wash, cook, read, write, sit, stand, run, walk + high-frequency everyday verbs)
  'verb:get', 'verb:make', 'verb:go', 'verb:come', 'verb:take', 'verb:give', 'verb:put', 'verb:use',
  'verb:see', 'verb:look', 'verb:hear', 'verb:know', 'verb:think', 'verb:feel', 'verb:want', 'verb:need',
  'verb:like', 'verb:love', 'verb:find', 'verb:eat', 'verb:drink', 'verb:sleep', 'verb:buy',
  'verb:ask', 'verb:tell', 'verb:help', 'verb:play', 'verb:try', 'verb:wait', 'verb:stop',
  'verb:open', 'verb:close', 'verb:wash', 'verb:cook', 'verb:read', 'verb:write',
  'verb:sit', 'verb:stand', 'verb:run', 'verb:walk',
  // Adjectives (12)
  'adjective:good', 'adjective:bad', 'adjective:big', 'adjective:small',
  'adjective:happy', 'adjective:sad', 'adjective:hungry', 'adjective:hot',
  'adjective:cold', 'adjective:new', 'adjective:old', 'adjective:cute',
  // Adverbs (7)
  'adverb:now', 'adverb:here', 'adverb:there', 'adverb:very',
  'adverb:too', 'adverb:really', 'adverb:slowly',
  // Prepositions (7)
  'preposition:in', 'preposition:on', 'preposition:at', 'preposition:to',
  'preposition:for', 'preposition:with', 'preposition:under',
  // Conjunctions (5)
  'conjunction:and', 'conjunction:but', 'conjunction:or', 'conjunction:because', 'conjunction:so',
  // Determiners (4)
  'determiner:the', 'determiner:a', 'determiner:an', 'determiner:some',
  // Places & Times (6)
  'place:home', 'place:school', 'place:park',
  'time:today', 'time:tomorrow', 'time:yesterday',
  // Everyday Subjects / Nouns (excluded from 50~100 count!)
  'subject:dog', 'subject:cat', 'subject:boy', 'subject:girl', 'subject:teacher',
  'noun:mother', 'noun:father', 'noun:friends', 'noun:water', 'noun:milk', 'noun:food',
  'noun:apple', 'noun:banana', 'noun:cake', 'noun:book', 'noun:pencil', 'noun:ball',
  'noun:bed', 'noun:car', 'noun:backpack', 'noun:room', 'noun:sun', 'noun:rain',
  'noun:paper', 'noun:money', 'noun:music', 'noun:baby', 'noun:family', 'noun:house',
]);

/** Merge Core Elementary Words + Fry's 1-1000 Sight Words without duplicates per POS, attaching multi-tags */
function mergeUniqueWords(core: WordItem[], fry: WordItem[]): WordItem[] {
  const seen = new Set<string>();
  const result: WordItem[] = [];
  for (const w of [...core, ...fry]) {
    const key = `${w.pos}:${w.text.toLowerCase()}`;
    if (!seen.has(key)) {
      seen.add(key);
      const baseTags = w.tags && w.tags.length > 0 ? [...w.tags] : w.subTag ? [w.subTag] : [];
      if (DAILY_CORE_KEYS.has(key) && !baseTags.includes(CORE_DAILY_TAG)) {
        baseTags.unshift(CORE_DAILY_TAG);
      }
      result.push({
        ...w,
        tags: baseTags,
      });
    }
  }
  return result;
}

export const INITIAL_WORDS: WordItem[] = mergeUniqueWords(CORE_WORDS, FRY_SIGHT_WORDS);
