import type { GameState } from "../core/types";

type ScorePanelProps = {
  state: GameState;
};

export function ScorePanel({ state }: ScorePanelProps) {
  return (
    <section className="scorePanel">
      <h2>Score Table</h2>

      <div className="scoreMeta">
        <span>Target</span>
        <strong>{state.targetScore}</strong>
      </div>

      <div className="playerScores">
        {state.players.map((player) => (
          <div
            key={player.id}
            className={
              player.id === state.activePlayerId
                ? "playerRow activePlayerRow"
                : "playerRow"
            }
          >
            <span>{player.name}</span>
            <strong>{player.totalScore}</strong>
          </div>
        ))}
      </div>

      <div className="turnScoreBox">
        <div>
          <span>Turn score</span>
          <strong>{state.turnScore}</strong>
        </div>

        <div>
          <span>Selected</span>
          <strong>{state.selectedScore}</strong>
        </div>
      </div>
    </section>
  );
}