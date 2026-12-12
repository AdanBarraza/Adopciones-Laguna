export const notFound = (req, res, next) => {
  res.status(404).json({
    ok: false,
    mensaje: `Ruta no encontrada: ${req.method} ${req.originalUrl}`,
  });
};

export const errorHandler = (err, req, res, next) => {
  console.error('[ERROR]:', err);

  if (err.name === 'CastError') {
    return res.status(400).json({
      ok: false,
      mensaje: 'ID de registro con formato inválido',
    });
  }

  if (err.name === 'ValidationError') {
    const detalles = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      ok: false,
      mensaje: 'Error de validación en los datos enviados',
      errores: detalles,
    });
  }

  if (err.code === 11000) {
    return res.status(409).json({
      ok: false,
      mensaje: 'Ya existe un registro con ese dato único (correo duplicado)',
    });
  }

  res.status(err.statusCode || 500).json({
    ok: false,
    mensaje: err.message || 'Error interno del servidor',
  });
};
