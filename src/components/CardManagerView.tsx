import { useMemo, useState } from 'react';
import { DECK_BY_ID, LEVEL_BY_ID } from '../data/decks';
import type { Card } from '../types/game';
import { ArrowLeftIcon, HeartIcon } from './Icons';

type FilterTab = 'all' | 'original' | 'picante' | 'retos' | 'favorites' | 'custom';

interface CardManagerViewProps {
  allCards: Card[];
  favoriteIds: string[];
  onBack: () => void;
  onCreateNew: () => void;
  onEditCard: (card: Card) => void;
  onToggleFavorite: (cardId: string) => void;
}

export function CardManagerView({
  allCards,
  favoriteIds,
  onBack,
  onCreateNew,
  onEditCard,
  onToggleFavorite,
}: CardManagerViewProps) {
  const [filter, setFilter] = useState<FilterTab>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const favSet = new Set(favoriteIds);
    return allCards.filter((card) => {
      if (filter === 'original' && card.deckId !== 'original') return false;
      if (filter === 'picante' && card.deckId !== 'picante') return false;
      if (filter === 'retos' && card.deckId !== 'retos') return false;
      if (filter === 'favorites' && !favSet.has(card.id)) return false;
      if (filter === 'custom' && !card.isCustom && !card.isEdited) return false;
      if (q && !card.text.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [allCards, favoriteIds, filter, query]);

  return (
    <div className="app-container">
      <header className="topbar">
        <button type="button" className="icon-text-btn" onClick={onBack}>
          <ArrowLeftIcon />
          <span>Volver</span>
        </button>
        <h1 style={{ fontSize: 'var(--text-heading)', fontWeight: 700 }}>
          Cartas (<span className="tabular">{filtered.length}</span>)
        </h1>
        <button type="button" className="btn-primary btn-coral" onClick={onCreateNew}>
          + Nueva carta
        </button>
      </header>

      <div className="manager-toolbar">
        <input
          type="search"
          className="text-input"
          style={{ maxWidth: 320 }}
          placeholder="Buscar por palabra..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Buscar cartas"
        />

        <div className="segmented" role="group" aria-label="Filtrar cartas">
          {(
            [
              ['all', 'Todas'],
              ['original', 'Original'],
              ['picante', 'Picante'],
              ['retos', 'Retos'],
              ['favorites', 'Favoritas'],
              ['custom', 'Propias / Editadas'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              className="segmented-btn"
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="field-hint" style={{ paddingBlock: 32 }}>
          No hay cartas que coincidan con este filtro.
        </p>
      ) : (
        <div className="manager-cards-list">
          {filtered.map((card) => {
            const level = LEVEL_BY_ID[card.levelId];
            const deck = DECK_BY_ID[card.deckId];
            const isFav = favoriteIds.includes(card.id);
            return (
              <div key={card.id} className="manager-card-item">
                <div className="manager-card-head">
                  <span className="manager-card-level">
                    <span
                      style={{
                        width: 10,
                        height: 16,
                        borderRadius: 3,
                        backgroundColor: level.bgColor,
                        display: 'inline-block',
                      }}
                      aria-hidden="true"
                    />
                    <span>
                      {deck.title} · {level.shortTitle}
                    </span>
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    {typeof card.timerSeconds === 'number' ? (
                      <span className="tabular">{card.timerSeconds}s</span>
                    ) : null}
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label={isFav ? 'Quitar favorita' : 'Marcar favorita'}
                      aria-pressed={isFav}
                      onClick={() => onToggleFavorite(card.id)}
                    >
                      <HeartIcon filled={isFav} />
                    </button>
                  </div>
                </div>

                <p className="manager-card-text">{card.text}</p>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="field-hint">
                    {card.isCustom ? 'Carta propia' : card.isEdited ? 'Editada' : `Carta #${card.indexInLevel}`}
                  </span>
                  <button
                    type="button"
                    className="btn-secondary"
                    style={{ minHeight: 36, padding: '6px 12px' }}
                    onClick={() => onEditCard(card)}
                  >
                    Editar
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
