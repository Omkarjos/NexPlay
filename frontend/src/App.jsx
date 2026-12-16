
import './App.css';

const games = [
  { title: 'Cyberpunk 2077', genre: 'Action RPG', rating: '9.2', color: 'cyber' },
  { title: 'Elden Ring', genre: 'Open World RPG', rating: '9.8', color: 'elden' },
  { title: 'Forza Horizon 5', genre: 'Racing', rating: '9.1', color: 'forza' },
  { title: 'God of War', genre: 'Action Adventure', rating: '9.5', color: 'god' },
];

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <a className="logo" href="/">NEX<span>PLAY</span></a>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#explore">Explore</a>
          <a href="#categories">Categories</a>
          <a href="#about">About</a>
        </div>
        <button className="login-btn">Sign In</button>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow">YOUR NEXT ADVENTURE STARTS HERE</span>
            <h1>Discover Your<br />
              <span>Next Play.</span>
            </h1>
            <p>
              Explore incredible games, discover hidden gems
              and find your next favourite gaming experience.
            </p>
            <a href="#explore" className="primary-btn">
              Explore Games ↗
            </a>
          </div>
          <div className="hero-art">
            <div className="orb">N</div>
            <span className="art-label">GAMING UNIVERSE</span>
          </div>
        </section>

        <section className="section" id="explore">
          <div className="section-heading">
            <div>
              <span className="eyebrow">HANDPICKED FOR YOU</span>
              <h2>Featured Games</h2>
            </div>
            <a href="#categories">View all games →</a>
          </div>

          <div className="game-grid">
            {games.map((game) => (
              <article className="game-card" key={game.title}>
                <div className={`game-art ${game.color}`}>
                  <span className="game-rating">★ {game.rating}</span>
                  <span className="game-title-art">{game.title}</span>
                </div>
                <div className="game-info">
                  <div>
                    <h3>{game.title}</h3>
                    <p>{game.genre}</p>
                  </div>
                  <button aria-label={`View ${game.title}`}>↗</button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="categories" id="categories">
          <span className="eyebrow">FIND YOUR GENRE</span>
          <h2>Explore Your Universe</h2>
          <div className="category-list">
            {['Action', 'Adventure', 'Racing', 'RPG', 'Strategy', 'Sports'].map(
              (category) => (
                <button key={category}>{category} ↗</button>
              )
            )}
          </div>
        </section>
      </main>

      <footer id="about">
        <a className="logo" href="/">NEX<span>PLAY</span></a>
        <p>Discover. Explore. Play.</p>
        <small>© 2026 NexPlay. A gaming universe for everyone.</small>
      </footer>
    </div>
  );
}

export default App;
