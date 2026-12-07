import { useEffect, useState } from 'react';
import { DECK_BY_ID, DECKS } from '../data/decks';
import type { DeckId } from '../types/game';
import { ModalDialog } from './ModalDialog';

interface RulesDialogProps {
  open: boolean;
  onClose: () => void;
  initialDeck?: DeckId;
}

export function RulesDialog({ open, onClose, initialDeck = 'original' }: RulesDialogProps) {
  const [activeTab, setActiveTab] = useState<DeckId>(initialDeck);

  useEffect(() => {
    if (open) {
      setActiveTab(initialDeck);
    }
  }, [open, initialDeck]);

  const deck = DECK_BY_ID[activeTab];

  return (
    <ModalDialog
      open={open}
      onClose={onClose}
      title="Cómo se juega"
      footer={
        <button type="button" className="btn-primary" onClick={onClose}>
          Listo
        </button>
      }
    >
      <div className="segmented" role="group" aria-label="Elegir mazo">
        {DECKS.map((d) => (
          <button
            key={d.id}
            type="button"
            className="segmented-btn"
            aria-pressed={activeTab === d.id}
            onClick={() => setActiveTab(d.id)}
          >
            {d.title}
          </button>
        ))}
      </div>

      <p className="field-hint">{deck.subtitle}</p>

      <div className="rules-list">
        {deck.rules.map((rule) => (
          <div key={rule.number} className="rule-item">
            <span className="rule-num tabular">{rule.number}</span>
            <div>
              <div className="rule-title">{rule.title}</div>
              <p className="rule-body">{rule.body}</p>
            </div>
          </div>
        ))}
      </div>
    </ModalDialog>
  );
}
