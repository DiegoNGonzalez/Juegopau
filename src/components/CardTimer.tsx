import { useEffect, useState } from 'react';
import { formatTimerSeconds } from '../logic/session';

interface CardTimerProps {
  cardId: string;
  durationSeconds: number;
}

export function CardTimer({ cardId, durationSeconds }: CardTimerProps) {
  const [remaining, setRemaining] = useState(durationSeconds);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    setRemaining(durationSeconds);
    setRunning(false);
  }, [cardId, durationSeconds]);

  useEffect(() => {
    if (!running) return;
    const interval = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [running]);

  const progress = durationSeconds > 0 ? (remaining / durationSeconds) * 100 : 0;
  const finished = remaining === 0;

  return (
    <div className="card-timer" aria-live="polite">
      <div className="card-timer-top">
        <span className="card-timer-clock tabular">{formatTimerSeconds(remaining)}</span>
        <span className="card-timer-status">
          {finished ? 'Tiempo cumplido' : running ? 'Corriendo' : 'Temporizador'}
        </span>
      </div>
      <div className="card-timer-track" aria-hidden="true">
        <div className="card-timer-fill" style={{ width: `${progress}%` }} />
      </div>
      <div className="card-timer-actions">
        <button
          type="button"
          className="timer-btn timer-btn-solid"
          onClick={() => {
            if (finished) {
              setRemaining(durationSeconds);
              setRunning(true);
            } else {
              setRunning((r) => !r);
            }
          }}
        >
          <span>{finished ? 'Repetir' : running ? 'Pausar' : 'Iniciar'}</span>
        </button>
        <button
          type="button"
          className="timer-btn"
          onClick={() => {
            setRunning(false);
            setRemaining(durationSeconds);
          }}
        >
          Reiniciar
        </button>
      </div>
    </div>
  );
}
