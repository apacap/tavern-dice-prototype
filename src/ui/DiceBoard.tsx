import type { Die, DieVisual } from "../core/types";
import { DieFace } from "./DieFace";

type DiceBoardProps = {
  dice: Die[];
  visuals: DieVisual[];
  onToggleDie: (dieId: number) => void;
};

function getVisualForDie(dieId: number, visuals: DieVisual[]) {
  return visuals.find((visual) => visual.dieId === dieId);
}

export function DiceBoard({ dice, visuals, onToggleDie }: DiceBoardProps) {
  const unlockedDice = dice.filter((die) => !die.locked);

  return (
    <section className="diceBoardSection">
      

      <div className="diceBoard">
        <div className="boardLabel"></div>

        {unlockedDice.length === 0 && (
          <div className="emptyBoardMessage">Press Roll to throw the dice.</div>
        )}

        {unlockedDice.map((die) => {
          const visual = getVisualForDie(die.id, visuals);

          if (!visual) {
            return null;
          }

          return (
            <button
              key={die.id}
              type="button"
              className={die.selected ? "boardDie boardDieSelected" : "boardDie"}
              style={{
                left: `${visual.x}px`,
                top: `${visual.y}px`,
                transform: `rotate(${visual.rotation}deg)`,
              }}
              onClick={() => onToggleDie(die.id)}
            >
              <DieFace value={die.value} />
            </button>
          );
        })}
      </div>
    </section>
  );
}