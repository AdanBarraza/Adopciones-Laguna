import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          Adopciones Laguna
        </Link>

        <nav className="nav-links">
          <Link to="/">Inicio</Link>
          <Link to="/mascotas">Catálogo</Link>

          {isAuthenticated ? (
            <>
              <Link to="/mascotas/nueva" className="btn btn-primary">
                + Publicar mascota
              </Link>
              <span className="user-pill">
                {user.nombre} ({user.rol})
              </span>
              <button onClick={handleLogout} className="btn btn-outline">
                Salir
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline">
                Iniciar sesión
              </Link>
              <Link to="/register" className="btn btn-primary">
                Registrarse
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
