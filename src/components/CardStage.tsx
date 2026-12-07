import { useEffect, useMemo, useRef, useState } from 'react';
import { DECK_BY_ID, LEVEL_BY_ID } from '../data/decks';
import type { Card, GameSession, SessionSource } from '../types/game';
import { CardTimer } from './CardTimer';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BookIcon,
  BubbleIcon,
  EditIcon,
  HeartIcon,
  ShuffleIcon,
} from './Icons';
import { ModalDialog } from './ModalDialog';

interface CardStageProps {
  session: GameSession;
  cardById: Map<string, Card>;
  allCards: Card[];
  playerNames: [string, string];
  favoriteIds: string[];
  onBackHome: () => void;
  onNext: () => void;
  onSkip: () => void;
  onPrev: () => void;
  onSwapTurn: () => void;
  onToggleFavorite: (cardId: string) => void;
  onEditCard: (card: Card) => void;
  onOpenRules: () => void;
  onDrawQuickReto: () => Card | null;
  onStartSession: (source: SessionSource) => void;
  onDiscardSession: () => void;
}

export function CardStage({
  session,
  cardById,
  allCards,
  playerNames,
  favoriteIds,
  onBackHome,
  onNext,
  onSkip,
  onPrev,
  onSwapTurn,
  onToggleFavorite,
  onEditCard,
  onOpenRules,
  onDrawQuickReto,
  onStartSession,
  onDiscardSession,
}: CardStageProps) {
  const total = session.cardIds.length;
  const isFinished = session.currentIndex >= total;
  const currentCard = isFinished ? undefined : cardById.get(session.cardIds[session.currentIndex]);
  const prevCard =
    session.currentIndex > 0 ? cardById.get(session.cardIds[session.currentIndex - 1]) : undefined;

  const currentLevel = currentCard ? LEVEL_BY_ID[currentCard.levelId] : undefined;
  const isPicanteAtmosphere =
    currentCard?.deckId === 'picante' ||
    (session.source.type === 'deck' && session.source.deckId === 'picante') ||
    (session.source.type === 'level' && session.source.deckId === 'picante');

  const [dismissedLevelBanner, setDismissedLevelBanner] = useState<string | null>(null);
  const [quickReto, setQuickReto] = useState<Card | null>(null);
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);

  const showLevelTransition = useMemo(() => {
    if (session.source.type === 'mix' && session.source.mix.order === 'shuffled') return false;
    if (!currentCard || !prevCard) return false;
    if (currentCard.levelId === prevCard.levelId) return false;
    const key = `${session.id}-${currentCard.levelId}-${session.currentIndex}`;
    return dismissedLevelBanner !== key;
  }, [session.source, currentCard, prevCard, session.id, session.currentIndex, dismissedLevelBanner]);

  const transitionKey = currentCard
    ? `${session.id}-${currentCard.levelId}-${session.currentIndex}`
    : '';

  useEffect(() => {
    setDragX(0);
    setIsDragging(false);
  }, [session.currentIndex, session.id]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (quickReto) return;
      if (document.querySelector('dialog[open]')) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        if (!showLevelTransition && !isFinished) onNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (!showLevelTransition && session.currentIndex > 0) onPrev();
      } else if (e.key.toLowerCase() === 's') {
        if (!showLevelTransition && !isFinished) onSkip();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quickReto, showLevelTransition, isFinished, session.currentIndex, onNext, onPrev, onSkip]);

  const hasBothNames = playerNames[0].trim().length > 0 && playerNames[1].trim().length > 0;
  const activeReader = hasBothNames ? playerNames[session.turnIndex].trim() : null;
  const isRetosOnly =
    session.source.type === 'deck' && session.source.deckId === 'retos';

  const closingCardAvailable = useMemo(
    () => allCards.some((c) => c.levelId === 'original-cierre'),
    [allCards],
  );

  const handlePointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest('button')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!pointerStartRef.current) return;
    const dx = e.clientX - pointerStartRef.current.x;
    const dy = e.clientY - pointerStartRef.current.y;
    if (Math.abs(dy) > Math.abs(dx) * 1.4 && Math.abs(dx) < 18) {
      return;
    }
    setDragX(Math.max(-140, Math.min(140, dx)));
  };

  const handlePointerEnd = () => {
    if (!pointerStartRef.current) return;
    pointerStartRef.current = null;
    setIsDragging(false);
    if (dragX <= -72) {
      setDragX(0);
      onNext();
    } else if (dragX >= 72 && session.currentIndex > 0) {
      setDragX(0);
      onPrev();
    } else {
      setDragX(0);
    }
  };

  const footerBrand =
    currentCard?.deckId === 'picante' ? 'Che, Picante' : 'Che, Contame';

  return (
    <div className={`stage-shell ${isPicanteAtmosphere ? 'stage-atmosphere-picante' : ''}`}>
      <header className="stage-topbar">
        <button
          type="button"
          className="icon-text-btn"
          onClick={onBackHome}
          aria-label="Volver al inicio"
        >
          <ArrowLeftIcon />
          <span>Mazos</span>
        </button>

        <div className="stage-progress-block">
          <span className="stage-session-title">
            {currentLevel ? currentLevel.title : session.title}
          </span>
          <span className="stage-counter tabular">
            {isFinished
              ? `${total} / ${total}`
              : `${session.currentIndex + 1} / ${total}`}
          </span>
        </div>

        <div className="stage-actions">
          {currentCard ? (
            <>
              <button
                type="button"
                className="icon-btn"
                aria-label={
                  favoriteIds.includes(currentCard.id)
                    ? 'Quitar de favoritas'
                    : 'Guardar en favoritas'
                }
                aria-pressed={favoriteIds.includes(currentCard.id)}
                onClick={() => onToggleFavorite(currentCard.id)}
              >
                <HeartIcon filled={favoriteIds.includes(currentCard.id)} />
              </button>
              <button
                type="button"
                className="icon-btn"
                aria-label="Editar esta carta"
                onClick={() => onEditCard(currentCard)}
              >
                <EditIcon />
              </button>
            </>
          ) : null}
          <button
            type="button"
            className="icon-btn"
            aria-label="Ver reglas"
            onClick={onOpenRules}
          >
            <BookIcon />
          </button>
        </div>
      </header>

      <main className="stage-center">
        {activeReader && !isFinished ? (
          <button
            type="button"
            className="turn-banner"
            onClick={onSwapTurn}
            title="Tocá para cambiar quién lee"
          >
            <span>Lee: {activeReader}</span>
          </button>
        ) : null}

        {isFinished ? (
          <section className="interlude-card" aria-label="Fin de la partida">
            <h2>Gracias por jugar.</h2>
            <p>
              Recorrieron {total} {total === 1 ? 'carta' : 'cartas'} de {session.title}. Ojalá la charla siga más allá del mazo.
            </p>
            <div className="interlude-actions">
              {closingCardAvailable && !session.cardIds.includes('original-cierre-01') ? (
                <button
                  type="button"
                  className="btn-primary btn-coral"
                  onClick={() =>
                    onStartSession({
                      type: 'level',
                      deckId: 'original',
                      levelId: 'original-cierre',
                    })
                  }
                >
                  Ir a la carta de Cierre
                </button>
              ) : null}
              <button
                type="button"
                className="btn-primary"
                onClick={() => onStartSession(session.source)}
              >
                Volver a jugar este recorrido
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  onDiscardSession();
                  onBackHome();
                }}
              >
                Volver al inicio
              </button>
            </div>
          </section>
        ) : showLevelTransition && currentLevel ? (
          <section
            className="interlude-card"
            style={{
              backgroundColor: currentLevel.bgColor,
              color: currentLevel.textColor,
              borderColor: 'transparent',
            }}
          >
            <h2>{currentLevel.title}</h2>
            <p style={{ color: 'inherit', opacity: 0.9 }}>{currentLevel.subtitle}</p>
            <div className="interlude-actions">
              <button
                type="button"
                className="btn-primary"
                style={{
                  backgroundColor: currentLevel.textColor,
                  color: currentLevel.bgColor,
                }}
                onClick={() => setDismissedLevelBanner(transitionKey)}
              >
                Arrancar este tramo
              </button>
            </div>
          </section>
        ) : currentCard && currentLevel ? (
          <article
            className={`play-card ${!isDragging ? 'play-card-animating' : ''} ${
              currentLevel.textColor === '#1a1817' ? 'play-card-light-ink' : ''
            }`}
            style={{
              backgroundColor: currentLevel.bgColor,
              color: currentLevel.textColor,
              transform: `translate3d(${dragX}px, 0, 0) rotate(${dragX * 0.03}deg)`,
              opacity: 1 - Math.min(0.28, Math.abs(dragX) / 420),
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
          >
            <header className="play-card-header">
              <span>{currentLevel.title}</span>
              <span className="tabular">
                {currentCard.levelId === 'original-cierre'
                  ? 'Final'
                  : `${currentCard.indexInLevel}`}
              </span>
            </header>

            <div className="play-card-body">
              <p className="play-card-question">{currentCard.text}</p>
              {typeof currentCard.timerSeconds === 'number' && currentCard.timerSeconds > 0 ? (
                <CardTimer
                  cardId={currentCard.id}
                  durationSeconds={currentCard.timerSeconds}
                />
              ) : null}
            </div>

            <footer className="play-card-footer">
              <span className="play-card-brand">
                <BubbleIcon size={15} />
                <span>{footerBrand}</span>
              </span>
              {currentCard.isCustom ? <span>Propia</span> : currentCard.isEdited ? <span>Editada</span> : null}
            </footer>
          </article>
        ) : null}
      </main>

      {!isFinished && !showLevelTransition ? (
        <footer className="stage-bottom">
          <div className="stage-controls-row">
            <button
              type="button"
              className="btn-secondary"
              disabled={session.currentIndex === 0}
              onClick={onPrev}
              aria-label="Carta anterior"
            >
              <ArrowLeftIcon />
            </button>
            <button type="button" className="btn-secondary" onClick={onSkip}>
              Pasar sin drama
            </button>
            <button type="button" className="btn-primary" onClick={onNext}>
              <span>Siguiente</span>
              <ArrowRightIcon />
            </button>
          </div>

          {!isRetosOnly ? (
            <button
              type="button"
              className="quick-reto-btn"
              onClick={() => {
                const picked = onDrawQuickReto();
                if (picked) setQuickReto(picked);
              }}
            >
              <ShuffleIcon />
              <span>Tirar un Reto rápido ({DECK_BY_ID.retos.title})</span>
            </button>
          ) : null}
        </footer>
      ) : null}

      <ModalDialog
        open={quickReto !== null}
        onClose={() => setQuickReto(null)}
        title="Reto rápido"
        footer={
          <>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                const another = onDrawQuickReto();
                if (another) setQuickReto(another);
              }}
            >
              Sacar otro reto
            </button>
            <button
              type="button"
              className="btn-primary"
              onClick={() => setQuickReto(null)}
            >
              Volver a la carta
            </button>
          </>
        }
      >
        {quickReto ? (
          <div className="quick-reto-surface">
            <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, opacity: 0.9 }}>
              Reto #{quickReto.indexInLevel}
            </div>
            <p className="quick-reto-text">{quickReto.text}</p>
            {typeof quickReto.timerSeconds === 'number' && quickReto.timerSeconds > 0 ? (
              <CardTimer
                cardId={quickReto.id}
                durationSeconds={quickReto.timerSeconds}
              />
            ) : null}
          </div>
        ) : null}
      </ModalDialog>
    </div>
  );
}
