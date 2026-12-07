import { useMemo, useState } from 'react';
import { DECKS, LEVEL_BY_ID } from '../data/decks';
import { countMixCards } from '../logic/session';
import type { Card, LevelId, MixConfig } from '../types/game';
import { ModalDialog } from './ModalDialog';

interface MixBuilderDialogProps {
  open: boolean;
  onClose: () => void;
  allCards: Card[];
  playedIds: string[];
  onStartMix: (mix: MixConfig) => void;
}

const DEFAULT_LEVELS: LevelId[] = ['original-n1', 'original-n2', 'retos-all'];

export function MixBuilderDialog({
  open,
  onClose,
  allCards,
  playedIds,
  onStartMix,
}: MixBuilderDialogProps) {
  const [selectedLevels, setSelectedLevels] = useState<LevelId[]>(DEFAULT_LEVELS);
  const [order, setOrder] = useState<'progressive' | 'shuffled'>('progressive');
  const [onlyUnplayed, setOnlyUnplayed] = useState(false);
  const [includeCierreAtEnd, setIncludeCierreAtEnd] = useState(true);

  const toggleLevel = (id: LevelId) => {
    setSelectedLevels((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const mixConfig: MixConfig = useMemo(
    () => ({
      levelIds: selectedLevels,
      order,
      onlyUnplayed,
      includeCierreAtEnd,
    }),
    [selectedLevels, order, onlyUnplayed, includeCierreAtEnd],
  );

  const previewCount = useMemo(
    () => countMixCards(allCards, mixConfig, playedIds),
    [allCards, mixConfig, playedIds],
  );

  const levelCardCounts = useMemo(() => {
    const counts = new Map<LevelId, number>();
    for (const card of allCards) {
      counts.set(card.levelId, (counts.get(card.levelId) ?? 0) + 1);
    }
    return counts;
  }, [allCards]);

  const selectableLevels = useMemo(
    () =>
      DECKS.map((deck) => ({
        deck,
        levels: deck.levelIds
          .filter((id) => id !== 'original-cierre')
          .map((id) => LEVEL_BY_ID[id]),
      })),
    [],
  );

  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      title="Armar la noche"
      footer={
        <>
          <button type="button" className="btn-secondary" onClick={onClose}>
            Cancelar
          </button>
          <button
            type="button"
            className="btn-primary btn-coral"
            disabled={previewCount === 0}
            onClick={() => {
              onStartMix(mixConfig);
              onClose();
            }}
          >
            Empezar ({previewCount} cartas)
          </button>
        </>
      }
    >
      <div className="field-group">
        <span className="field-label">Elegí los tramos para esta partida</span>
        {selectableLevels.map(({ deck, levels }) => (
          <div key={deck.id} className="check-list" style={{ marginTop: 6 }}>
            <div className="field-hint" style={{ fontWeight: 600 }}>
              {deck.title}
            </div>
            {levels.map((level) => {
              const checked = selectedLevels.includes(level.id);
              const count = levelCardCounts.get(level.id) ?? 0;
              return (
                <label key={level.id} className="check-row">
                  <span className="check-row-left">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleLevel(level.id)}
                    />
                    <span
                      style={{
                        width: 10,
                        height: 18,
                        borderRadius: 3,
                        backgroundColor: level.bgColor,
                        display: 'inline-block',
                      }}
                      aria-hidden="true"
                    />
                    <span>{level.title}</span>
                  </span>
                  <span className="field-hint tabular">{count}</span>
                </label>
              );
            })}
          </div>
        ))}
      </div>

      <div className="field-group">
        <span className="field-label">Orden de las cartas</span>
        <div className="segmented" role="group" aria-label="Orden de la mezcla">
          <button
            type="button"
            className="segmented-btn"
            aria-pressed={order === 'progressive'}
            onClick={() => setOrder('progressive')}
          >
            Progresivo por intensidad
          </button>
          <button
            type="button"
            className="segmented-btn"
            aria-pressed={order === 'shuffled'}
            onClick={() => setOrder('shuffled')}
          >
            Todo mezclado
          </button>
        </div>
      </div>

      <div className="check-list">
        <label className="check-row">
          <span className="check-row-left">
            <input
              type="checkbox"
              checked={onlyUnplayed}
              onChange={(e) => setOnlyUnplayed(e.target.checked)}
            />
            <span>Solo cartas que todavía no jugaron</span>
          </span>
        </label>

        <label className="check-row">
          <span className="check-row-left">
            <input
              type="checkbox"
              checked={includeCierreAtEnd}
              onChange={(e) => setIncludeCierreAtEnd(e.target.checked)}
            />
            <span>Terminar con la carta de Cierre (1 minuto)</span>
          </span>
        </label>
      </div>
    </ModalDialog>
  );
}
