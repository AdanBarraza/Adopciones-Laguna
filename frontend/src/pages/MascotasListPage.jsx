import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { mascotasApi } from '../services/api';

const FALLBACK_IMG = 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800';

export default function MascotasListPage() {
  const [mascotas, setMascotas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [filtros, setFiltros] = useState({
    q: '',
    especie: '',
    municipio: '',
    estatus: '',
  });

  const cargarMascotas = async (params = filtros) => {
    setLoading(true);
    setError('');
    try {
      const res = await mascotasApi.getAll(params);
      setMascotas(res.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarMascotas(filtros);
  }, [filtros.especie, filtros.municipio, filtros.estatus]);

  const handleChange = (e) => {
    setFiltros((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    cargarMascotas(filtros);
  };

  const limpiarFiltros = () => {
    const vacio = { q: '', especie: '', municipio: '', estatus: '' };
    setFiltros(vacio);
    cargarMascotas(vacio);
  };

  return (
    <section className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
        <h1>Catálogo de Mascotas</h1>
        <span style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>
          {mascotas.length} {mascotas.length === 1 ? 'resultado' : 'resultados'}
        </span>
      </div>

      <form className="filters-bar" onSubmit={handleSearchSubmit}>
        <input
          type="text"
          name="q"
          value={filtros.q}
          onChange={handleChange}
          placeholder="Buscar por nombre, raza o colonia..."
        />

        <select name="especie" value={filtros.especie} onChange={handleChange}>
          <option value="">Todas las especies</option>
          <option value="perro">Perro</option>
          <option value="gato">Gato</option>
          <option value="ave">Ave</option>
          <option value="conejo">Conejo</option>
          <option value="otro">Otro</option>
        </select>

        <select name="municipio" value={filtros.municipio} onChange={handleChange}>
          <option value="">Todos los municipios</option>
          <option value="Torreón">Torreón</option>
          <option value="Gómez Palacio">Gómez Palacio</option>
          <option value="Lerdo">Lerdo</option>
          <option value="Matamoros">Matamoros</option>
          <option value="Francisco I. Madero">Francisco I. Madero</option>
        </select>

        <select name="estatus" value={filtros.estatus} onChange={handleChange}>
          <option value="">Todos los estatus</option>
          <option value="disponible">Disponible</option>
          <option value="en_proceso">En proceso</option>
          <option value="adoptada">Adoptada</option>
        </select>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
            Buscar
          </button>
          <button type="button" onClick={limpiarFiltros} className="btn btn-outline">
            Limpiar
          </button>
        </div>
      </form>

      {error && <div className="alert-error">{error}</div>}

      {loading ? (
        <p style={{ textAlign: 'center', padding: '2rem', color: 'var(--muted)' }}>
          Cargando mascotas...
        </p>
      ) : mascotas.length === 0 ? (
        <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
          <p style={{ color: 'var(--muted)' }}>
            No se encontraron mascotas con esos filtros.
          </p>
        </div>
      ) : (
        <div className="grid">
          {mascotas.map((m) => (
            <article key={m._id} className="card">
              <img
                src={m.fotoUrl || FALLBACK_IMG}
                alt={m.nombre}
                className="card-img"
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_IMG;
                }}
              />
              <div className="card-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3>{m.nombre}</h3>
                  <span className={`badge badge-${m.estatus}`}>
                    {m.estatus.replace('_', ' ')}
                  </span>
                </div>

                <p style={{ fontSize: '0.88rem', color: 'var(--muted)' }}>
                  {m.especie} · {m.raza} · {m.edadTexto}
                </p>

                <p style={{ fontSize: '0.88rem' }}>
                  <strong>Ubicación:</strong> {m.colonia}, {m.municipio}
                </p>

                <div style={{ marginTop: 'auto', paddingTop: '0.75rem' }}>
                  <Link
                    to={`/mascotas/${m._id}`}
                    className="btn btn-outline"
                    style={{ width: '100%' }}
                  >
                    Ver ficha completa
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
