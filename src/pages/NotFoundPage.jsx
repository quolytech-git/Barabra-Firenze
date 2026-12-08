import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import './Pages.css';

export default function NotFoundPage() {
  const { t } = useStore();
  return (
    <main className="not-found">
      <h1>404</h1>
      <p style={{ color: 'var(--text-muted)' }}>{t.notFound.desc}</p>
      <Link to="/" className="btn-solid-black" style={{ maxWidth: 220 }}>
        {t.notFound.back}
      </Link>
    </main>
  );
}
