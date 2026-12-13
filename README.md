# Proyecto #6: Adopciones Responsables (Adopciones Laguna)

Aplicación web full-stack (MERN) para conectar refugios y rescatistas de la Comarca Lagunera (Torreón, Gómez Palacio, Lerdo, Matamoros y Francisco I. Madero) con personas interesadas en adoptar mascotas de manera responsable.

## Integrante
* **Adan David Barraza Robledo**

## Acceso en Producción (OCI)
* **URL Pública:** `http://129.80.133.55`

## Stack Tecnológico
* **Frontend:** React + Vite
* **Backend:** Node.js 22 + Express + JWT + CORS
* **Base de Datos:** MongoDB 8.0
* **Infraestructura:** Oracle Cloud Infrastructure (OCI) — Rocky Linux 9, Nginx (Reverse Proxy), PM2 (Process Manager)

---

## 1. Ejecución en Local

### Requisitos previos
* Node.js 18+ y npm
* MongoDB corriendo localmente en el puerto `27017`

### Backend
1. Entra a la carpeta del backend e instala dependencias:
   ```bash
   cd backend
   npm install
   ```
2. Crea un archivo `.env` dentro de `backend/` con las siguientes variables:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/adopciones_laguna
   CORS_ORIGIN=http://localhost:5173
   JWT_SECRET=tu_clave_secreta_local
   JWT_EXPIRES_IN=7d
   ```
3. *(Opcional)* Pobla la base de datos con registros y usuarios de prueba:
   ```bash
   node src/seed/seed.js
   ```
4. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

### Frontend
1. En otra terminal, entra a `frontend/` e instala dependencias:
   ```bash
   cd frontend
   npm install
   ```
2. Crea un archivo `.env` dentro de `frontend/` apuntando a tu backend local:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
3. Inicia la aplicación:
   ```bash
   npm run dev
   ```
   La app estará disponible en `http://localhost:5173`.

---

## 2. Despliegue en Oracle Cloud Infrastructure (OCI)

### Infraestructura y Servidor
1. Se creó una instancia en OCI con **Rocky Linux 9** y se configuró un archivo *swap* de 2 GiB para estabilidad en compilación.
2. En la **Security List** de OCI y en `firewalld` del servidor se habilitaron los puertos necesarios (`22` SSH, `80` HTTP).
3. Se instalaron **Node.js 22**, **PM2**, **MongoDB 8.0** (`mongod`) y **Nginx**.

### Despliegue del Backend
1. Se transfirió el proyecto al servidor mediante `rsync` (excluyendo `node_modules` y archivos `.env`).
2. En `~/adopciones-laguna/backend` se instalaron dependencias (`npm install`) y se creó el archivo `.env` de producción con `PORT=5000`, `MONGODB_URI`, `CORS_ORIGIN=http://129.80.133.55` y un `JWT_SECRET` seguro.
3. Se pobló la base de datos con `node src/seed/seed.js`.
4. Se levantó el proceso con PM2 y se habilitó el inicio automático con `systemd`:
   ```bash
   pm2 start src/server.js --name adopciones-api
   pm2 startup
   pm2 save
   ```

### Despliegue del Frontend y Nginx
1. En `~/adopciones-laguna/frontend` se configuró `.env.production` con `VITE_API_URL=/api`.
2. Se compiló el proyecto (`npm run build`) y se copió el contenido de `dist/` a `/var/www/adopciones-laguna`, aplicando contextos de SELinux con `sudo restorecon -Rv /var/www/adopciones-laguna`.
3. Se configuró Nginx (`/etc/nginx/conf.d/adopciones-laguna.conf`) en el puerto `80` para servir el frontend estático (`try_files $uri$uri/ /index.html;`) y redirigir las peticiones `/api/` mediante *reverse proxy* hacia `http://127.0.0.1:5000`.

---

## 3. Usuarios de Prueba
El sistema cuenta con cuentas de prueba con rol **Administrador** (`admin@laguna.mx`) y **Usuario** (`usuario@laguna.mx`). Por seguridad, las contraseñas se entregan únicamente por canal privado en la plataforma Moodle.

## 4. Endpoints Principales
* `GET /api/health` — Verifica que la API esté activa.
* `POST /api/auth/register` — Registro de nuevos usuarios.
* `POST /api/auth/login` — Inicio de sesión (devuelve token JWT).
* `GET /api/mascotas` — Listado de mascotas (soporta filtros por query string como especie, municipio y estatus).
* `GET /api/mascotas/:id` — Detalle de una mascota.
* `POST /api/mascotas` — Crear mascota *(requiere JWT)*.
* `PUT /api/mascotas/:id` — Actualizar mascota *(requiere JWT)*.
* `DELETE /api/mascotas/:id` — Eliminar mascota *(requiere JWT con rol `admin`)*.

## 5. Roles y Responsabilidades
* **Adan David Barraza Robledo (Desarrollo individual):** Arquitectura completa — Backend (Node.js/Express/MongoDB/JWT), Frontend (React/Vite), integración, documentación y despliegue en Oracle Cloud (OCI, Nginx, PM2).
