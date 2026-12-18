
import { Link } from 'react-router-dom';

function GameCard({ game }) {
  const id = game._id || game.id || game.slug;
  const genre = Array.isArray(game.genres)
    ? game.genres.join(', ')
    : game.genre || 'Gaming';

  const image = game.art || game.image || game.background_image;

  return (
    <article className="game-card">
      <Link
        to={id ? `/games/${encodeURIComponent(id)}` : '/games'}
        className="game-card-link"
      >
        <div className={`game-art ${game.color || ''}`}>
          {image ? (
            <img
              src={image}
              alt={game.title}
              loading="lazy"
              onError={(event) => {
                event.currentTarget.style.display = 'none';
              }}
            />
          ) : (
            <div className="game-art-placeholder">
              <span>{game.title}</span>
            </div>
          )}

          {game.rating != null && (
            <span className="game-rating">
              ★ {game.rating}
            </span>
          )}

          <span className="card-view">View Details ↗</span>
        </div>

        <div className="game-info">
          <div>
            <h3>{game.title}</h3>
            <p>{genre}</p>
          </div>
          <span className="card-arrow">↗</span>
        </div>
      </Link>
    </article>
  );
}

export { GameCard };
