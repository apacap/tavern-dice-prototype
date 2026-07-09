type GameLogProps = {
  message: string;
};

export function GameLog({ message }: GameLogProps) {
  return (
    <section className="gameLog">
      <h2>Game Log</h2>
      <p>{message}</p>
    </section>
  );
}