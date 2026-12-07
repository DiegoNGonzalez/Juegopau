import { DECK_BY_ID, DECKS, LEVEL_BY_ID } from '../data/decks';
import { getLevelProgress } from '../logic/session';
import type { Card, DeckId, GameSession, LevelId, SessionSource } from '../types/game';
import {
  ArrowRightIcon,
  BookIcon,
  BubbleIcon,
  CardsStackIcon,
  ShuffleIcon,
  SlidersIcon,
} from './Icons';

interface HomeViewProps {
  allCards: Card[];
  playedIds: string[];
  activeSession: GameSession | null;
  onStartSession: (source: SessionSource) => void;
  onResumeSession: () => void;
  onDiscardSession: () => void;
  onOpenMix: () => void;
  onOpenRules: () => void;
  onOpenCards: () => void;
  onOpenSettings: () => void;
}

export function HomeView({
  allCards,
  playedIds,
  activeSession,
  onStartSession,
  onResumeSession,
  onDiscardSession,
  onOpenMix,
  onOpenRules,
  onOpenCards,
  onOpenSettings,
}: HomeViewProps) {
  const originalDeck = DECK_BY_ID.original;
  const picanteDeck = DECK_BY_ID.picante;
  const retosDeck = DECK_BY_ID.retos;
  const retosProgress = getLevelProgress(allCards, playedIds, 'retos-all');

  const renderLevelRows = (levelIds: LevelId[], deckId: DeckId) => (
    <div className="levels-list">
      {levelIds.map((levelId) => {
        const level = LEVEL_BY_ID[levelId];
        const { played, total } = getLevelProgress(allCards, playedIds, levelId);
        return (
          <button
            key={levelId}
            type="button"
            className="level-row"
            onClick={() => onStartSession({ type: 'level', deckId, levelId })}
          >
            <div className="level-row-left">
              <span
                className="level-swatch"
                style={{ backgroundColor: level.bgColor }}
                aria-hidden="true"
              />
              <div>
                <div className="level-row-title">{level.title}</div>
                <div className="level-row-meta tabular">
                  {played}/{total} jugadas
                </div>
              </div>
            </div>
            <ArrowRightIcon />
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="app-container">
      <header className="topbar">
        <div className="brand-mark">
          <span style={{ color: 'var(--brand-coral)', display: 'inline-flex' }}>
            <BubbleIcon size={24} />
          </span>
          <span>Che, Contame</span>
        </div>
        <nav className="topbar-nav" aria-label="Menú principal">
          <button type="button" className="icon-text-btn" onClick={onOpenRules}>
            <BookIcon />
            <span>Reglas</span>
          </button>
          <button type="button" className="icon-text-btn" onClick={onOpenCards}>
            <CardsStackIcon />
            <span>Cartas</span>
          </button>
          <button type="button" className="icon-text-btn" onClick={onOpenSettings}>
            <SlidersIcon />
            <span>Ajustes</span>
          </button>
        </nav>
      </header>

      <section className="home-intro">
        <div>
          <h1 className="home-title">El juego de preguntas para jugar de a dos.</h1>
          <p className="home-subtitle">
            Elegí un mazo, arrancá por un nivel o armá una mezcla a medida para la noche de hoy.
          </p>
        </div>
      </section>

      {activeSession && activeSession.currentIndex < activeSession.cardIds.length ? (
        <section className="resume-strip" aria-label="Partida en curso">
          <div className="resume-info">
            <h2>{activeSession.title}</h2>
            <p className="tabular">
              Carta {activeSession.currentIndex + 1} de {activeSession.cardIds.length}
            </p>
          </div>
          <div className="resume-actions">
            <button type="button" className="btn-secondary" onClick={onDiscardSession}>
              Descartar
            </button>
            <button type="button" className="btn-primary btn-coral" onClick={onResumeSession}>
              Continuar
            </button>
          </div>
        </section>
      ) : null}

      <main className="decks-grid">
        <article className="deck-panel">
          <div>
            <div className="deck-header">
              <div>
                <div className="deck-title-row">
                  <span
                    className="deck-dot"
                    style={{ backgroundColor: originalDeck.accentColor }}
                    aria-hidden="true"
                  />
                  <h2 className="deck-title">{originalDeck.title}</h2>
                </div>
                <p className="deck-subtitle">{originalDeck.subtitle}</p>
              </div>
            </div>
          </div>

          {renderLevelRows(originalDeck.levelIds, 'original')}

          <div className="deck-footer">
            <button
              type="button"
              className="btn-primary"
              onClick={() => onStartSession({ type: 'deck', deckId: 'original' })}
            >
              Jugar mazo completo
            </button>
          </div>
        </article>

        <article className="deck-panel deck-panel-picante">
          <div>
            <div className="deck-header">
              <div>
                <div className="deck-title-row">
                  <span
                    className="deck-dot"
                    style={{ backgroundColor: picanteDeck.accentColor }}
                    aria-hidden="true"
                  />
                  <h2 className="deck-title">{picanteDeck.title}</h2>
                </div>
                <p className="deck-subtitle">{picanteDeck.subtitle}</p>
              </div>
            </div>
          </div>

          {renderLevelRows(picanteDeck.levelIds, 'picante')}

          <div className="deck-footer">
            <button
              type="button"
              className="btn-primary btn-deck"
              onClick={() => onStartSession({ type: 'deck', deckId: 'picante' })}
            >
              Jugar Picante completo
            </button>
          </div>
        </article>

        <article className="deck-panel deck-panel-retos deck-panel-wide">
          <div className="deck-header">
            <div>
              <div className="deck-title-row">
                <h2 className="deck-title">{retosDeck.title}</h2>
              </div>
              <p className="deck-subtitle">
                {retosDeck.subtitle} También podés tirar un reto rápido en cualquier momento mientras jugás otro mazo.
              </p>
            </div>
            <span className="tabular" style={{ fontWeight: 700, fontSize: 'var(--text-sm)' }}>
              {retosProgress.played}/{retosProgress.total} jugados
            </span>
          </div>

          <div className="deck-footer">
            <button
              type="button"
              className="btn-primary btn-deck"
              onClick={() => onStartSession({ type: 'deck', deckId: 'retos' })}
            >
              Tirar retos ({retosProgress.total} cartas)
            </button>
          </div>
        </article>
      </main>

      <section className="mix-panel" aria-label="Mezcla personalizada">
        <div>
          <h2>Armar la noche</h2>
          <p>
            Combiná niveles de {DECKS.map((d) => d.title).join(', ')} en orden progresivo o todo mezclado.
          </p>
        </div>
        <button type="button" className="btn-primary btn-coral" onClick={onOpenMix}>
          <ShuffleIcon />
          <span>Mezcla a medida</span>
        </button>
      </section>
    </div>
  );
}
