import { useEffect, useState } from 'react';
import { DECK_BY_ID, LEVELS } from '../data/decks';
import type { Card, DeckId, LevelId } from '../types/game';
import { ModalDialog } from './ModalDialog';

interface CardEditorDialogProps {
  open: boolean;
  card: Card | null;
  onClose: () => void;
  onSaveEdit: (cardId: string, patch: { text: string; timerSeconds?: number }) => void;
  onResetOriginal: (cardId: string) => void;
  onCreateCustom: (input: {
    deckId: DeckId;
    levelId: LevelId;
    text: string;
    timerSeconds?: number;
  }) => void;
  onDeleteCustom: (cardId: string) => void;
}

export function CardEditorDialog({
  open,
  card,
  onClose,
  onSaveEdit,
  onResetOriginal,
  onCreateCustom,
  onDeleteCustom,
}: CardEditorDialogProps) {
  const isNew = card === null;
  const [text, setText] = useState('');
  const [timerInput, setTimerInput] = useState('');
  const [levelId, setLevelId] = useState<LevelId>('original-n1');

  useEffect(() => {
    if (!open) return;
    if (card) {
      setText(card.text);
      setTimerInput(typeof card.timerSeconds === 'number' ? String(card.timerSeconds) : '');
      setLevelId(card.levelId);
    } else {
      setText('');
      setTimerInput('');
      setLevelId('original-n1');
    }
  }, [open, card]);

  const parsedTimer = (() => {
    const trimmed = timerInput.trim();
    if (!trimmed) return undefined;
    const n = Number(trimmed);
    return Number.isFinite(n) && n > 0 ? Math.min(3600, Math.round(n)) : undefined;
  })();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    if (card) {
      onSaveEdit(card.id, { text: text.trim(), timerSeconds: parsedTimer });
    } else {
      const selectedLevel = LEVELS.find((l) => l.id === levelId) ?? LEVELS[0];
      onCreateCustom({
        deckId: selectedLevel.deckId,
        levelId: selectedLevel.id,
        text: text.trim(),
        timerSeconds: parsedTimer,
      });
    }
    onClose();
  };

  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      title={isNew ? 'Nueva carta propia' : 'Editar carta'}
      footer={
        <>
          {card?.isCustom ? (
            <button
              type="button"
              className="btn-secondary"
              style={{ marginRight: 'auto' }}
              onClick={() => {
                onDeleteCustom(card.id);
                onClose();
              }}
            >
              Eliminar carta
            </button>
          ) : null}

          {card && !card.isCustom && card.isEdited ? (
            <button
              type="button"
              className="btn-secondary"
              style={{ marginRight: 'auto' }}
              onClick={() => {
                onResetOriginal(card.id);
                onClose();
              }}
            >
              Restaurar original
            </button>
          ) : null}

          <button type="button" className="btn-secondary" onClick={onClose}>
            Cancelar
          </button>
          <button
            type="submit"
            form="card-editor-form"
            className="btn-primary btn-coral"
            disabled={text.trim().length === 0}
          >
            {isNew ? 'Agregar carta' : 'Guardar cambios'}
          </button>
        </>
      }
    >
      <form id="card-editor-form" onSubmit={handleSubmit} className="field-group" style={{ gap: 16 }}>
        {isNew ? (
          <div className="field-group">
            <label htmlFor="card-level-select" className="field-label">
              Mazo y nivel
            </label>
            <select
              id="card-level-select"
              className="select-input"
              value={levelId}
              onChange={(e) => setLevelId(e.target.value as LevelId)}
            >
              {LEVELS.filter((l) => l.id !== 'original-cierre').map((lvl) => (
                <option key={lvl.id} value={lvl.id}>
                  {DECK_BY_ID[lvl.deckId].title} — {lvl.title}
                </option>
              ))}
            </select>
          </div>
        ) : null}

        <div className="field-group">
          <label htmlFor="card-text-input" className="field-label">
            Texto de la carta
          </label>
          <textarea
            id="card-text-input"
            className="textarea-input"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Escribí una pregunta o un reto pensado para ustedes..."
            autoFocus
            required
          />
        </div>

        <div className="field-group">
          <label htmlFor="card-timer-input" className="field-label">
            Temporizador opcional (en segundos)
          </label>
          <input
            id="card-timer-input"
            type="number"
            min={5}
            max={3600}
            className="text-input"
            value={timerInput}
            onChange={(e) => setTimerInput(e.target.value)}
            placeholder="Dejar vacío si no lleva reloj (ej. 30)"
          />
        </div>

        {card && !card.isCustom && card.originalText !== text ? (
          <div className="field-group">
            <span className="field-hint" style={{ fontWeight: 600 }}>
              Texto literal del PDF original:
            </span>
            <p className="field-hint">{card.originalText}</p>
          </div>
        ) : null}
      </form>
    </ModalDialog>
  );
}
