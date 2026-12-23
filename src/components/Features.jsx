function Features({ text, onOpenSuggestionModal }) {
  const items = text.items || [];

  return (
    <section id="features" className="features-section">
      <div className="section-heading" data-aos="fade-up">
        <h2>{text.title}</h2>
        {text.subtitle && <p>{text.subtitle}</p>}
      </div>
      <div className="features-grid">
        {items.map((item, index) => (
          <div className="feature-card" data-aos="fade-up" data-aos-delay={index * 60} key={item.title}>
            <div className="icon">{item.icon}</div>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
      <div className="section-cta">
        <button className="cta-btn big" onClick={onOpenSuggestionModal}>
          {text.suggest_cta || "Have an idea? Suggest a feature"}
        </button>
      </div>
    </section>
  );
}

export default Features;
