import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <div className="page-container">
      <header className="text-center">
        <h1>Page not found</h1>
        <p className="subtitle">That URL is not part of the NRStrength site.</p>
        <Link to="/" className="cta-btn big">Back to home</Link>
      </header>
    </div>
  );
}

export default NotFoundPage;
