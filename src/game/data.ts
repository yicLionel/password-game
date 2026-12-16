import { ColorChallenge, MorseChallenge, PetProfile, SponsorOption } from './types';

export const MONTHS = [
  'january',
  'february',
  'march',
  'april',
  'may',
  'june',
  'july',
  'august',
  'september',
  'october',
  'november',
  'december',
] as const;

export const WEEKDAYS = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
] as const;

export const PLANETS = [
  'mercury',
  'venus',
  'earth',
  'mars',
  'jupiter',
  'saturn',
  'uranus',
  'neptune',
] as const;

export const SOLFEGE = ['do', 're', 'mi', 'fa', 'sol', 'la', 'si'] as const;

export const SOLAR_TERMS = [
  '立春', '雨水', '惊蛰', '春分', '清明', '谷雨',
  '立夏', '小满', '芒种', '夏至', '小暑', '大暑',
  '立秋', '处暑', '白露', '秋分', '寒露', '霜降',
  '立冬', '小雪', '大雪', '冬至', '小寒', '大寒',
] as const;

export const DYNASTIES = [
  '夏', '商', '周', '秦', '汉', '晋', '隋', '唐', '宋', '元', '明', '清',
] as const;

export const TWO_LETTER_ELEMENTS = [
  'He', 'Li', 'Be', 'Ne', 'Na', 'Mg', 'Al', 'Si', 'Cl', 'Ar',
  'Ca', 'Sc', 'Ti', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn',
  'Ga', 'Ge', 'As', 'Se', 'Br', 'Kr', 'Rb', 'Sr', 'Zr', 'Nb',
  'Mo', 'Ru', 'Rh', 'Pd', 'Ag', 'Cd', 'In', 'Sn', 'Sb', 'Te',
  'Xe', 'Cs', 'Ba', 'Pt', 'Au', 'Hg', 'Pb', 'Bi', 'Po', 'Ra', 'Rn',
] as const;

export const POKER_SUITS = ['♠', '♥', '♦', '♣'] as const;

export const TALISMANS = ['🍀', '🧿', '🏮', '⭐'] as const;

/** 5 curated Sponsor Packs (15 distinct spoof hand-drawn brands) */
export const SPONSOR_PACKS: SponsorOption[][] = [
  [
    { id: 'pepsi', name: 'pepsi', displayName: '蓝红冒泡快乐水', tagline: '“绝不是可口那家”', accent: '#1d4ed8', secondary: '#dc2626' },
    { id: 'starbucks', name: 'starbucks', displayName: '绿标美人鱼咖啡', tagline: '“大杯其实叫中杯”', accent: '#047857', secondary: '#14532d' },
    { id: 'shell', name: 'shell', displayName: '海边黄金大扇贝', tagline: '“加满95号谢谢”', accent: '#ca8a04', secondary: '#dc2626' },
  ],
  [
    { id: 'nintendo', name: 'nintendo', displayName: '红白机老任家', tagline: '“法务部正在赶来的路上”', accent: '#dc2626', secondary: '#1f2937' },
    { id: 'lego', name: 'lego', displayName: '半夜踩到会哭积木', tagline: '“足底按摩顶级器材”', accent: '#ea580c', secondary: '#facc15' },
    { id: 'ikea', name: 'ikea', displayName: '蓝黄迷宫家具城', tagline: '“进去买杯子出来扛张床”', accent: '#1d4ed8', secondary: '#eab308' },
  ],
  [
    { id: 'nike', name: 'nike', displayName: '一个潇洒的对勾', tagline: '“Just 写进去 It”', accent: '#111827', secondary: '#ea580c' },
    { id: 'adidas', name: 'adidas', displayName: '三条杠运动馆', tagline: '“少一条都不正宗”', accent: '#1e3a8a', secondary: '#3b82f6' },
    { id: 'puma', name: 'puma', displayName: '腾空大猫跑鞋', tagline: '“比我家橘猫灵活点”', accent: '#b91c1c', secondary: '#111827' },
  ],
  [
    { id: 'apple', name: 'apple', displayName: '被咬一口的水果', tagline: '“充电头需另购”', accent: '#374151', secondary: '#6b7280' },
    { id: 'sony', name: 'sony', displayName: '信仰磁带大法', tagline: '“今天也要守护姨夫微笑”', accent: '#0f172a', secondary: '#0284c7' },
    { id: 'nokia', name: 'nokia', displayName: '核桃克星神机', tagline: '“掉地上地板先裂”', accent: '#1e40af', secondary: '#60a5fa' },
  ],
  [
    { id: 'netflix', name: 'netflix', displayName: '红色熬夜追剧网', tagline: '“再看一集就睡（骗你的）”', accent: '#b91c1c', secondary: '#111827' },
    { id: 'spotify', name: 'spotify', displayName: '绿波纹听歌星球', tagline: '“年度歌单暴露品味”', accent: '#15803d', secondary: '#111827' },
    { id: 'steam', name: 'steam', displayName: '钱包蒸汽蒸发器', tagline: '“喜加一但从不打开”', accent: '#1e3a5f', secondary: '#38bdf8' },
  ],
];

export const PET_PROFILES: PetProfile[] = [
  {
    id: 'cat',
    name: '值班橘猫「大橘」',
    emoji: '🐱',
    foodEmoji: '🐟',
    foodName: '小鱼干',
    damageEmoji: '🐾',
    damageLabel: '踩了猫爪印',
    adoptDesc: '这是本笔记本的守夜员「大橘」🐱，请立刻把它放进密码里保护好。',
    feedDesc: '大橘开始喵喵叫了！密码里必须随时备着至少 1 条小鱼干 🐟，它每隔半分钟会偷吃一条。',
    hungryQuips: [
      '大橘正用幽怨的眼神盯着你的输入框…快塞条 🐟 进去！',
      '喵呜！！大橘快饿扁了，再不给 🐟 就要踩键盘了！',
    ],
    biteQuips: [
      '大橘饿急了，一巴掌把你的一个字符踩成了 🐾！',
      '咔嚓！大橘啃掉了密码里的一个字符，留下一枚 🐾。',
    ],
    fedQuips: [
      '啊呜！大橘满意地吃掉了一条 🐟，记得补货哦~',
      '咕噜咕噜…大橘干掉了一条 🐟，心情变好了。',
    ],
  },
  {
    id: 'hamster',
    name: '熬夜仓鼠「瓜子」',
    emoji: '🐹',
    foodEmoji: '🌻',
    foodName: '葵花籽',
    damageEmoji: '🌾',
    damageLabel: '啃出碎屑',
    adoptDesc: '值夜仓鼠「瓜子」🐹 钻进了草稿纸，请把它放进密码里安顿下来。',
    feedDesc: '瓜子脸颊空了！密码里必须随时存着至少 1 颗葵花籽 🌻，否则它会啃咬你的密码。',
    hungryQuips: [
      '吱吱吱！瓜子正在原地转圈圈，急需一颗 🌻！',
      '警告：仓鼠的门牙已经对准你的密码字符了，快喂 🌻！',
    ],
    biteQuips: [
      '咯吱咯吱！瓜子饿急了，把你的一个字符啃成了 🌾！',
      '哎呀！瓜子把密码当成磨牙棒，留下了一撮 🌾。',
    ],
    fedQuips: [
      '仓鼠把一颗 🌻 塞进了腮帮子，幸福地鼓起了脸！',
      '咔哧咔哧，瓜子嗑完了一颗 🌻，还得继续续杯~',
    ],
  },
  {
    id: 'ghost',
    name: '值夜小幽灵「阿飘」',
    emoji: '👻',
    foodEmoji: '🧋',
    foodName: '热奶茶',
    damageEmoji: '❓',
    damageLabel: '吓成了问号',
    adoptDesc: '怪谈笔记本里飘出了一只社恐小幽灵「阿飘」👻，请把它藏进密码里。',
    feedDesc: '阿飘半夜嘴馋了！密码里必须随时放着至少 1 杯奶茶 🧋 供奉它，不然它会捣乱。',
    hungryQuips: [
      '呜呜呜…阿飘在输入框旁边发抖，它想要一杯 🧋！',
      '幽灵低血糖警告：快往密码里塞一杯 🧋 续命！',
    ],
    biteQuips: [
      '阿飘捣蛋成功，把你密码里的一个字符吓成了 ❓！',
      '一阵冷风吹过，阿飘把一个无辜字符换成了 ❓！',
    ],
    fedQuips: [
      '吨吨吨！阿飘吸光了一杯 🧋，开心地飘了一圈~',
      '阿飘喝完了 🧋，珍珠一颗没剩，请再点一杯！',
    ],
  },
];

export const COLOR_CHALLENGES: ColorChallenge[] = [
  { hex: '#2e7d32', nameZh: '森林绿', accepted: ['green', '绿', '绿色', '森林绿'], poeticHint: '像夏天树叶或抹茶的颜色（中英文皆可）' },
  { hex: '#1565c0', nameZh: '深海蓝', accepted: ['blue', '蓝', '蓝色', '深海蓝'], poeticHint: '天空与大海的主色调（中英文皆可）' },
  { hex: '#d84315', nameZh: '落日橙', accepted: ['orange', '橙', '橙色', '橘', '橘色'], poeticHint: '像橘子汽水和夕阳的颜色（中英文皆可）' },
  { hex: '#6a1b9a', nameZh: '葡萄紫', accepted: ['purple', 'violet', '紫', '紫色'], poeticHint: '薰衣草与葡萄的颜色（中英文皆可）' },
  { hex: '#c62828', nameZh: '朱砂红', accepted: ['red', '红', '红色', '朱砂红'], poeticHint: '红笔批改作业的颜色（中英文皆可）' },
  { hex: '#f9a825', nameZh: '柠檬黄', accepted: ['yellow', 'gold', '黄', '黄色', '金'], poeticHint: '向日葵和便利贴的颜色（中英文皆可）' },
];

export const MORSE_CHALLENGES: MorseChallenge[] = [
  { word: 'sos', code: '... --- ...', hint: '最著名的国际求救信号，3 个小写字母' },
  { word: 'ok', code: '--- -.-', hint: '表示“没问题”的 2 个小写字母（--- 是 o，-.- 是 k）' },
  { word: 'hi', code: '.... ..', hint: '打招呼用的 2 个小写字母（.... 是 h，.. 是 i）' },
  { word: 'cat', code: '-.-. .- -', hint: '喵星人的英文单词，3 个小写字母（c / a / t）' },
  { word: 'tea', code: '- . .-', hint: '下午茶的英文单词，3 个小写字母（t / e / a）' },
];

export const LUCKY_FORTUNE_PACKS: string[][] = [
  ['逢凶化吉', '退退退退', '摸鱼大吉'],
  ['防脱发符', '稳如老狗', '好运爆棚'],
  ['不加班符', '水逆退散', '暴富暗号'],
];

export const FORBIDDEN_LETTERS = ['q', 'z', 'x', 'j', 'k'] as const;
