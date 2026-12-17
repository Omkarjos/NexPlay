
import { Link } from 'react-router-dom';

function CategoryList() {
  const categories = [
    'Action',
    'Adventure',
    'Racing',
    'RPG',
    'Strategy',
    'Sports',
  ];

  return (
    <section className="categories" id="categories">
      <span className="eyebrow">FIND YOUR GENRE</span>
      <h2>Explore Your Universe</h2>

      <div className="category-list">
        {categories.map((category) => (
          <Link
            key={category}
            to={`/categories/${category.toLowerCase()}`}
          >
            {category} ↗
          </Link>
        ))}
      </div>
    </section>
  );
}

export { CategoryList };
