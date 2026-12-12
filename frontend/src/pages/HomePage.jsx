import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function HomePage() {
  const { isAuthenticated } = useAuth();

  return (
    <section className="container">
      <div className="hero">
        <h1>Adopciones Responsables en la Comarca Lagunera</h1>
        <p>
          Conecta con refugios y rescatistas de Torreón, Gómez Palacio, Lerdo,
          Matamoros y Francisco I. Madero. Filtra por especie, municipio y
          estatus para encontrar a tu próximo compañero.
        </p>
        <div className="hero-actions">
          <Link to="/mascotas" className="btn btn-outline">
            Ver catálogo de mascotas
          </Link>
          {isAuthenticated ? (
            <Link to="/mascotas/nueva" className="btn btn-primary">
              Publicar una mascota
            </Link>
          ) : (
            <Link to="/register" className="btn btn-primary">
              Crear cuenta de voluntario
            </Link>
          )}
        </div>
      </div>

      <div className="grid">
        <article className="card">
          <div className="card-body">
            <h3>1. Explora el catálogo</h3>
            <p style={{ color: 'var(--muted)' }}>
              Filtra perros, gatos, conejos y aves por municipio y estatus de
              adopción en tiempo real.
            </p>
          </div>
        </article>

        <article className="card">
          <div className="card-body">
            <h3>2. Contacta al refugio</h3>
            <p style={{ color: 'var(--muted)' }}>
              Consulta la ficha médica (vacunas y esterilización) y comunícate
              directamente con el responsable.
            </p>
          </div>
        </article>

        <article className="card">
          <div className="card-body">
            <h3>3. Publica y actualiza</h3>
            <p style={{ color: 'var(--muted)' }}>
              Los usuarios registrados pueden dar de alta mascotas y actualizar
              su estatus cuando encuentren hogar.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
