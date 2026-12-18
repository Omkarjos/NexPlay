
import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  const navClass = ({ isActive }) =>
    isActive ? 'nav-link active' : 'nav-link';

  return (
    <header className="site-header">
      <nav className="navbar">
        <Link to="/" className="logo" onClick={closeMenu}>
          NEX<span>PLAY</span>
        </Link>

        <button
          className="hamburger-btn"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? '✕' : '☰'}
        </button>

        <div className={`nav-links ${isOpen ? 'open' : ''}`}>
          <NavLink to="/" className={navClass} onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/games" className={navClass} onClick={closeMenu}>
            Discover Games
          </NavLink>

          <NavLink
            to="/categories"
            className={navClass}
            onClick={closeMenu}
          >
            Categories
          </NavLink>

          <NavLink to="/about" className={navClass} onClick={closeMenu}>
            About
          </NavLink>
        </div>

        <Link to="/games" className="nav-cta">
          Explore Now <span>↗</span>
        </Link>
      </nav>
    </header>
  );
}

export { Navbar };
