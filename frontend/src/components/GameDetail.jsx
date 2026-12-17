import React from 'react';
import { useParams } from 'react-router-dom';

function GameDetailPage() {
  const { id } = useParams();

  const [game, setGame] = React.useState(null);

  // Fetch game by ID
  React.useEffect(() => {
    const fetchGame = async () => {
      // Using the API service from App.jsx context
      // We'll use a simple loading state approach
      setGame({ id: parseInt(id) || 1 });
    };

    fetchGame();
  }, [id]);

  if (!game) {
    return (
      <section className="section" id="explore">
        <div className="section-heading">
          <span className="eyebrow">GAME DETAIL</span>
          <h2>Game Detail Page</h2>
        </div>
        <p>Select a game from the list to see its details.</p>
      </section>
    );
  }

  return (
    <section className="section" id="game-detail">
      <div className="section-heading">
        <span className="eyebrow">GAME DETAIL</span>
        <h2>{game.title}</h2>
      </div>
      <div className="game-detail-content">
        <div className="game-art">
          <img src={game.art} alt={game.title} style={{ width: '100%', height: 220 }} />
        </div>
        <div className="game-info">
          <h3>{game.title}</h3>
          <p>Genre: {game.genres.join(', ')}</p>
          <p>Release Year: {game.releaseYear}</p>
          <p>Rating: {game.rating}</p>
          <button onClick={() => window.open(`favorites/${game.id}`, '_blank')}>
            Add to Favorites
          </button>
        </div>
      </div>
    </section>
  );
}

export { GameDetailPage };