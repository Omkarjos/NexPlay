import { Link } from 'react-router-dom';

function Hero() {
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

export { Hero };
