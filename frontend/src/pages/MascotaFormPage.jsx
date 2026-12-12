import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { mascotasApi } from '../services/api';

const INITIAL_STATE = {
  nombre: '',
  especie: 'perro',
  raza: 'Mestizo',
  edadTexto: '',
  sexo: 'macho',
  tamano: 'mediano',
  municipio: 'Torreón',
  colonia: '',
  estatus: 'disponible',
  vacunado: false,
  esterilizado: false,
  descripcion: '',
  contactoNombre: '',
  contactoTelefono: '',
  fotoUrl: '',
};

export default function MascotaFormPage() {
  const { id } = useParams();
  const isEditing = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(INITIAL_STATE);
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isEditing) return;
    const cargar = async () => {
      try {
        const res = await mascotasApi.getById(id);
        const m = res.data;
        setForm({
          nombre: m.nombre || '',
          especie: m.especie || 'perro',
          raza: m.raza || 'Mestizo',
          edadTexto: m.edadTexto || '',
          sexo: m.sexo || 'macho',
          tamano: m.tamano || 'mediano',
          municipio: m.municipio || 'Torreón',
          colonia: m.colonia || '',
          estatus: m.estatus || 'disponible',
          vacunado: Boolean(m.vacunado),
          esterilizado: Boolean(m.esterilizado),
          descripcion: m.descripcion || '',
          contactoNombre: m.contactoNombre || '',
          contactoTelefono: m.contactoTelefono || '',
          fotoUrl: m.fotoUrl || '',
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    cargar();
  }, [id, isEditing]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);

    try {
      if (isEditing) {
        await mascotasApi.update(id, form);
        navigate(`/mascotas/${id}`);
      } else {
        const res = await mascotasApi.create(form);
        navigate(`/mascotas/${res.data._id}`);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <section className="container">
        <p style={{ color: 'var(--muted)' }}>Cargando datos...</p>
      </section>
    );
  }

  return (
    <section className="container">
      <div className="form-card form-card-wide">
        <h2 style={{ marginBottom: '1rem' }}>
          {isEditing ? 'Editar ficha de mascota' : 'Publicar nueva mascota'}
        </h2>

        {error && <div className="alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="nombre">Nombre *</label>
              <input id="nombre" name="nombre" required value={form.nombre} onChange={handleChange} placeholder="Ej. Max" />
            </div>

            <div className="form-group">
              <label htmlFor="especie">Especie *</label>
              <select id="especie" name="especie" value={form.especie} onChange={handleChange}>
                <option value="perro">Perro</option>
                <option value="gato">Gato</option>
                <option value="ave">Ave</option>
                <option value="conejo">Conejo</option>
                <option value="otro">Otro</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="raza">Raza</label>
              <input id="raza" name="raza" value={form.raza} onChange={handleChange} placeholder="Mestizo" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="edadTexto">Edad aproximada *</label>
              <input id="edadTexto" name="edadTexto" required value={form.edadTexto} onChange={handleChange} placeholder='Ej. "8 meses" o "2 años"' />
            </div>

            <div className="form-group">
              <label htmlFor="sexo">Sexo *</label>
              <select id="sexo" name="sexo" value={form.sexo} onChange={handleChange}>
                <option value="macho">Macho</option>
                <option value="hembra">Hembra</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="tamano">Tamaño</label>
              <select id="tamano" name="tamano" value={form.tamano} onChange={handleChange}>
                <option value="chico">Chico</option>
                <option value="mediano">Mediano</option>
                <option value="grande">Grande</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="municipio">Municipio (La Laguna) *</label>
              <select id="municipio" name="municipio" value={form.municipio} onChange={handleChange}>
                <option value="Torreón">Torreón</option>
                <option value="Gómez Palacio">Gómez Palacio</option>
                <option value="Lerdo">Lerdo</option>
                <option value="Matamoros">Matamoros</option>
                <option value="Francisco I. Madero">Francisco I. Madero</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="colonia">Colonia / Sector *</label>
              <input id="colonia" name="colonia" required value={form.colonia} onChange={handleChange} placeholder="Ej. El Fresno" />
            </div>

            <div className="form-group">
              <label htmlFor="estatus">Estatus</label>
              <select id="estatus" name="estatus" value={form.estatus} onChange={handleChange}>
                <option value="disponible">Disponible</option>
                <option value="en_proceso">En proceso</option>
                <option value="adoptada">Adoptada</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="contactoNombre">Refugio o responsable *</label>
              <input id="contactoNombre" name="contactoNombre" required value={form.contactoNombre} onChange={handleChange} placeholder="Ej. Huellitas Torreón A.C." />
            </div>

            <div className="form-group">
              <label htmlFor="contactoTelefono">Teléfono / WhatsApp *</label>
              <input id="contactoTelefono" name="contactoTelefono" required value={form.contactoTelefono} onChange={handleChange} placeholder="Ej. 871-123-4567" />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="fotoUrl">URL de foto (opcional)</label>
            <input id="fotoUrl" name="fotoUrl" type="url" value={form.fotoUrl} onChange={handleChange} placeholder="https://..." />
          </div>

          <div className="form-group">
            <label htmlFor="descripcion">Descripción (mínimo 10 caracteres) *</label>
            <textarea id="descripcion" name="descripcion" rows={3} required minLength={10} value={form.descripcion} onChange={handleChange} placeholder="Carácter, convivencia con niños u otras mascotas, cuidados..." />
          </div>

          <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.25rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
              <input type="checkbox" name="vacunado" checked={form.vacunado} onChange={handleChange} />
              Vacunado
            </label>

            <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
              <input type="checkbox" name="esterilizado" checked={form.esterilizado} onChange={handleChange} />
              Esterilizado
            </label>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Guardando...' : isEditing ? 'Guardar cambios' : 'Publicar mascota'}
            </button>
            <Link to="/mascotas" className="btn btn-outline">
              Cancelar
            </Link>
          </div>
        </form>
      </div>
    </section>
  );
}
