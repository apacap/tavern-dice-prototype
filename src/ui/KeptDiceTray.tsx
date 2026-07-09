import type { Die } from "../core/types";
import { DieFace } from "./DieFace";

type KeptDiceTrayProps = {
  dice: Die[];
};

export function KeptDiceTray({ dice }: KeptDiceTrayProps) {
  const keptDice = dice.filter((die) => die.locked);

  return (
    <section className="keptDiceTray">
      <div className="keptDiceHeader">
        <h2>Kept Dice</h2>
        <span>{keptDice.length}/6 kept</span>
      </div>

      <div className="keptDiceList">
        {keptDice.length === 0 ? (
          <p className="emptyKeptDice">No dice kept yet.</p>
        ) : (
          keptDice.map((die) => (
            <div key={die.id} className="keptDie">
            <DieFace value={die.value} />
            </div>
          ))
        )}
      </div>
    </section>
  );
}