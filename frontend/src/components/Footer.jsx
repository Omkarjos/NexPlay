import { Link } from 'react-router-dom';

function Footer() {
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

export { Footer };
