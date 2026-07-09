import type { Die } from "../core/types";

type DiceProps = {
  die: Die;
  onToggle: (dieId: number) => void;
};

export function Dice({ die, onToggle }: DiceProps) {
  const className = [
    "dieButton",
    die.selected ? "dieSelected" : "",
    die.locked ? "dieLocked" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type="button"
      className={className}
      onClick={() => onToggle(die.id)}
      disabled={die.locked}
    >
      {die.value}
    </button>
  );
}