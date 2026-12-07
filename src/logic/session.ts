import { DECK_BY_ID, LEVEL_BY_ID } from '../data/decks';
import type {
  Card,
  CardOverride,
  CustomCard,
  GameSession,
  LevelId,
  MixConfig,
  SessionSource,
} from '../types/game';

export function shuffleArray<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function getEffectiveCards(
  baseCards: readonly Card[],
  overrides: Record<string, CardOverride>,
  customCards: readonly CustomCard[],
): Card[] {
  const mergedBase = baseCards.map((card) => {
    const override = overrides[card.id];
    if (!override) return card;
    return {
      ...card,
      text: override.text,
      timerSeconds: override.timerSeconds,
      isEdited: true,
    };
  });

  const levelCounts = new Map<LevelId, number>();
  for (const c of mergedBase) {
    levelCounts.set(c.levelId, (levelCounts.get(c.levelId) ?? 0) + 1);
  }

  const mappedCustom: Card[] = customCards.map((custom) => {
    const nextIdx = (levelCounts.get(custom.levelId) ?? 0) + 1;
    levelCounts.set(custom.levelId, nextIdx);
    return {
      id: custom.id,
      deckId: custom.deckId,
      levelId: custom.levelId,
      indexInLevel: nextIdx,
      text: custom.text,
      originalText: custom.text,
      timerSeconds: custom.timerSeconds,
      isCustom: true,
    };
  });

  return [...mergedBase, ...mappedCustom];
}

export interface BuildSessionOptions {
  defaultOrder: 'original' | 'shuffled';
  playedIds?: readonly string[];
  rng?: () => number;
}

function orderCardsInLevel(
  cards: Card[],
  shouldShuffle: boolean,
  rng: () => number,
): Card[] {
  const sorted = [...cards].sort((a, b) => a.indexInLevel - b.indexInLevel);
  return shouldShuffle ? shuffleArray(sorted, rng) : sorted;
}

export function buildSessionCards(
  allCards: readonly Card[],
  source: SessionSource,
  options: BuildSessionOptions,
): Card[] {
  const rng = options.rng ?? Math.random;
  const playedSet = new Set(options.playedIds ?? []);
  const shouldShuffle = options.defaultOrder === 'shuffled';

  if (source.type === 'level') {
    const pool = allCards.filter((c) => c.levelId === source.levelId);
    return orderCardsInLevel(pool, shouldShuffle, rng);
  }

  if (source.type === 'deck') {
    const deck = DECK_BY_ID[source.deckId];
    const result: Card[] = [];
    for (const levelId of deck.levelIds) {
      const pool = allCards.filter((c) => c.levelId === levelId);
      // Retos is always unordered by official rule unless user explicitly forced original order
      const shuffleThisLevel =
        source.deckId === 'retos' ? shouldShuffle : shouldShuffle && levelId !== 'original-cierre';
      result.push(...orderCardsInLevel(pool, shuffleThisLevel, rng));
    }
    return result;
  }

  // source.type === 'mix'
  return buildMixCards(allCards, source.mix, playedSet, rng);
}

function buildMixCards(
  allCards: readonly Card[],
  mix: MixConfig,
  playedSet: ReadonlySet<string>,
  rng: () => number,
): Card[] {
  const selectedIds = new Set(mix.levelIds);
  if (mix.includeCierreAtEnd) {
    selectedIds.delete('original-cierre');
  }

  let pool = allCards.filter((c) => selectedIds.has(c.levelId));
  if (mix.onlyUnplayed) {
    const unplayed = pool.filter((c) => !playedSet.has(c.id));
    pool = unplayed;
  }

  let ordered: Card[] = [];
  if (mix.order === 'shuffled') {
    ordered = shuffleArray(pool, rng);
  } else {
    const levelIdsSorted = [...selectedIds].sort(
      (a, b) => LEVEL_BY_ID[a].order - LEVEL_BY_ID[b].order,
    );
    for (const levelId of levelIdsSorted) {
      const inLevel = pool.filter((c) => c.levelId === levelId);
      ordered.push(...shuffleArray(inLevel, rng));
    }
  }

  if (mix.includeCierreAtEnd) {
    const cierre = allCards.filter((c) => c.levelId === 'original-cierre');
    ordered.push(...cierre);
  }

  return ordered;
}

export function countMixCards(
  allCards: readonly Card[],
  mix: MixConfig,
  playedIds: readonly string[],
): number {
  const selectedIds = new Set(mix.levelIds);
  if (mix.includeCierreAtEnd) {
    selectedIds.delete('original-cierre');
  }
  const playedSet = mix.onlyUnplayed ? new Set(playedIds) : null;

  let count = 0;
  let cierreCount = 0;
  for (const card of allCards) {
    if (mix.includeCierreAtEnd && card.levelId === 'original-cierre') {
      cierreCount += 1;
      continue;
    }
    if (!selectedIds.has(card.levelId)) continue;
    if (playedSet && playedSet.has(card.id)) continue;
    count += 1;
  }
  return count + cierreCount;
}

export function getSessionTitle(source: SessionSource): string {
  if (source.type === 'level') {
    return `${DECK_BY_ID[source.deckId].title} · ${LEVEL_BY_ID[source.levelId].shortTitle}`;
  }
  if (source.type === 'deck') {
    return DECK_BY_ID[source.deckId].title;
  }
  return 'Mezcla de la noche';
}

export function createGameSession(
  allCards: readonly Card[],
  source: SessionSource,
  options: BuildSessionOptions,
): GameSession {
  const cards = buildSessionCards(allCards, source, options);
  return {
    id: `sess-${Date.now()}-${Math.floor((options.rng ?? Math.random)() * 10000)}`,
    title: getSessionTitle(source),
    source,
    cardIds: cards.map((c) => c.id),
    currentIndex: 0,
    turnIndex: 0,
    quickRetosUsed: [],
  };
}

export function advanceSession(
  session: GameSession,
  action: 'next' | 'skip' | 'prev',
): GameSession {
  const total = session.cardIds.length;
  const nextTurn: 0 | 1 = session.turnIndex === 0 ? 1 : 0;

  if (action === 'prev') {
    if (session.currentIndex <= 0) return session;
    return {
      ...session,
      currentIndex: session.currentIndex - 1,
      turnIndex: nextTurn,
    };
  }

  if (session.currentIndex >= total) return session;

  return {
    ...session,
    currentIndex: Math.min(total, session.currentIndex + 1),
    turnIndex: nextTurn,
  };
}

function isValidSessionSource(raw: unknown): raw is SessionSource {
  if (!raw || typeof raw !== 'object') return false;
  const s = raw as Record<string, unknown>;
  if (s.type === 'level') {
    return (
      typeof s.deckId === 'string' &&
      s.deckId in DECK_BY_ID &&
      typeof s.levelId === 'string' &&
      s.levelId in LEVEL_BY_ID
    );
  }
  if (s.type === 'deck') {
    return typeof s.deckId === 'string' && s.deckId in DECK_BY_ID;
  }
  if (s.type === 'mix') {
    const mix = s.mix as Record<string, unknown> | undefined;
    return Boolean(
      mix &&
        typeof mix === 'object' &&
        Array.isArray(mix.levelIds) &&
        (mix.order === 'progressive' || mix.order === 'shuffled'),
    );
  }
  return false;
}

export function sanitizeSession(
  raw: unknown,
  validCardIds: ReadonlySet<string>,
): GameSession | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  if (typeof obj.id !== 'string' || typeof obj.title !== 'string') return null;
  if (!isValidSessionSource(obj.source)) return null;
  if (!Array.isArray(obj.cardIds)) return null;

  const filteredIds = obj.cardIds.filter(
    (id): id is string => typeof id === 'string' && validCardIds.has(id),
  );
  if (filteredIds.length === 0) return null;

  const rawIndex =
    typeof obj.currentIndex === 'number' && Number.isFinite(obj.currentIndex)
      ? Math.trunc(obj.currentIndex)
      : 0;
  const clampedIndex = Math.max(0, Math.min(filteredIds.length, rawIndex));
  const turnIndex: 0 | 1 = obj.turnIndex === 1 ? 1 : 0;
  const quickRetosUsed = Array.isArray(obj.quickRetosUsed)
    ? obj.quickRetosUsed.filter((id): id is string => typeof id === 'string')
    : [];

  return {
    id: obj.id,
    title: obj.title,
    source: obj.source,
    cardIds: filteredIds,
    currentIndex: clampedIndex,
    turnIndex,
    quickRetosUsed,
  };
}

export function removeCardFromSession(
  session: GameSession | null,
  cardId: string,
): GameSession | null {
  if (!session) return null;
  const filteredIds = session.cardIds.filter((id) => id !== cardId);
  if (filteredIds.length === 0) return null;

  const removedBefore = session.cardIds
    .slice(0, session.currentIndex)
    .filter((id) => id === cardId).length;
  const nextIndex = Math.max(
    0,
    Math.min(filteredIds.length, session.currentIndex - removedBefore),
  );

  return {
    ...session,
    cardIds: filteredIds,
    currentIndex: nextIndex,
  };
}

export function pickQuickReto(
  allCards: readonly Card[],
  usedRetoIds: readonly string[],
  playedIds: readonly string[],
  rng: () => number = Math.random,
): { card: Card; resetUsed: boolean } | null {
  const retos = allCards.filter((c) => c.levelId === 'retos-all');
  if (retos.length === 0) return null;

  const usedSet = new Set(usedRetoIds);
  const playedSet = new Set(playedIds);

  const unusedInSession = retos.filter((c) => !usedSet.has(c.id));
  if (unusedInSession.length > 0) {
    const completelyFresh = unusedInSession.filter((c) => !playedSet.has(c.id));
    const pool = completelyFresh.length > 0 ? completelyFresh : unusedInSession;
    const idx = Math.floor(rng() * pool.length);
    return { card: pool[idx], resetUsed: false };
  }

  const idx = Math.floor(rng() * retos.length);
  return { card: retos[idx], resetUsed: true };
}

export function getLevelProgress(
  allCards: readonly Card[],
  playedIds: readonly string[],
  levelId: LevelId,
): { played: number; total: number } {
  const playedSet = new Set(playedIds);
  const inLevel = allCards.filter((c) => c.levelId === levelId);
  const played = inLevel.filter((c) => playedSet.has(c.id)).length;
  return { played, total: inLevel.length };
}

export function formatTimerSeconds(seconds: number): string {
  const clamped = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
