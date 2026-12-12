import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="container" style={{ textAlign: 'center', padding: '4rem 1rem' }}>
      <h1 style={{ fontSize: '3rem', color: 'var(--primary)' }}>404</h1>
      <p style={{ color: 'var(--muted)', marginBottom: '1.5rem' }}>
        La página que buscas no existe.
      </p>
      <Link to="/" className="btn btn-primary">
        Volver al inicio
      </Link>
    </section>
  );
}
