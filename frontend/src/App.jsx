import './App.css';
import { useEffect, useState } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
  useParams,
  useNavigate,
} from 'react-router-dom';

import { Navbar } from './components/Navbar';
import { CategoryList } from './components/CategoryList';
import { Footer } from './components/Footer';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';

// Services
import { fetchGames, fetchCategories, fetchTwitchStreams, fetchNews, fetchGameById } from './services/api';

function getGenres(game) {
  if (Array.isArray(game.genres)) {
    return game.genres.map(String);
  }
  if (typeof game.genre === 'string') {
    return game.genre.split(',').map((item) => item.trim());
  }
  return [];
}

function getImage(game) {
  if (!game) return '/images/games/placeholder-game.webp';
  return game.coverImage || game.bannerImage || game.image || game.background_image || '/images/games/placeholder-game.webp';
}

// --- HOME ---
function Home() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [twitchStreams, setTwitchStreams] = useState([]);
  const [news, setNews] = useState([]);

  useEffect(() => {
    let cancelled = false;

    // Fetch games, streams, and news in parallel
    Promise.all([
      fetchGames(),
      fetchTwitchStreams(),
      fetchNews()
    ])
      .then(([gamesData, streamsData, newsData]) => {
        if (!cancelled) {
          setGames(Array.isArray(gamesData) ? gamesData : []);
          setTwitchStreams(Array.isArray(streamsData) ? streamsData : streamsData.streams || []);
          setNews(Array.isArray(newsData) ? newsData : newsData.articles || []);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message || 'Failed to load content');
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <div className="section" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <LoadingSpinner message="Loading NexPlay Gaming Universe..." />
      </div>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="eyebrow">ULTIMATE GAMING UNIVERSE</span>
          <h1>
            Discover, Stream &<br />
            <span>Play The Best.</span>
          </h1>
          <p>
            Explore top-tier AAA blockbusters, watch live esports streams, and stay ahead with real-time gaming news.
          </p>
          <div className="hero-actions">
            <Link to="/games" className="primary-btn">
              Explore All Games ↗
            </Link>
            <Link to="/categories" className="secondary-btn">
              Browse Categories
            </Link>
          </div>
          <div className="hero-stats">
            <div>
              <strong>10+</strong>
              <span>Featured Masterpieces</span>
            </div>
            <div>
              <strong>Live</strong>
              <span>Twitch Broadcasters</span>
            </div>
            <div>
              <strong>24/7</strong>
              <span>Global Gaming News</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-glow" />
          <div className="hero-symbol">N</div>
          <div className="hero-visual-label">NEXT-GEN PLATFORM</div>
        </div>
      </section>

      {/* Live Streams Section (Row / Horizontal scroll) */}
      <section className="live-streams-section">
        <div className="section-title-group">
          <div>
            <span className="eyebrow">BROADCASTING NOW</span>
            <h2>Top Live Gaming Streams</h2>
          </div>
          <span className="text-link">Live on Twitch</span>
        </div>

        <div className="live-streams-grid">
          {twitchStreams.map((stream) => (
            <a
              key={stream.id}
              href={`https://www.twitch.tv/${stream.user_login || stream.user_name}`}
              target="_blank"
              rel="noopener noreferrer"
              className="stream-card-large"
              style={{ textDecoration: 'none' }}
            >
              <div className="stream-preview">
                <img
                  src={stream.thumbnail_url || 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80'}
                  alt={stream.user_name}
                />
                <span className="live-badge">● LIVE</span>
                <span className="viewer-count">
                  👁 {(stream.viewer_count || Math.floor(Math.random() * 30000) + 5000).toLocaleString()} viewers
                </span>
              </div>
              <div className="stream-details">
                <img
                  src={stream.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'}
                  alt={stream.user_name}
                  className="streamer-avatar"
                />
                <div className="stream-meta">
                  <h4 className="stream-title">{stream.title || stream.user_name}</h4>
                  <span className="streamer-name">{stream.user_name}</span>
                  <span className="stream-game">{stream.game_name || 'Gaming'}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Featured Games (Square Cards with Real High-Res Art) */}
      <section className="section">
        <div className="section-title-group">
          <div>
            <span className="eyebrow">CURATED MASTERPIECES</span>
            <h2>Trending & Featured Games</h2>
          </div>
          <Link to="/games" className="text-link">
            View All Games ↗
          </Link>
        </div>

        <div className="game-grid-square">
          {games.slice(0, 8).map((game) => (
            <Link
              key={game.id || game._id}
              to={`/games/${game.id || game._id}`}
              className="game-card-square"
            >
              <img
                src={getImage(game)}
                alt={game.title}
                className="game-img"
              />
              <span className="game-rating-badge">★ {game.rating || 9.0}</span>
              <div className="game-overlay">
                <h3>{game.title}</h3>
                <p>{getGenres(game).join(' • ')}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Gaming News Section (With Images & Read More) */}
      <section className="section" id="news">
        <div className="section-title-group">
          <div>
            <span className="eyebrow">INDUSTRY WIRE</span>
            <h2>Latest Gaming News & Updates</h2>
          </div>
        </div>

        <div className="news-grid">
          {news.map((article, idx) => (
            <div key={article.id || idx} className="news-card">
              {article.image ? (
                <img
                  src={article.image}
                  alt={article.title}
                  className="news-thumbnail"
                />
              ) : (
                <div className="placeholder-thumbnail" />
              )}
              <div className="news-content">
                <h3>{article.title}</h3>
                <p className="news-excerpt">
                  {article.description || article.content || 'Click below to read full breaking news story...'}
                </p>
                <div className="news-meta">
                  <span>{article.source?.name || 'Gaming Wire'}</span>
                  <span>{article.publishedAt ? new Date(article.publishedAt).toLocaleDateString() : 'Today'}</span>
                </div>
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="read-more primary-btn"
                  style={{ display: 'inline-block', textAlign: 'center', marginTop: '10px', padding: '10px 16px' }}
                >
                  Read Full Article ↗
                </a>
              </div>
            </div>
          ))}
          {news.length === 0 && <p>No news articles currently available.</p>}
        </div>
      </section>

      {/* Categories */}
      <CategoryList
        onCategorySelect={(category) => {
          window.location.href = `/categories/${encodeURIComponent(
            category.toLowerCase()
          )}`;
        }}
      />
    </>
  );
}

// --- GAMES PAGE ---
function GamesPage() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('');

  useEffect(() => {
    fetchGames()
      .then((data) => {
        setGames(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filteredGames = games.filter((game) => {
    const title = String(game.title || '').toLowerCase();
    const genres = getGenres(game);
    const query = search.toLowerCase();
    const matchesSearch = title.includes(query) || genres.some((g) => g.toLowerCase().includes(query));
    const matchesGenre = !genre || genres.some((g) => g.toLowerCase().includes(genre.toLowerCase()));
    return matchesSearch && matchesGenre;
  });

  return (
    <section className="section page-section">
      <div className="page-intro">
        <span className="eyebrow">GAME LIBRARY</span>
        <h1>Explore All Games</h1>
        <p>Browse our complete catalog of AAA titles, RPGs, shooters, and racing simulators.</p>
      </div>

      <div className="search-filter">
        <input
          className="search-input"
          type="search"
          placeholder="Search games by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="category-select"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        >
          <option value="">All Genres</option>
          <option value="Action">Action</option>
          <option value="RPG">RPG</option>
          <option value="Adventure">Adventure</option>
          <option value="Racing">Racing</option>
          <option value="Strategy">Strategy</option>
          <option value="Sports">Sports</option>
        </select>
      </div>

      {loading ? (
        <LoadingSpinner message="Loading games..." />
      ) : (
        <div className="game-grid-square">
          {filteredGames.map((game) => (
            <Link
              key={game.id || game._id}
              to={`/games/${game.id || game._id}`}
              className="game-card-square"
            >
              <img src={getImage(game)} alt={game.title} className="game-img" />
              <span className="game-rating-badge">★ {game.rating || 9.0}</span>
              <div className="game-overlay">
                <h3>{game.title}</h3>
                <p>{getGenres(game).join(' • ')}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

// --- GAME DETAIL PAGE ---
function GameDetailPage() {
  const { id } = useParams();
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGameById(id)
      .then((data) => {
        setGame(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="section"><LoadingSpinner message="Loading game..." /></div>;
  if (!game) return <div className="section"><h2>Game not found</h2><Link to="/games" className="primary-btn">Back to Games</Link></div>;

  return (
    <section className="section page-section">
      <Link to="/games" className="text-link">← Back to Games</Link>
      <div className="detail-layout">
        <div className="detail-image">
          <img src={getImage(game)} alt={game.title} />
        </div>
        <div className="detail-info">
          <span className="eyebrow">{game.developer || 'Developer'}</span>
          <h1>{game.title}</h1>
          <div className="detail-rating">★ {game.rating || 9.5} / 10</div>
          <p><strong>Genre:</strong> {getGenres(game).join(', ')}</p>
          <p><strong>Release Year:</strong> {game.releaseYear || '2024'}</p>
          <p className="detail-description">{game.description}</p>
          {game.screenshots && game.screenshots.length > 0 && (
            <div style={{ marginTop: '20px' }}>
              <h4>Screenshots</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '10px' }}>
                {game.screenshots.map((s, idx) => (
                  <img key={idx} src={s} alt="screenshot" style={{ width: '100%', height: '100px', objectFit: 'cover', borderRadius: '8px' }} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

// --- CATEGORIES PAGE ---
function CategoriesPage() {
  const navigate = useNavigate();
  const { slug } = useParams();
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGames().then((data) => {
      setGames(Array.isArray(data) ? data : []);
      setLoading(false);
    });
  }, []);

  const filteredGames = games.filter((game) => {
    if (!slug) return true;
    return getGenres(game).some((g) => g.toLowerCase().includes(decodeURIComponent(slug).toLowerCase()));
  });

  return (
    <section className="section page-section">
      <div className="page-intro">
        <span className="eyebrow">CATEGORIES</span>
        <h1>Explore Genres</h1>
      </div>
      <CategoryList onCategorySelect={(c) => navigate(`/categories/${encodeURIComponent(c.toLowerCase())}`)} />
      {slug && <h2>{decodeURIComponent(slug)} Games</h2>}
      {loading ? <LoadingSpinner /> : (
        <div className="game-grid-square" style={{ marginTop: '30px' }}>
          {filteredGames.map((game) => (
            <Link key={game.id || game._id} to={`/games/${game.id || game._id}`} className="game-card-square">
              <img src={getImage(game)} alt={game.title} className="game-img" />
              <span className="game-rating-badge">★ {game.rating}</span>
              <div className="game-overlay">
                <h3>{game.title}</h3>
                <p>{getGenres(game).join(' • ')}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}

// --- ABOUT PAGE ---
function AboutPage() {
  return (
    <section className="section page-section about-page">
      <span className="eyebrow">NEXPLAY UNIVERSE</span>
      <h1>About Us</h1>
      <p className="about-lead">Your ultimate platform for game discovery, esports streams, and gaming news.</p>
    </section>
  );
}

// --- APP ---
function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/games" element={<GamesPage />} />
            <Route path="/games/:id" element={<GameDetailPage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/categories/:slug" element={<CategoriesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
