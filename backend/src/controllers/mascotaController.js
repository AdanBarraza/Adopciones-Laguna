import Mascota, { ESPECIES, MUNICIPIOS, ESTATUS_MASCOTA } from '../models/Mascota.js';

// GET /api/mascotas?especie=perro&municipio=Torreón&estatus=disponible&q=nazas
export const getMascotas = async (req, res, next) => {
  try {
    const { especie, municipio, estatus, q } = req.query;
    const filtro = {};

    if (especie) filtro.especie = especie.toLowerCase().trim();
    if (municipio) filtro.municipio = municipio.trim();
    if (estatus) filtro.estatus = estatus.toLowerCase().trim();
    if (q) {
      filtro.$or = [
        { nombre: { $regex: q.trim(), $options: 'i' } },
        { colonia: { $regex: q.trim(), $options: 'i' } },
        { raza: { $regex: q.trim(), $options: 'i' } },
      ];
    }

    const mascotas = await Mascota.find(filtro)
      .populate('creadoPor', 'nombre email')
      .sort({ createdAt: -1 });

    res.json({
      ok: true,
      total: mascotas.length,
      catalogos: { especies: ESPECIES, municipios: MUNICIPIOS, estatus: ESTATUS_MASCOTA },
      data: mascotas,
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/mascotas/:id
export const getMascotaById = async (req, res, next) => {
  try {
    const mascota = await Mascota.findById(req.params.id).populate('creadoPor', 'nombre email');

    if (!mascota) {
      return res.status(404).json({
        ok: false,
        mensaje: 'Mascota no encontrada',
      });
    }

    res.json({
      ok: true,
      data: mascota,
    });
  } catch (error) {
    next(error);
  }
};

// POST /api/mascotas (requiere token)
export const createMascota = async (req, res, next) => {
  try {
    const nuevaMascota = await Mascota.create({
      ...req.body,
      creadoPor: req.user.id,
    });

    res.status(201).json({
      ok: true,
      mensaje: 'Mascota registrada en el catálogo de adopción',
      data: nuevaMascota,
    });
  } catch (error) {
    next(error);
  }
};

// PUT /api/mascotas/:id (requiere token)
export const updateMascota = async (req, res, next) => {
  try {
    const mascotaActualizada = await Mascota.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!mascotaActualizada) {
      return res.status(404).json({
        ok: false,
        mensaje: 'Mascota no encontrada para actualizar',
      });
    }

    res.json({
      ok: true,
      mensaje: 'Ficha de mascota actualizada',
      data: mascotaActualizada,
    });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/mascotas/:id (solo admin)
export const deleteMascota = async (req, res, next) => {
  try {
    const mascotaEliminada = await Mascota.findByIdAndDelete(req.params.id);

    if (!mascotaEliminada) {
      return res.status(404).json({
        ok: false,
        mensaje: 'Mascota no encontrada para eliminar',
      });
    }

    res.json({
      ok: true,
      mensaje: `Registro de "${mascotaEliminada.nombre}" eliminado correctamente`,
    });
  } catch (error) {
    next(error);
  }
};
