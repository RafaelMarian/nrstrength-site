import { Link } from 'react-router-dom';
import PhoneMockup from './PhoneMockup';
import { PLAY_STORE_URL } from '../content';

function Hero({ text }) {
  return (
    <header className="hero">
      <div className="hero-content" data-aos="fade-right">
        <p className="hero-eyebrow">{text.eyebrow}</p>
        <h1>{text.title}</h1>
        <p>{text.subtitle}</p>

        <div className="hero-actions">
          <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="cta-btn big">
            {text.cta}
          </a>
          <Link to="/#pricing" className="cta-btn big ghost">
            {text.secondary}
          </Link>
          <a href="https://www.youtube.com/watch?v=dlEb7lrQfss" target="_blank" rel="noreferrer" className="cta-btn big ghost">
            ▶ {text.trailer}
          </a>
        </div>
      </div>

      <PhoneMockup variant="log" />
    </header>
  );
}

export default Hero;
