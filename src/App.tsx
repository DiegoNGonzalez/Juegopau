import { useState } from 'react';
import { CardEditorDialog } from './components/CardEditorDialog';
import { CardManagerView } from './components/CardManagerView';
import { CardStage } from './components/CardStage';
import { HomeView } from './components/HomeView';
import { MixBuilderDialog } from './components/MixBuilderDialog';
import { RulesDialog } from './components/RulesDialog';
import { SettingsDialog } from './components/SettingsDialog';
import { useGameStore } from './hooks/useGameStore';
import type { Card, DeckId, SessionSource } from './types/game';

type Screen = 'home' | 'play' | 'cards';

export function App() {
  const {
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
  } = useGameStore();

  const [screen, setScreen] = useState<Screen>('home');
  const [mixOpen, setMixOpen] = useState(false);
  const [rulesOpen, setRulesOpen] = useState(false);
  const [rulesDeck, setRulesDeck] = useState<DeckId>('original');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [editorState, setEditorState] = useState<{ open: boolean; card: Card | null }>({
    open: false,
    card: null,
  });

  const handleStartSession = (source: SessionSource) => {
    const session = startSession(source);
    if (session.cardIds.length > 0) {
      setScreen('play');
    }
  };

  const activeDeckForRules: DeckId = (() => {
    if (screen === 'play' && state.activeSession) {
      const currentId = state.activeSession.cardIds[state.activeSession.currentIndex];
      const card = currentId ? cardById.get(currentId) : undefined;
      if (card) return card.deckId;
    }
    return 'original';
  })();

  return (
    <>
      {screen === 'play' && state.activeSession ? (
        <CardStage
          session={state.activeSession}
          cardById={cardById}
          allCards={allCards}
          playerNames={state.playerNames}
          favoriteIds={state.favoriteIds}
          onBackHome={() => setScreen('home')}
          onNext={nextCard}
          onSkip={skipCard}
          onPrev={prevCard}
          onSwapTurn={swapTurn}
          onToggleFavorite={toggleFavorite}
          onEditCard={(card) => setEditorState({ open: true, card })}
          onOpenRules={() => {
            setRulesDeck(activeDeckForRules);
            setRulesOpen(true);
          }}
          onDrawQuickReto={drawQuickReto}
          onStartSession={handleStartSession}
          onDiscardSession={clearActiveSession}
        />
      ) : screen === 'cards' ? (
        <CardManagerView
          allCards={allCards}
          favoriteIds={state.favoriteIds}
          onBack={() => setScreen('home')}
          onCreateNew={() => setEditorState({ open: true, card: null })}
          onEditCard={(card) => setEditorState({ open: true, card })}
          onToggleFavorite={toggleFavorite}
        />
      ) : (
        <HomeView
          allCards={allCards}
          playedIds={state.playedIds}
          activeSession={state.activeSession}
          onStartSession={handleStartSession}
          onResumeSession={() => setScreen('play')}
          onDiscardSession={clearActiveSession}
          onOpenMix={() => setMixOpen(true)}
          onOpenRules={() => {
            setRulesDeck('original');
            setRulesOpen(true);
          }}
          onOpenCards={() => setScreen('cards')}
          onOpenSettings={() => setSettingsOpen(true)}
        />
      )}

      <MixBuilderDialog
        open={mixOpen}
        onClose={() => setMixOpen(false)}
        allCards={allCards}
        playedIds={state.playedIds}
        onStartMix={(mix) => handleStartSession({ type: 'mix', mix })}
      />

      <RulesDialog
        open={rulesOpen}
        onClose={() => setRulesOpen(false)}
        initialDeck={rulesDeck}
      />

      <SettingsDialog
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        playerNames={state.playerNames}
        defaultOrder={state.defaultOrder}
        theme={state.theme}
        playedCount={state.playedIds.length}
        totalCount={allCards.length}
        onSaveNames={updatePlayerNames}
        onChangeOrder={setDefaultOrder}
        onChangeTheme={setTheme}
        onResetProgress={resetPlayedProgress}
      />

      <CardEditorDialog
        open={editorState.open}
        card={editorState.card}
        onClose={() => setEditorState({ open: false, card: null })}
        onSaveEdit={editCard}
        onResetOriginal={resetCardOverride}
        onCreateCustom={addCustomCard}
        onDeleteCustom={deleteCustomCard}
      />
    </>
  );
}
