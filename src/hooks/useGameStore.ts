import { useCallback, useEffect, useMemo, useState } from 'react';
import { BASE_CARDS } from '../data/decks';
import {
  advanceSession,
  createGameSession,
  getEffectiveCards,
  pickQuickReto,
} from '../logic/session';
import type {
  Card,
  CardOverride,
  CustomCard,
  DeckId,
  GameSession,
  LevelId,
  PersistedState,
  SessionSource,
  ThemePreference,
} from '../types/game';

const STORAGE_KEY = 'che-contame-state-v1';
const THEME_STORAGE_KEY = 'che-contame-color-scheme';

const DEFAULT_STATE: PersistedState = {
  version: 1,
  playerNames: ['', ''],
  defaultOrder: 'shuffled',
  theme: 'system',
  playedIds: [],
  favoriteIds: [],
  overrides: {},
  customCards: [],
  activeSession: null,
};

function readInitialTheme(): ThemePreference {
  try {
    const raw = localStorage.getItem(THEME_STORAGE_KEY);
    if (raw === 'light' || raw === 'dark') return raw;
  } catch {
    // ignore storage restrictions
  }
  return 'system';
}

function loadState(): PersistedState {
  const themeFromMeta = readInitialTheme();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE, theme: themeFromMeta };
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    if (parsed.version !== 1) return { ...DEFAULT_STATE, theme: themeFromMeta };
    return {
      ...DEFAULT_STATE,
      ...parsed,
      playerNames:
        Array.isArray(parsed.playerNames) && parsed.playerNames.length === 2
          ? [String(parsed.playerNames[0] ?? ''), String(parsed.playerNames[1] ?? '')]
          : ['', ''],
      playedIds: Array.isArray(parsed.playedIds) ? parsed.playedIds : [],
      favoriteIds: Array.isArray(parsed.favoriteIds) ? parsed.favoriteIds : [],
      overrides: parsed.overrides && typeof parsed.overrides === 'object' ? parsed.overrides : {},
      customCards: Array.isArray(parsed.customCards) ? parsed.customCards : [],
      theme: themeFromMeta,
    };
  } catch {
    return { ...DEFAULT_STATE, theme: themeFromMeta };
  }
}

function applyThemeToMeta(theme: ThemePreference) {
  if (typeof document === 'undefined') return;
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute('content', theme === 'system' ? 'light dark' : theme);
  }
  try {
    if (theme === 'system') {
      localStorage.removeItem(THEME_STORAGE_KEY);
    } else {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    }
  } catch {
    // ignore storage errors
  }
}

export function useGameStore() {
  const [state, setState] = useState<PersistedState>(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  useEffect(() => {
    applyThemeToMeta(state.theme);
  }, [state.theme]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === THEME_STORAGE_KEY) {
        const next: ThemePreference =
          event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : 'system';
        setState((prev) => (prev.theme === next ? prev : { ...prev, theme: next }));
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const allCards = useMemo(
    () => getEffectiveCards(BASE_CARDS, state.overrides, state.customCards),
    [state.overrides, state.customCards],
  );

  const cardById = useMemo(() => {
    const map = new Map<string, Card>();
    for (const c of allCards) map.set(c.id, c);
    return map;
  }, [allCards]);

  const startSession = useCallback(
    (source: SessionSource, onlyUnplayed = false) => {
      const orderForSession =
        source.type === 'mix' ? (source.mix.order === 'shuffled' ? 'shuffled' : 'original') : state.defaultOrder;
      const session = createGameSession(allCards, source, {
        defaultOrder: orderForSession,
        playedIds: state.playedIds,
        onlyUnplayed,
      });
      setState((prev) => ({ ...prev, activeSession: session }));
      return session;
    },
    [allCards, state.defaultOrder, state.playedIds],
  );

  const nextCard = useCallback(() => {
    setState((prev) => {
      const session = prev.activeSession;
      if (!session) return prev;
      const currentCardId = session.cardIds[session.currentIndex];
      const playedIds =
        currentCardId && !prev.playedIds.includes(currentCardId)
          ? [...prev.playedIds, currentCardId]
          : prev.playedIds;
      return {
        ...prev,
        playedIds,
        activeSession: advanceSession(session, 'next'),
      };
    });
  }, []);

  const skipCard = useCallback(() => {
    setState((prev) => {
      if (!prev.activeSession) return prev;
      return {
        ...prev,
        activeSession: advanceSession(prev.activeSession, 'skip'),
      };
    });
  }, []);

  const prevCard = useCallback(() => {
    setState((prev) => {
      if (!prev.activeSession) return prev;
      return {
        ...prev,
        activeSession: advanceSession(prev.activeSession, 'prev'),
      };
    });
  }, []);

  const swapTurn = useCallback(() => {
    setState((prev) => {
      if (!prev.activeSession) return prev;
      const nextTurn: 0 | 1 = prev.activeSession.turnIndex === 0 ? 1 : 0;
      return {
        ...prev,
        activeSession: { ...prev.activeSession, turnIndex: nextTurn },
      };
    });
  }, []);

  const drawQuickReto = useCallback((): Card | null => {
    const session = state.activeSession;
    const pick = pickQuickReto(
      allCards,
      session?.quickRetosUsed ?? [],
      state.playedIds,
    );
    if (!pick) return null;

    setState((prev) => {
      const active = prev.activeSession;
      const nextPlayed = prev.playedIds.includes(pick.card.id)
        ? prev.playedIds
        : [...prev.playedIds, pick.card.id];
      if (!active) return { ...prev, playedIds: nextPlayed };
      const nextUsed = pick.resetUsed
        ? [pick.card.id]
        : [...active.quickRetosUsed, pick.card.id];
      return {
        ...prev,
        playedIds: nextPlayed,
        activeSession: { ...active, quickRetosUsed: nextUsed },
      };
    });

    return pick.card;
  }, [allCards, state.activeSession, state.playedIds]);

  const clearActiveSession = useCallback(() => {
    setState((prev) => ({ ...prev, activeSession: null }));
  }, []);

  const toggleFavorite = useCallback((cardId: string) => {
    setState((prev) => {
      const exists = prev.favoriteIds.includes(cardId);
      return {
        ...prev,
        favoriteIds: exists
          ? prev.favoriteIds.filter((id) => id !== cardId)
          : [...prev.favoriteIds, cardId],
      };
    });
  }, []);

  const editCard = useCallback((cardId: string, patch: CardOverride) => {
    setState((prev) => {
      const customIdx = prev.customCards.findIndex((c) => c.id === cardId);
      if (customIdx !== -1) {
        const nextCustom = [...prev.customCards];
        nextCustom[customIdx] = {
          ...nextCustom[customIdx],
          text: patch.text.trim(),
          timerSeconds: patch.timerSeconds,
        };
        return { ...prev, customCards: nextCustom };
      }
      return {
        ...prev,
        overrides: {
          ...prev.overrides,
          [cardId]: { text: patch.text.trim(), timerSeconds: patch.timerSeconds },
        },
      };
    });
  }, []);

  const resetCardOverride = useCallback((cardId: string) => {
    setState((prev) => {
      const nextOverrides = { ...prev.overrides };
      delete nextOverrides[cardId];
      return { ...prev, overrides: nextOverrides };
    });
  }, []);

  const addCustomCard = useCallback(
    (input: { deckId: DeckId; levelId: LevelId; text: string; timerSeconds?: number }) => {
      const newCard: CustomCard = {
        id: `custom-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        deckId: input.deckId,
        levelId: input.levelId,
        text: input.text.trim(),
        timerSeconds: input.timerSeconds,
        createdAt: Date.now(),
      };
      setState((prev) => ({
        ...prev,
        customCards: [...prev.customCards, newCard],
      }));
      return newCard;
    },
    [],
  );

  const deleteCustomCard = useCallback((cardId: string) => {
    setState((prev) => {
      const nextCustom = prev.customCards.filter((c) => c.id !== cardId);
      const nextPlayed = prev.playedIds.filter((id) => id !== cardId);
      const nextFavs = prev.favoriteIds.filter((id) => id !== cardId);
      let nextSession: GameSession | null = prev.activeSession;
      if (nextSession) {
        const filteredIds = nextSession.cardIds.filter((id) => id !== cardId);
        nextSession =
          filteredIds.length === 0
            ? null
            : {
                ...nextSession,
                cardIds: filteredIds,
                currentIndex: Math.min(nextSession.currentIndex, filteredIds.length),
              };
      }
      return {
        ...prev,
        customCards: nextCustom,
        playedIds: nextPlayed,
        favoriteIds: nextFavs,
        activeSession: nextSession,
      };
    });
  }, []);

  const updatePlayerNames = useCallback((names: [string, string]) => {
    setState((prev) => ({ ...prev, playerNames: names }));
  }, []);

  const setDefaultOrder = useCallback((defaultOrder: 'original' | 'shuffled') => {
    setState((prev) => ({ ...prev, defaultOrder }));
  }, []);

  const setTheme = useCallback((theme: ThemePreference) => {
    setState((prev) => ({ ...prev, theme }));
  }, []);

  const resetPlayedProgress = useCallback(() => {
    setState((prev) => ({ ...prev, playedIds: [], activeSession: null }));
  }, []);

  return {
    state,
    allCards,
    cardById,
    startSession,
    nextCard,
    skipCard,
    prevCard,
    swapTurn,
    drawQuickReto,
    clearActiveSession,
    toggleFavorite,
    editCard,
    resetCardOverride,
    addCustomCard,
    deleteCustomCard,
    updatePlayerNames,
    setDefaultOrder,
    setTheme,
    resetPlayedProgress,
  };
}
