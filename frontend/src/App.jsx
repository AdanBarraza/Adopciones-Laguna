import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import MascotasListPage from './pages/MascotasListPage';
import MascotaDetailPage from './pages/MascotaDetailPage';
import MascotaFormPage from './pages/MascotaFormPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/mascotas" element={<MascotasListPage />} />
          <Route
            path="/mascotas/nueva"
            element={
              <ProtectedRoute>
                <MascotaFormPage />
              </ProtectedRoute>
            }
          />
          <Route path="/mascotas/:id" element={<MascotaDetailPage />} />
          <Route
            path="/mascotas/:id/editar"
            element={
              <ProtectedRoute>
                <MascotaFormPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  );
}
