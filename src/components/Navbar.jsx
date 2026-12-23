import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo.png';
import { PLAY_STORE_URL } from '../content';

function Navbar({ text, lang, toggleLang }) {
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

  const toggleTheme = () => {
    const nextLight = !document.body.classList.contains('light-mode');
    document.body.classList.toggle('light-mode', nextLight);
    document.body.classList.toggle('dark-mode', !nextLight);
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo-link" onClick={closeMenu}>
        <img src={logo} alt="NRStrength Logo" className="nav-logo-img" />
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
        <button onClick={toggleTheme} className="lang-btn" title="Toggle Light/Dark Mode" type="button">
          ◐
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
