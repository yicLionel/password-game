export type WidgetType =
  | 'none'
  | 'sponsors'
  | 'captcha'
  | 'color_swatch'
  | 'morse'
  | 'lucky_draw'
  | 'pet_adopt'
  | 'pet_feed'
  | 'fire_crisis'
  | 'ink_crisis'
  | 'stamps';

export interface SponsorOption {
  id: string;
  name: string; // lowercase English answer
  displayName: string;
  tagline: string;
  accent: string;
  secondary: string;
}

export interface PetProfile {
  id: 'cat' | 'hamster' | 'ghost';
  name: string;
  emoji: string;
  foodEmoji: string;
  foodName: string;
  damageEmoji: string;
  damageLabel: string;
  adoptDesc: string;
  feedDesc: string;
  hungryQuips: string[];
  biteQuips: string[];
  fedQuips: string[];
}

export interface ColorChallenge {
  hex: string;
  nameZh: string;
  accepted: string[];
  poeticHint: string;
}

export interface MorseChallenge {
  word: string;
  code: string;
  hint: string;
}

export interface GameContext {
  captcha: string;
  fireActive: boolean;
  fireExtinguished: boolean;
  inkActive: boolean;
  inkCleaned: boolean;
  petFedCount: number;
  petPresent: boolean;
}

export interface RuleInstance {
  id: string;
  templateId: string;
  tier: number;
  title: string;
  description: string;
  /** Optional funny margin note from a previous player */
  marginNote?: string;
  /** Toggleable sticky-note hint to prevent getting stuck */
  stickyHint: string;
  widgetType: WidgetType;
  /** Extra payload for interactive widgets */
  sponsors?: SponsorOption[];
  colorChallenge?: ColorChallenge;
  morseChallenge?: MorseChallenge;
  luckyOptions?: string[];
  stampChoices?: string[];
  pet?: PetProfile;
  /** Returns whether the rule is satisfied and an optional live status detail */
  validate: (password: string, ctx: GameContext) => {
    passed: boolean;
    detail?: string;
  };
}

export interface GameRun {
  caseNumber: string;
  rules: RuleInstance[];
  pet: PetProfile;
  initialCaptcha: string;
  crisisType: 'fire' | 'ink';
}

export interface GameStats {
  startTime: number;
  endTime?: number;
  petBites: number;
  petFed: number;
  firesExtinguished: number;
  inkCleaned: number;
  hintsOpened: number;
  captchaRefreshes: number;
}
