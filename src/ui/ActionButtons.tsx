type ActionButtonsProps = {
  canRoll: boolean;
  canBank: boolean;
  onRoll: () => void;
  onConfirmSelection: () => void;
  onBank: () => void;
  onEndTurn: () => void;
  onNewGame: () => void;
};

export function ActionButtons({
  canRoll,
  canBank,
  onRoll,
  onConfirmSelection,
  onBank,
  onEndTurn,
  onNewGame,
}: ActionButtonsProps) {
  return (
    <div className="actionButtons">
      <button type="button" onClick={onRoll} disabled={!canRoll}>
        Roll
      </button>

      <button type="button" onClick={onConfirmSelection}>
        Confirm Selection
      </button>

      <button type="button" onClick={onBank} disabled={!canBank}>
        Bank
      </button>

      <button type="button" onClick={onEndTurn}>
        End Turn
      </button>

      <button type="button" onClick={onNewGame}>
        New Game
      </button>
    </div>
  );
}