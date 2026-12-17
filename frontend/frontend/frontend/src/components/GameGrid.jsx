import React from 'react';
import { Link } from 'react-router-dom';
import { GameCard } from './GameCard';

export const GameGrid = ({ games, onGameClick }) => {
  if (!games || games.length === 0) {
    return null;
  }

  return (
    <div className="game-grid">
      {games.map((game) => (
        <GameCard
          key={game.id}
          game={game}
          onGameClick={() => onGameClick ? onGameClick(game) : null}
        />
      ))}
    </div>
  );
};