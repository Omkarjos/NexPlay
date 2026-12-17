import { Link } from 'react-router-dom';

function GameCard({ game, onClick }) {
  return (
    <article className="game-card">
      <div className={`game-art ${game.color}`}>
        <span className="game-rating">★ {game.rating}</span>
        <span className="game-title-art">{game.title}</span>
      </div>
      <div className="game-info">
        <div>
          <h3>{game.title}</h3>
          <p>{game.genre}</p>
        </div>
        <Link to={`/games/${game.title}`} onClick={onClick}>
          <button aria-label={`View ${game.title}`}>↗</button>
        </Link>
      </div>
    </article>
  );
}

export { GameCard };
