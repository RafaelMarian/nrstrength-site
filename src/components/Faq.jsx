function Faq({ text }) {
  if (!text?.list?.length) return null;

  return (
    <section id="faq" className="faq-section">
      <div className="section-heading" data-aos="fade-up">
        <h2>{text.title}</h2>
      </div>
      <div className="faq-list">
        {text.list.map((item) => (
          <details className="faq-item" key={item.q} data-aos="fade-up">
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export default Faq;
