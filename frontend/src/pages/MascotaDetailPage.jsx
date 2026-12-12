import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { mascotasApi } from '../services/api';
import { useAuth } from '../context/AuthContext';

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800';

export default function MascotaDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin } = useAuth();

  const [mascota, setMascota] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const cargar = async () => {
      try {
        const res = await mascotasApi.getById(id);
        setMascota(res.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    cargar();
  }, [id]);

  const handleDelete = async () => {
    const confirmado = window.confirm(
      `¿Seguro que deseas eliminar la ficha de "${mascota.nombre}"? Esta acción no se puede deshacer.`
    );
    if (!confirmado) return;

    setDeleting(true);
    try {
      await mascotasApi.remove(id);
      navigate('/mascotas');
    } catch (err) {
      setError(err.message);
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <section className="container">
        <p style={{ color: 'var(--muted)' }}>Cargando ficha...</p>
      </section>
    );
  }

  if (error || !mascota) {
    return (
      <section className="container">
        <div className="alert-error">{error || 'Mascota no encontrada'}</div>
        <Link to="/mascotas" className="btn btn-outline">
          Volver al catálogo
        </Link>
      </section>
    );
  }

  return (
    <section className="container">
      <div style={{ marginBottom: '1rem' }}>
        <Link to="/mascotas" className="btn btn-outline">
          ← Volver al catálogo
        </Link>
      </div>

      <article className="card" style={{ maxWidth: '860px', margin: '0 auto' }}>
        <img
          src={mascota.fotoUrl || FALLBACK_IMG}
          alt={mascota.nombre}
          style={{ width: '100%', maxHeight: '380px', objectFit: 'cover' }}
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMG;
          }}
        />

        <div className="card-body" style={{ gap: '0.85rem', padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h1>{mascota.nombre}</h1>
            <span className={`badge badge-${mascota.estatus}`}>
              {mascota.estatus.replace('_', ' ')}
            </span>
          </div>

          <p style={{ color: 'var(--muted)' }}>
            {mascota.especie} · {mascota.raza} · {mascota.sexo} · Tamaño {mascota.tamano} · {mascota.edadTexto}
          </p>

          <p>{mascota.descripcion}</p>

          <div className="form-row" style={{ background: '#f8fafc', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border)' }}>
            <div>
              <strong>Ubicación</strong>
              <p style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>
                Col. {mascota.colonia}, {mascota.municipio}
              </p>
            </div>
            <div>
              <strong>Salud</strong>
              <p style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>
                Vacunado: {mascota.vacunado ? 'Sí' : 'No'} | Esterilizado: {mascota.esterilizado ? 'Sí' : 'No'}
              </p>
            </div>
            <div>
              <strong>Contacto / Refugio</strong>
              <p style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>
                {mascota.contactoNombre} — Tel: {mascota.contactoTelefono}
              </p>
            </div>
          </div>

          {isAuthenticated && (
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
              <Link to={`/mascotas/${mascota._id}/editar`} className="btn btn-primary">
                Editar ficha
              </Link>

              {isAdmin && (
                <button
                  onClick={handleDelete}
                  className="btn btn-danger"
                  disabled={deleting}
                >
                  {deleting ? 'Eliminando...' : 'Eliminar (Admin)'}
                </button>
              )}
            </div>
          )}
        </div>
      </article>
    </section>
  );
}
