import React from 'react';
import { Link } from 'react-router-dom';

function GameDetail({ game }) {
  if (!game) {
    return (
      <section className="section" id="game-detail">
        <div className="section-heading">
          <span className="eyebrow">GAME DETAIL</span>
          <h2>Loading Game Details...</h2>
        </div>
        <p>Loading game details...</p>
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
          <img src={game.art} alt="{game.title} Artwork" style={{ width: '100%', height: '220px', objectFit: 'cover' }} />
        </div>
        <div className="game-info">
          <h3>{game.title}</h3>
          <p>Genre: {game.genres.join(', ')}</p>
          <p>Release Year: {game.releaseYear}</p>
          <p>Rating: {game.rating}</p>
          <button onClick={() => window.open(`/favorites/${game.id}`, '_blank')}>Add to Favorites</button>
        </div>
      </div>
    </section>
  );
}

export { GameDetail };