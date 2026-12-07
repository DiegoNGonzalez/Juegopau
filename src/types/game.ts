export type DeckId = 'original' | 'picante' | 'retos';

export type LevelId =
  | 'original-n1'
  | 'original-n2'
  | 'original-n3'
  | 'original-cierre'
  | 'picante-n1'
  | 'picante-n2'
  | 'picante-n3'
  | 'picante-bonus'
  | 'retos-all';

export interface Card {
  id: string;
  deckId: DeckId;
  levelId: LevelId;
  indexInLevel: number;
  text: string;
  originalText: string;
  timerSeconds?: number;
  isCustom?: boolean;
  isEdited?: boolean;
}

export interface LevelMeta {
  id: LevelId;
  deckId: DeckId;
  title: string;
  shortTitle: string;
  subtitle: string;
  bgColor: string;
  textColor: string;
  order: number;
  isBonusOrClosing?: boolean;
  isPicante?: boolean;
}

export interface DeckRule {
  number: string;
  title: string;
  body: string;
}

export interface DeckMeta {
  id: DeckId;
  title: string;
  subtitle: string;
  accentColor: string;
  isDarkAtmosphere?: boolean;
  rules: DeckRule[];
  levelIds: LevelId[];
}

export interface CardOverride {
  text: string;
  timerSeconds?: number;
}

export interface CustomCard {
  id: string;
  deckId: DeckId;
  levelId: LevelId;
  text: string;
  timerSeconds?: number;
  createdAt: number;
}

export interface MixConfig {
  levelIds: LevelId[];
  order: 'progressive' | 'shuffled';
  onlyUnplayed: boolean;
  includeCierreAtEnd: boolean;
}

export type SessionSource =
  | { type: 'level'; deckId: DeckId; levelId: LevelId }
  | { type: 'deck'; deckId: DeckId }
  | { type: 'mix'; mix: MixConfig };

export interface GameSession {
  id: string;
  title: string;
  source: SessionSource;
  cardIds: string[];
  currentIndex: number;
  skippedIds: string[];
  turnIndex: 0 | 1;
  quickRetosUsed: string[];
  startedAt: number;
}

export type ThemePreference = 'system' | 'light' | 'dark';

export interface PersistedState {
  version: 1;
  playerNames: [string, string];
  defaultOrder: 'original' | 'shuffled';
  theme: ThemePreference;
  playedIds: string[];
  favoriteIds: string[];
  overrides: Record<string, CardOverride>;
  customCards: CustomCard[];
  activeSession: GameSession | null;
}
