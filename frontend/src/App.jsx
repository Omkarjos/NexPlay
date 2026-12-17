import './App.css';
import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, Navigate, useParams } from 'react-router-dom';

// Components
import { Navbar } from './components/Navbar';
import { GameGrid } from './components/GameGrid';
import { CategoryList } from './components/CategoryList';
import { Footer } from './components/Footer';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';

// API service
import { getGames, getGameById } from './services/api';

function Home() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="eyebrow">YOUR NEXT ADVENTURE STARTS HERE</span>
        <h1>
          Discover Your
          <br />
          <span>Next Play.</span>
        </h1>
        <p>
          Explore incredible games, discover hidden gems
          and find your next favourite gaming experience.
        </p>
        <Link to="/games" className="primary-btn">
          Explore Games ↗
        </Link>
      </div>
      <div className="hero-art">
        <div className="orb">N</div>
        <span className="art-label">GAMING UNIVERSE</span>
      </div>
    </section>
  );
}

function GamesList() {
  const [games, setGames] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await getGames();
        if (!cancelled) {
          setGames(Array.isArray(data) ? data : data.games || data);
          setLoading(false);
        }
      } catch (e) {
        if (!cancelled) {
          setError(e.message || 'Failed to load games');
          setLoading(false);
        }
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const handleRetry = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getGames();
      setGames(Array.isArray(data) ? data : data.games || data);
    } catch (e) {
      setError(e.message || 'Failed to load games');
    } finally {
      setLoading(false);
    }
  };

  const filteredGames = games
    ? games.filter((game) => {
        const matchesSearch =
          game.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          game.genres.some((g) => g.toLowerCase().includes(searchTerm.toLowerCase()));
        const matchesCategory = !selectedCategory || game.genres.includes(selectedCategory);
        return matchesSearch && matchesCategory;
      })
    : [];

  if (loading) {
    return (
      <section className="section" id="explore">
        <div className="section-heading">
          <div>
            <span className="eyebrow">HANDPICKED FOR YOU</span>
            <h2>Featured Games</h2>
          </div>
        </div>
        <LoadingSpinner message="Loading games..." />
      </section>
    );
  }

  if (error || !games?.length) {
    return (
      <section className="section" id="explore">
        <div className="section-heading">
          <div>
            <span className="eyebrow">HANDPICKED FOR YOU</span>
            <h2>Featured Games</h2>
          </div>
        </div>
        <ErrorMessage
          message={error ? `Error: ${error}` : 'No games found.'}
          onRetry={handleRetry}
        />
      </section>
    );
  }

  return (
    <section className="section" id="explore">
      <div className="section-heading">
        <div>
          <span className="eyebrow">HANDPICKED FOR YOU</span>
          <h2>Featured Games</h2>
        </div>
        <div className="search-filter">
          <input
            type="text"
            placeholder="Search games..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="category-select"
          >
            <option value="">All Genres</option>
            <option value="RPG">RPG</option>
            <option value="Action">Action</option>
            <option value="Adventure">Adventure</option>
            <option value="Racing">Racing</option>
            <option value="Simulation">Simulation</option>
          </select>
        </div>
      </div>

      <GameGrid games={filteredGames} onGameClick={() => {}} />
    </section>
  );
}

function GameDetailPage() {
  const { id } = useParams();

  const [game, setGame] = useState(null);

  useEffect(() => {
    const fetchGame = async () => {
      try {
        const data = await getGameById(id);
        setGame(data);
      } catch (error) {
        console.error('Error fetching game details:', error);
      }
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
          <img
            src={game.art}
            alt={game.title}
            style={{ width: '100%', height: 220 }}
          />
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

function CategoryPage() {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [games, setGames] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const data = await getGames();
        if (!cancelled) {
          const categoryGames = selectedCategory
            ? data.filter((g) => g.genres.includes(selectedCategory))
            : data;
          setGames(categoryGames);
          setLoading(false);
        }
      } catch (e) {
        if (!cancelled) {
          setError(e.message || 'Failed to load games');
          setLoading(false);
        }
      }
    })();
    return () => { cancelled = true; };
  }, [selectedCategory]);

  const handleRetry = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getGames();
      const categoryGames = selectedCategory
        ? data.filter((g) => g.genres.includes(selectedCategory))
        : data;
      setGames(categoryGames);
    } catch (e) {
      setError(e.message || 'Failed to load games');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section className="section" id="explore">
        <div className="section-heading">
          <div>
            <span className="eyebrow">FIND YOUR GENRE</span>
            <h2>Loading categories...</h2>
          </div>
        </div>
        <LoadingSpinner message="Loading categories..." />
      </section>
    );
  }

  if (error || !games?.length) {
    return (
      <section className="section" id="explore">
        <div className="section-heading">
          <div>
            <span className="eyebrow">FIND YOUR GENRE</span>
            <h2>Featured Games</h2>
          </div>
        </div>
        <ErrorMessage
          message={error ? `Error: ${error}` : 'No games found.'}
          onRetry={handleRetry}
        />
      </section>
    );
  }

  return (
    <section className="categories" id="categories">
      <span className="eyebrow">FIND YOUR GENRE</span>
      <h2>Explore Your Universe</h2>
      <CategoryList onCategorySelect={setSelectedCategory} />
      <div className="category-list">
        {games?.map((game) => (
          <div key={game.id} className="game-card">
            <div className="game-art">
              <img
                src={game.art}
                alt={game.title}
                style={{ width: '100%', height: 220 }}
              />
            </div>
            <div className="game-info">
              <h3>{game.title}</h3>
              <p>{game.genres.join(', ')}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <footer id="about">
      <Link to="/" className="logo">
        NEX<span>PLAY</span>
      </Link>
      <p>Discover. Explore. Play.</p>
      <small>© 2026 NexPlay. A gaming universe for everyone.</small>
    </footer>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/games" element={<GamesList />} />
            <Route path="/games/:id" element={<GameDetailPage />} />
            <Route path="/categories/:slug" element={<CategoryPage />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;