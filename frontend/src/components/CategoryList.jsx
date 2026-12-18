
import { categories } from '../data/games';

function CategoryList({ onCategorySelect }) {
  const icons = {
    Action: '⚔️',
    Adventure: '🗺️',
    RPG: '🧙',
    Racing: '🏎️',
    Sports: '⚽',
    Shooter: '🎯',
    Horror: '👻',
    Strategy: '♟️',
  };

  return (
    <div className="category-grid">
      {categories.map((category) => (
        <button
          className="category-card"
          type="button"
          key={category}
          onClick={() => onCategorySelect?.(category)}
        >
          <span>{icons[category] || '🎮'}</span>
          <strong>{category}</strong>
          <span className="category-arrow">↗</span>
        </button>
      ))}
    </div>
  );
}

export { CategoryList };
