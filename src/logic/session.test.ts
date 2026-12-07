import { describe, expect, it } from 'vitest';
import { BASE_CARDS, DECKS, LEVELS } from '../data/decks';
import {
  advanceSession,
  buildSessionCards,
  countMixCards,
  createGameSession,
  formatTimerSeconds,
  getEffectiveCards,
  getLevelProgress,
  pickQuickReto,
  removeCardFromSession,
  sanitizeSession,
} from './session';

describe('decks dataset integrity', () => {
  it('contains all 166 cards across 3 decks and 9 levels with unique IDs', () => {
    expect(BASE_CARDS).toHaveLength(166);
    expect(DECKS).toHaveLength(3);
    expect(LEVELS).toHaveLength(9);

    const uniqueIds = new Set(BASE_CARDS.map((c) => c.id));
    expect(uniqueIds.size).toBe(166);

    const original = BASE_CARDS.filter((c) => c.deckId === 'original');
    const retos = BASE_CARDS.filter((c) => c.deckId === 'retos');
    const picante = BASE_CARDS.filter((c) => c.deckId === 'picante');
    expect(original).toHaveLength(76);
    expect(retos).toHaveLength(30);
    expect(picante).toHaveLength(60);
  });

  it('has exact timerSeconds on the 12 timed cards and preserves originalText', () => {
    const timed = BASE_CARDS.filter((c) => typeof c.timerSeconds === 'number');
    expect(timed).toHaveLength(12);

    const timerMap = Object.fromEntries(timed.map((c) => [c.id, c.timerSeconds]));
    expect(timerMap).toEqual({
      'original-n1-05': 30,
      'original-n3-24': 240,
      'original-cierre-01': 60,
      'retos-all-06': 20,
      'retos-all-12': 10,
      'retos-all-16': 30,
      'retos-all-22': 5,
      'retos-all-27': 10,
      'picante-n1-08': 10,
      'picante-n2-03': 20,
      'picante-bonus-06': 30,
      'picante-bonus-11': 10,
    });

    for (const card of BASE_CARDS) {
      expect(card.originalText.length).toBeGreaterThan(0);
      expect(card.text.length).toBeGreaterThan(0);
    }
  });
});

describe('session builders and progression', () => {
  it('builds full Original deck with Cierre always at the end', () => {
    const cards = buildSessionCards(
      BASE_CARDS,
      { type: 'deck', deckId: 'original' },
      { defaultOrder: 'shuffled', rng: () => 0.42 },
    );
    expect(cards).toHaveLength(76);
    expect(cards[75].id).toBe('original-cierre-01');
    expect(cards.slice(0, 25).every((c) => c.levelId === 'original-n1')).toBe(true);
    expect(cards.slice(25, 50).every((c) => c.levelId === 'original-n2')).toBe(true);
    expect(cards.slice(50, 75).every((c) => c.levelId === 'original-n3')).toBe(true);
  });

  it('builds unified Picante deck across all 4 progressive levels', () => {
    const cards = buildSessionCards(
      BASE_CARDS,
      { type: 'deck', deckId: 'picante' },
      { defaultOrder: 'original' },
    );
    expect(cards).toHaveLength(60);
    expect(cards[0].levelId).toBe('picante-n1');
    expect(cards[15].levelId).toBe('picante-n2');
    expect(cards[30].levelId).toBe('picante-n3');
    expect(cards[45].levelId).toBe('picante-bonus');
  });

  it('builds custom Mix progressively and filters played cards when requested', () => {
    const played = BASE_CARDS.filter((c) => c.levelId === 'original-n1')
      .slice(0, 10)
      .map((c) => c.id);

    const cards = buildSessionCards(
      BASE_CARDS,
      {
        type: 'mix',
        mix: {
          levelIds: ['picante-n1', 'original-n1', 'retos-all'],
          order: 'progressive',
          onlyUnplayed: true,
          includeCierreAtEnd: true,
        },
      },
      { defaultOrder: 'shuffled', playedIds: played, rng: () => 0.3 },
    );

    // 15 unplayed original-n1 + 30 retos + 15 picante-n1 + 1 cierre = 61
    expect(cards).toHaveLength(61);
    expect(cards[0].levelId).toBe('original-n1');
    expect(cards[15].levelId).toBe('retos-all');
    expect(cards[45].levelId).toBe('picante-n1');
    expect(cards[60].id).toBe('original-cierre-01');
  });

  it('advances, skips without drama, goes back, and alternates turnIndex', () => {
    const session = createGameSession(
      BASE_CARDS,
      { type: 'level', deckId: 'original', levelId: 'original-n1' },
      { defaultOrder: 'original' },
    );
    expect(session.currentIndex).toBe(0);
    expect(session.turnIndex).toBe(0);

    const s1 = advanceSession(session, 'next');
    expect(s1.currentIndex).toBe(1);
    expect(s1.turnIndex).toBe(1);

    const s2 = advanceSession(s1, 'skip');
    expect(s2.currentIndex).toBe(2);
    expect(s2.turnIndex).toBe(0);

    const s3 = advanceSession(s2, 'prev');
    expect(s3.currentIndex).toBe(1);
    expect(s3.turnIndex).toBe(1);
  });

  it('picks quick retos without repeating until pool is exhausted', () => {
    const used: string[] = [];
    for (let i = 0; i < 30; i++) {
      const pick = pickQuickReto(BASE_CARDS, used, [], () => 0);
      expect(pick).not.toBeNull();
      expect(pick!.resetUsed).toBe(false);
      expect(used).not.toContain(pick!.card.id);
      used.push(pick!.card.id);
    }

    const overflow = pickQuickReto(BASE_CARDS, used, [], () => 0);
    expect(overflow).not.toBeNull();
    expect(overflow!.resetUsed).toBe(true);
  });

  it('merges overrides and custom cards cleanly', () => {
    const effective = getEffectiveCards(
      BASE_CARDS,
      { 'original-n1-01': { text: 'Pregunta editada', timerSeconds: 45 } },
      [
        {
          id: 'custom-1',
          deckId: 'original',
          levelId: 'original-n1',
          text: 'Carta propia de prueba',
          timerSeconds: 15,
        },
      ],
    );

    expect(effective).toHaveLength(167);
    const edited = effective.find((c) => c.id === 'original-n1-01');
    expect(edited?.text).toBe('Pregunta editada');
    expect(edited?.originalText).toContain('mentira más ridícula');
    expect(edited?.timerSeconds).toBe(45);
    expect(edited?.isEdited).toBe(true);

    const custom = effective.find((c) => c.id === 'custom-1');
    expect(custom?.isCustom).toBe(true);
    expect(custom?.indexInLevel).toBe(26);

    const prog = getLevelProgress(effective, ['original-n1-01'], 'original-n1');
    expect(prog).toEqual({ played: 1, total: 26 });
  });

  it('formats timer seconds cleanly', () => {
    expect(formatTimerSeconds(5)).toBe('00:05');
    expect(formatTimerSeconds(60)).toBe('01:00');
    expect(formatTimerSeconds(240)).toBe('04:00');
  });

  it('sanitizes persisted sessions and discards corrupt or empty data', () => {
    const validIds = new Set(BASE_CARDS.map((c) => c.id));
    expect(sanitizeSession(null, validIds)).toBeNull();
    expect(sanitizeSession({ id: 'x' }, validIds)).toBeNull();
    expect(
      sanitizeSession(
        {
          id: 's1',
          title: 'Test',
          source: { type: 'deck', deckId: 'original' },
          cardIds: ['missing-id'],
          currentIndex: 0,
        },
        validIds,
      ),
    ).toBeNull();

    const cleaned = sanitizeSession(
      {
        id: 's1',
        title: 'Test',
        source: { type: 'level', deckId: 'original', levelId: 'original-n1' },
        cardIds: ['missing-id', 'original-n1-01', 'original-n1-02'],
        currentIndex: 99,
        turnIndex: 1,
      },
      validIds,
    );
    expect(cleaned).toEqual({
      id: 's1',
      title: 'Test',
      source: { type: 'level', deckId: 'original', levelId: 'original-n1' },
      cardIds: ['original-n1-01', 'original-n1-02'],
      currentIndex: 2,
      turnIndex: 1,
      quickRetosUsed: [],
    });
  });

  it('removes deleted custom cards from active sessions without skipping the current card', () => {
    const base = {
      id: 's1',
      title: 'Mix',
      source: { type: 'level', deckId: 'original', levelId: 'original-n1' } as const,
      cardIds: ['c1', 'c2', 'c3'],
      currentIndex: 2,
      turnIndex: 0 as const,
      quickRetosUsed: [],
    };
    const afterBefore = removeCardFromSession(base, 'c1');
    expect(afterBefore?.cardIds).toEqual(['c2', 'c3']);
    expect(afterBefore?.currentIndex).toBe(1);
    expect(afterBefore?.cardIds[afterBefore.currentIndex]).toBe('c3');

    expect(
      removeCardFromSession({ ...base, cardIds: ['c1'], currentIndex: 0 }, 'c1'),
    ).toBeNull();
  });

  it('countMixCards matches buildSessionCards length without shuffling', () => {
    const mix = {
      levelIds: ['original-n1', 'retos-all', 'picante-n1'] as const,
      order: 'shuffled' as const,
      onlyUnplayed: true,
      includeCierreAtEnd: true,
    };
    const played = ['original-n1-01', 'retos-all-01'];
    const built = buildSessionCards(
      BASE_CARDS,
      { type: 'mix', mix: { ...mix, levelIds: [...mix.levelIds] } },
      { defaultOrder: 'shuffled', playedIds: played, rng: () => 0.5 },
    );
    const counted = countMixCards(
      BASE_CARDS,
      { ...mix, levelIds: [...mix.levelIds] },
      played,
    );
    expect(counted).toBe(built.length);
  });
});
