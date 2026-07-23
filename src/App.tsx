import { useEffect, useState } from "react";
import "./App.css";

import type { Die, GameState } from "./core/types";
import { DiscordParticipants } from "./ui/DiscordParticipants";
import {
  bankScore,
  confirmSelection,
  nextTurn,
  rollDice,
  selectDice,
} from "./core/stateMachine";

import { DiceBoard } from "./ui/DiceBoard";
import { ScorePanel } from "./ui/ScorePanel";
import { ActionButtons } from "./ui/ActionButtons";
import { GameLog } from "./ui/GameLog";
import { KeptDiceTray } from "./ui/KeptDiceTray";


function createInitialDice(): Die[] {
  return [
    { id: 1, value: 1, selected: false, locked: false },
    { id: 2, value: 2, selected: false, locked: false },
    { id: 3, value: 3, selected: false, locked: false },
    { id: 4, value: 4, selected: false, locked: false },
    { id: 5, value: 5, selected: false, locked: false },
    { id: 6, value: 6, selected: false, locked: false },
  ];
}

function createInitialState(): GameState {
  return {
    sessionId: "local-demo-session",
    players: [
      { id: "player-1", name: "Player 1", totalScore: 0 },
      { id: "player-2", name: "Player 2", totalScore: 0 },
    ],
    activePlayerId: "player-1",
    dice: createInitialDice(),
    visuals: [],
    turnScore: 0,
    selectedScore: 0,
    targetScore: 5000,
    canRoll: true,
    canBank: false,
    isResolvingNoScoreRoll: false,
    message: "Press Roll to begin.",
  };
}

export default function App() {
  const [state, setState] = useState<GameState>(() => createInitialState());

useEffect(() => {
  if (!state.isResolvingNoScoreRoll) {
    return;
  }

  const timeoutId = window.setTimeout(() => {
    setState((currentState) => {
      if (!currentState.isResolvingNoScoreRoll) {
        return currentState;
      }

      return nextTurn(currentState);
    });
  }, 3500);

  return () => {
    window.clearTimeout(timeoutId);
  };
}, [state.isResolvingNoScoreRoll]);

  const activePlayer = state.players.find(
    (player) => player.id === state.activePlayerId
  );

  const opponent = state.players.find(
    (player) => player.id !== state.activePlayerId
  );

  const canBankNow = state.canBank && state.turnScore > 0;

  function handleRoll() {
    setState((currentState) => rollDice(currentState));
  }

  function handleToggleDie(dieId: number) {
    if (state.canRoll) return;
    setState((currentState) => selectDice(currentState, [dieId]));
  }

  function handleConfirmSelection() {
    setState((currentState) => confirmSelection(currentState));
  }

  function handleBank() {
    setState((currentState) => bankScore(currentState));
  }

  function handleEndTurn() {
    setState((currentState) => nextTurn(currentState));
  }

  function handleNewGame() {
    setState(createInitialState());
  }

  return (
    <main className="appShell">
      <DiscordParticipants />
      <section className="tavernPanel">
        <header className="topBar">
          <div>
            <p className="eyebrow">CEF menu prototype</p>
            <h1>Tavern Dice</h1>
            <p className="subtitle">
              Six dice minigame prototype.
            </p>
          </div>

          <div className="opponentBox">
            <span>Opponent</span>
            <strong>{opponent?.name ?? "None"}</strong>
          </div>
        </header>

        <section className="mainGameArea">
          <div className="centerPanel">
            <div className="turnBanner">
              Active turn: <strong>{activePlayer?.name ?? "Unknown"}</strong>
            </div>

            <DiceBoard
              dice={state.dice}
              visuals={state.visuals}
              onToggleDie={handleToggleDie}
/>
          <KeptDiceTray dice={state.dice} />
          </div>

          <aside className="rightPanel">
            <ScorePanel state={state} />
          </aside>
        </section>

        <section className="bottomActions">
          <ActionButtons
            canRoll={state.canRoll}
            canBank={canBankNow}
            onRoll={handleRoll}
            onConfirmSelection={handleConfirmSelection}
            onBank={handleBank}
            onEndTurn={handleEndTurn}
            onNewGame={handleNewGame}
          />
        </section>

        <section className="lowerLog">
          <GameLog message={state.message} />
        </section>
      </section>
    </main>
  );
}