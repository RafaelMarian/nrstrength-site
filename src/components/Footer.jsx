import { Link } from 'react-router-dom';
import { PLAY_STORE_URL, PRIVACY_POLICY_URL } from '../content';

function Footer({ text }) {
  const t = text || { rights: "All rights reserved.", slogan: "" };

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">NRStrength</div>
        <p className="footer-brand">Vanra Systems</p>

        <div className="social-links">
          <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">Google Play</a>
          <a href="https://www.youtube.com/watch?v=dlEb7lrQfss" target="_blank" rel="noreferrer">Trailer</a>
          <a href="https://vancarafaelmarian.netlify.app/" target="_blank" rel="noreferrer">Developer</a>
        </div>

        <div className="legal-links">
          <a href={PRIVACY_POLICY_URL} target="_blank" rel="noopener noreferrer">
            {t.privacy || "Privacy Policy"}
          </a>
          <Link to="/privacy">Privacy summary</Link>
          <Link to="/terms">{t.terms || "Terms & Medical"}</Link>
        </div>

        <p>&copy; {new Date().getFullYear()} NRStrength. {t.rights}</p>
        <p className="tiny-text">{t.slogan}</p>
      </div>
    </footer>
  );
}

export default Footer;
