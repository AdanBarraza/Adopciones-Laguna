import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const generarToken = (user) =>
  jwt.sign(
    { id: user._id, nombre: user.nombre, email: user.email, rol: user.rol },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );

export const register = async (req, res, next) => {
  try {
    const { nombre, email, password } = req.body;

    if (!nombre || !email || !password) {
      return res.status(400).json({
        ok: false,
        mensaje: 'Todos los campos (nombre, email, password) son obligatorios',
      });
    }

    const existe = await User.findOne({ email: email.toLowerCase().trim() });
    if (existe) {
      return res.status(409).json({
        ok: false,
        mensaje: 'El correo ya está registrado',
      });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // Registro público siempre asigna rol 'usuario' por seguridad
    const user = await User.create({
      nombre,
      email,
      password: passwordHash,
      rol: 'usuario',
    });

    const token = generarToken(user);

    res.status(201).json({
      ok: true,
      mensaje: 'Usuario registrado correctamente',
      token,
      user: {
        id: user._id,
        nombre: user.nombre,
        email: user.email,
        rol: user.rol,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        ok: false,
        mensaje: 'Ingresa correo y contraseña',
      });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(401).json({
        ok: false,
        mensaje: 'Credenciales inválidas',
      });
    }

    const passwordValido = await bcrypt.compare(password, user.password);
    if (!passwordValido) {
      return res.status(401).json({
        ok: false,
        mensaje: 'Credenciales inválidas',
      });
    }

    const token = generarToken(user);

    res.json({
      ok: true,
      mensaje: 'Inicio de sesión exitoso',
      token,
      user: {
        id: user._id,
        nombre: user.nombre,
        email: user.email,
        rol: user.rol,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const getProfile = async (req, res) => {
  res.json({
    ok: true,
    user: req.user,
  });
};
