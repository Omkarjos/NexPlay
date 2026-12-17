import { useState } from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        NEX<span>PLAY</span>
      </Link>
      <div className={`nav-links ${isOpen ? 'open' : ''}`}>
        <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
        <Link to="/games" onClick={() => setIsOpen(false)}>Explore Games</Link>
        <Link to="/categories/action" onClick={() => setIsOpen(false)}>
  Categories
</Link>
        <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
      </div>
      <div className="nav-actions">
        <button className="login-btn">Sign In</button>
        <button className="hamburger-btn" onClick={() => setIsOpen(!isOpen)}>
          ☰
        </button>
      </div>
    </nav>
  );
}

export { Navbar };