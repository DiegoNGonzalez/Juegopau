import { useEffect, useState } from 'react';
import type { ThemePreference } from '../types/game';
import { ModalDialog } from './ModalDialog';

interface SettingsDialogProps {
  open: boolean;
  onClose: () => void;
  playerNames: [string, string];
  defaultOrder: 'original' | 'shuffled';
  theme: ThemePreference;
  playedCount: number;
  totalCount: number;
  onSaveNames: (names: [string, string]) => void;
  onChangeOrder: (order: 'original' | 'shuffled') => void;
  onChangeTheme: (theme: ThemePreference) => void;
  onResetProgress: () => void;
}

export function SettingsDialog({
  open,
  onClose,
  playerNames,
  defaultOrder,
  theme,
  playedCount,
  totalCount,
  onSaveNames,
  onChangeOrder,
  onChangeTheme,
  onResetProgress,
}: SettingsDialogProps) {
  const [nameA, setNameA] = useState(playerNames[0]);
  const [nameB, setNameB] = useState(playerNames[1]);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (!open) return;
    setNameA(playerNames[0]);
    setNameB(playerNames[1]);
    setConfirmReset(false);
  }, [open, playerNames]);

  const handleClose = () => {
    onSaveNames([nameA.trim(), nameB.trim()]);
    onClose();
  };

  return (
    <ModalDialog
      open={open}
      onClose={handleClose}
      title="Ajustes"
      footer={
        <button type="button" className="btn-primary" onClick={handleClose}>
          Guardar
        </button>
      }
    >
      <div className="field-group">
        <span className="field-label">Turnos de lectura (opcional)</span>
        <span className="field-hint">
          Si completan los dos nombres, la carta muestra a quién le toca leer cada turno.
        </span>
        <div className="two-col-fields">
          <input
            type="text"
            className="text-input"
            placeholder="Nombre 1 (ej. Diego)"
            value={nameA}
            onChange={(e) => setNameA(e.target.value)}
            maxLength={24}
            aria-label="Nombre 1"
          />
          <input
            type="text"
            className="text-input"
            placeholder="Nombre 2 (ej. Pau)"
            value={nameB}
            onChange={(e) => setNameB(e.target.value)}
            maxLength={24}
            aria-label="Nombre 2"
          />
        </div>
      </div>

      <div className="field-group">
        <span className="field-label">Orden al iniciar un nivel</span>
        <div className="segmented" role="group" aria-label="Orden al iniciar un nivel">
          <button
            type="button"
            className="segmented-btn"
            aria-pressed={defaultOrder === 'shuffled'}
            onClick={() => onChangeOrder('shuffled')}
          >
            Mezcladas
          </button>
          <button
            type="button"
            className="segmented-btn"
            aria-pressed={defaultOrder === 'original'}
            onClick={() => onChangeOrder('original')}
          >
            Orden del PDF
          </button>
        </div>
      </div>

      <div className="field-group">
        <span className="field-label">Apariencia</span>
        <div className="segmented" role="group" aria-label="Tema de color">
          {(
            [
              ['system', 'Sistema'],
              ['light', 'Claro'],
              ['dark', 'Oscuro'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              className="segmented-btn"
              aria-pressed={theme === key}
              onClick={() => onChangeTheme(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="field-group">
        <span className="field-label">
          Progreso guardado (<span className="tabular">{playedCount}/{totalCount}</span> cartas jugadas)
        </span>
        <div className="confirm-zone">
          <p className="confirm-msg" data-hidden={!confirmReset}>
            Se reiniciará el contador de cartas jugadas y cualquier partida abierta. Las cartas propias y favoritas se mantienen.
          </p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {confirmReset ? (
              <>
                <button
                  type="button"
                  className="btn-primary btn-danger"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                  }}
                >
                  Confirmar reinicio
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  autoFocus
                  onClick={() => setConfirmReset(false)}
                >
                  Cancelar
                </button>
              </>
            ) : (
              <button
                type="button"
                className="btn-secondary"
                disabled={playedCount === 0}
                onClick={() => setConfirmReset(true)}
              >
                Reiniciar progreso jugado
              </button>
            )}
          </div>
        </div>
      </div>
    </ModalDialog>
  );
}
