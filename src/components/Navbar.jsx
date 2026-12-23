import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logoDark from '../assets/logo-dark.png';
import logoLight from '../assets/logo-light.png';
import { PLAY_STORE_URL } from '../content';

function Navbar({ text, lang, toggleLang, theme, toggleTheme }) {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const tPages = text.pages || {
    training: "Log",
    nutrition: "Tools",
    profile: "RPG",
    future: "Updates"
  };
  const tNav = text.nav || {
    features: "Features",
    pricing: "Free vs Pro",
    download: "Get the App",
    cards: "Gallery"
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <Link to="/" className="logo-link" onClick={closeMenu}>
        <img src={logoDark} alt="NRStrength Logo" className="nav-logo-img logo-dark" />
        <img src={logoLight} alt="" className="nav-logo-img logo-light" />
      </Link>

      <button
        className="menu-btn"
        type="button"
        aria-expanded={menuOpen}
        aria-label="Toggle navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <li><Link to="/#features" onClick={closeMenu}>{tNav.features}</Link></li>
        <li><Link to="/#pricing" onClick={closeMenu}>{tNav.pricing}</Link></li>
        <li>
          <Link to="/training" className={location.pathname.includes('/training') ? 'active-link' : ''} onClick={closeMenu}>
            {tPages.training}
          </Link>
        </li>
        <li>
          <Link to="/profile" className={location.pathname === '/profile' ? 'active-link' : ''} onClick={closeMenu}>
            {tPages.profile}
          </Link>
        </li>
        <li>
          <Link to="/nutrition" className={location.pathname === '/nutrition' ? 'active-link' : ''} onClick={closeMenu}>
            {tPages.nutrition}
          </Link>
        </li>
        <li>
          <Link to="/future" className={location.pathname === '/future' ? 'active-link' : ''} onClick={closeMenu}>
            {tPages.future}
          </Link>
        </li>
      </ul>

      <div className="nav-actions">
        <button
          onClick={toggleTheme}
          className="theme-btn"
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          type="button"
        >
          {theme === 'dark' ? 'Light' : 'Dark'}
        </button>
        <button onClick={toggleLang} className="lang-btn" type="button">
          {lang === 'en' ? 'RO' : 'EN'}
        </button>
        <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="cta-btn small">
          {tNav.download}
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
