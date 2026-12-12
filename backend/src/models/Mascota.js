import mongoose from 'mongoose';

export const ESPECIES = ['perro', 'gato', 'ave', 'conejo', 'otro'];
export const MUNICIPIOS = ['Torreón', 'Gómez Palacio', 'Lerdo', 'Matamoros', 'Francisco I. Madero'];
export const ESTATUS_MASCOTA = ['disponible', 'en_proceso', 'adoptada'];
export const SEXOS = ['macho', 'hembra'];
export const TAMANOS = ['chico', 'mediano', 'grande'];

const mascotaSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, 'El nombre de la mascota es obligatorio'],
      trim: true,
    },
    especie: {
      type: String,
      required: [true, 'La especie es obligatoria'],
      enum: {
        values: ESPECIES,
        message: 'Especie no válida. Opciones: perro, gato, ave, conejo, otro',
      },
      lowercase: true,
    },
    raza: {
      type: String,
      trim: true,
      default: 'Mestizo',
    },
    edadTexto: {
      type: String,
      required: [true, 'La edad aproximada es obligatoria (ej. "8 meses", "2 años")'],
      trim: true,
    },
    sexo: {
      type: String,
      required: [true, 'El sexo es obligatorio'],
      enum: {
        values: SEXOS,
        message: 'Sexo debe ser macho o hembra',
      },
      lowercase: true,
    },
    tamano: {
      type: String,
      enum: TAMANOS,
      default: 'mediano',
      lowercase: true,
    },
    municipio: {
      type: String,
      required: [true, 'El municipio es obligatorio'],
      enum: {
        values: MUNICIPIOS,
        message: 'Municipio no válido en la Comarca Lagunera',
      },
    },
    colonia: {
      type: String,
      required: [true, 'La colonia o sector es obligatoria'],
      trim: true,
    },
    estatus: {
      type: String,
      enum: {
        values: ESTATUS_MASCOTA,
        message: 'Estatus inválido (disponible, en_proceso, adoptada)',
      },
      default: 'disponible',
      lowercase: true,
    },
    vacunado: {
      type: Boolean,
      default: false,
    },
    esterilizado: {
      type: Boolean,
      default: false,
    },
    descripcion: {
      type: String,
      required: [true, 'La descripción es obligatoria'],
      trim: true,
      minlength: [10, 'Describe un poco más a la mascota (mínimo 10 caracteres)'],
    },
    contactoNombre: {
      type: String,
      required: [true, 'El nombre del refugio o responsable es obligatorio'],
      trim: true,
    },
    contactoTelefono: {
      type: String,
      required: [true, 'El teléfono o WhatsApp de contacto es obligatorio'],
      trim: true,
    },
    fotoUrl: {
      type: String,
      trim: true,
      default: '',
    },
    creadoPor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true }
);

export default mongoose.model('Mascota', mascotaSchema);
