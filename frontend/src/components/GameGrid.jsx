import { GameCard } from './GameCard';

function GameGrid({ games, onGameClick }) {
  return (
    <div className="game-grid">
      {games.map((game) => (
        <GameCard game={game} onClick={onGameClick} key={game.title} />
      ))}
    </div>
  );
}

export { GameGrid };
