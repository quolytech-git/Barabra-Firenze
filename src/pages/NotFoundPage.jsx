import { Link } from 'react-router-dom';
import './Pages.css';

export default function NotFoundPage() {
  return (
    <main className="not-found">
      <h1>404</h1>
      <p style={{ color: 'var(--text-muted)' }}>
        The page you are looking for could not be found.
      </p>
      <Link to="/" className="btn-solid-black" style={{ maxWidth: 220 }}>
        BACK TO HOME
      </Link>
    </main>
  );
}
