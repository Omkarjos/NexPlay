
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div>
          <Link to="/" className="logo">
            NEX<span>PLAY</span>
          </Link>
          <p>Your universe. Your games. Your next adventure.</p>
        </div>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/games">Discover</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/about">About</Link>
        </div>
      </div>

      <div className="footer-bottom">
        © 2026 NexPlay. All rights reserved.
      </div>
    </footer>
  );
}

export { Footer };
