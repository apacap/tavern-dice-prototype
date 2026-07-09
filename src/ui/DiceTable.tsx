import type { Die } from "../core/types";
import { Dice } from "./Dice";

type DiceTableProps = {
  dice: Die[];
  onToggleDie: (dieId: number) => void;
};

export function DiceTable({ dice, onToggleDie }: DiceTableProps) {
  return (
    <section className="diceSection">
      <h2>Dice Tray</h2>

      <div className="diceTray">
        {dice.map((die) => (
          <Dice key={die.id} die={die} onToggle={onToggleDie} />
        ))}
      </div>
    </section>
  );
}