import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SuggestionModal from './components/SuggestionModal';
import Hero from './components/Hero';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Faq from './components/Faq';
import Roadmap from './components/Roadmap';
import TrainingPage from './pages/TrainingPage';
import NutritionPage from './pages/NutritionPage';
import ProfilePage from './pages/ProfilePage';
import CoachPage from './pages/CoachPage';
import FuturePage from './pages/FuturePage';
import LegalPage from './pages/LegalPage';
import CollectionPage from './pages/CollectionPage';
import NotFoundPage from './pages/NotFoundPage';
import HashScroll from './components/HashScroll';
import { content } from './content';
import { applyTheme, getStoredTheme } from './theme';
import './App.css';

const Home = ({ text, onOpenSuggestionModal }) => (
  <>
    <Hero text={text.hero} />
    <Features text={text.features} onOpenSuggestionModal={onOpenSuggestionModal} />
    <Pricing text={text.pricing} />
    <Faq text={text.faq} />
    <Roadmap text={text.roadmap} />
  </>
);

function App() {
  const [lang, setLang] = useState(() => sessionStorage.getItem('nrstrength-lang') || 'en');
  const [theme, setTheme] = useState(() => getStoredTheme());
  const [showSuggestionModal, setShowSuggestionModal] = useState(false);
  const toggleTheme = () => {
    setTheme((current) => applyTheme(current === 'dark' ? 'light' : 'dark'));
  };
  const toggleLang = () => {
    const next = lang === 'en' ? 'ro' : 'en';
    sessionStorage.setItem('nrstrength-lang', next);
    setLang(next);
  };
  const text = content[lang];

  useEffect(() => {
    applyTheme(theme);
    AOS.init({ duration: 800, once: true });
  }, [theme]);

  return (
    <Router>
      <div className="app-container">
        <HashScroll />
        <Navbar
          text={text}
          lang={lang}
          toggleLang={toggleLang}
          theme={theme}
          toggleTheme={toggleTheme}
        />

        <Routes>
          <Route path="/" element={<Home text={text} onOpenSuggestionModal={() => setShowSuggestionModal(true)} />} />
          <Route path="/training" element={<TrainingPage text={text} />} />
          <Route path="/training/coach" element={<CoachPage text={text} />} />
          <Route path="/nutrition" element={<NutritionPage text={text} />} />
          <Route path="/profile" element={<ProfilePage text={text} />} />
          <Route path="/future" element={<FuturePage text={text} />} />
          <Route path="/privacy" element={<LegalPage text={text} type="privacy" />} />
          <Route path="/terms" element={<LegalPage text={text} type="terms" />} />
          <Route path="/collection" element={<CollectionPage text={text} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>

        {showSuggestionModal && <SuggestionModal onClose={() => setShowSuggestionModal(false)} />}
        <Footer text={text.footer} />
      </div>
    </Router>
  );
}

export default App;
