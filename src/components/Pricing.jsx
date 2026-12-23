import { PLAY_STORE_URL } from '../content';

function Pricing({ text }) {
  if (!text) return null;

  return (
    <section id="pricing" className="pricing-section">
      <div className="section-heading" data-aos="fade-up">
        <h2>{text.title}</h2>
        <p>{text.subtitle}</p>
      </div>

      <div className="pricing-grid">
        <article className="pricing-card" data-aos="fade-up">
          <p className="pricing-kicker">{text.free.name}</p>
          <h3>{text.free.price}</h3>
          <ul>
            {text.free.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="cta-btn big ghost">
            {text.free.cta}
          </a>
        </article>

        <article className="pricing-card featured" data-aos="fade-up" data-aos-delay="80">
          <p className="pricing-kicker">{text.pro.name}</p>
          <h3>{text.pro.price}</h3>
          <ul>
            {text.pro.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="cta-btn big">
            {text.pro.cta}
          </a>
        </article>
      </div>

      <p className="pricing-note">{text.note}</p>
    </section>
  );
}

export default Pricing;
