
import { GameCard } from './GameCard';

function GameGrid({ games = [] }) {
  if (!games.length) {
    return (
      <div className="empty-games">
        <span className="empty-icon">🎮</span>
        <h3>No games found</h3>
        <p>Try another search or category.</p>
      </div>
    );
  }

  return (
    <div className="game-grid">
      {games.map((game, index) => (
        <GameCard
          game={game}
          key={game._id || game.id || game.slug || game.title || index}
        />
      ))}
    </div>
  );
}

export { GameGrid };
