// src/pages/FuturePage.jsx -> ACEASTA ESTE PAGINA CU VOTURI ȘI KANBAN
import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import '../App.css';
import PhoneMockup from '../components/PhoneMockup';

function FuturePage({ text }) {
  const t = text.futurePage || { categories: {}, items: [] };

  useEffect(() => {
    window.scrollTo(0, 0);
    AOS.init({ once: true });
  }, []);

  const getItems = (catKey) => t.items ? t.items.filter(item => item.category === catKey) : [];

  return (
    <div className="page-container">
      <div className="split-layout-container" style={{
        display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'flex-start',
        gap: '4rem', width: '100%', maxWidth: '1400px', padding: '0 20px'
      }}>
        {/* COLOANA STÂNGA: KANBAN BOARD */}
        <div style={{flex: '1 1 300px', maxWidth: '900px', width: '100%'}}>
          <header style={{marginBottom: '3rem', textAlign: 'left'}}>
            <h1 className="glitch-text" data-aos="fade-down" style={{marginTop: 0}}>{t.title}</h1>
            <p className="subtitle" data-aos="fade-up">{t.subtitle}</p>
          </header>

          <div className="kanban-board">
            {/* Planned */}
            <div className="kanban-column" data-aos="fade-up" data-aos-delay="0">
              <h3 className="col-title plan">{t.categories?.planned || "Planned"}</h3>
              <div className="col-content">
                {getItems('planned').map(item => (
                  <FeatureCard key={item.id} item={item} />
                ))}
              </div>
            </div>
            {/* In Progress */}
            <div className="kanban-column" data-aos="fade-up" data-aos-delay="200">
              <h3 className="col-title progress">{t.categories?.in_progress || "In Progress"}</h3>
              <div className="col-content">
                {getItems('in_progress').map(item => (
                  <FeatureCard key={item.id} item={item} />
                ))}
              </div>
            </div>
            {/* Done */}
            <div className="kanban-column" data-aos="fade-up" data-aos-delay="400">
              <h3 className="col-title done">{t.categories?.done || "Done"}</h3>
              <div className="col-content">
                {getItems('done').map(item => (
                  <FeatureCard key={item.id} item={item} isDone />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* COLOANA DREAPTA: TELEFONUL */}
        <div className="sticky-phone-container" style={{
          flex: '0 0 auto', position: 'sticky', top: '120px', marginBottom: '2rem'
        }}>
           <PhoneMockup />
        </div>
      </div>
    </div>
  );
}

const FeatureCard = ({ item, isDone }) => (
  <div className={`feature-card kanban-card ${isDone ? 'card-done' : ''}`}>
    <h4>{item.title}</h4>
    <p>{item.desc}</p>
  </div>
);

export default FuturePage;