import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Mascota from '../models/Mascota.js';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/adopciones_laguna';

const runSeed = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Conectado a MongoDB para seed...');

    await User.deleteMany({});
    await Mascota.deleteMany({});

    const salt = await bcrypt.genSalt(10);
    const adminPass = await bcrypt.hash('Admin123!', salt);
    const userPass = await bcrypt.hash('User123!', salt);

    const [adminUser, normalUser] = await User.create([
      {
        nombre: 'Admin Refugio Laguna',
        email: 'admin@laguna.mx',
        password: adminPass,
        rol: 'admin',
      },
      {
        nombre: 'Diego Voluntario',
        email: 'usuario@laguna.mx',
        password: userPass,
        rol: 'usuario',
      },
    ]);

    await Mascota.create([
      {
        nombre: 'Nazas',
        especie: 'perro',
        raza: 'Mestizo tipo Labrador',
        edadTexto: '1 año 4 meses',
        sexo: 'macho',
        tamano: 'grande',
        municipio: 'Torreón',
        colonia: 'El Fresno',
        estatus: 'disponible',
        vacunado: true,
        esterilizado: true,
        descripcion: 'Muy noble, acostumbrado a convivir con niños y pasear por la Alameda. Busca patio amplio.',
        contactoNombre: 'Huellitas Torreón A.C.',
        contactoTelefono: '871-123-4567',
        fotoUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=800',
        creadoPor: adminUser._id,
      },
      {
        nombre: 'Luna',
        especie: 'gato',
        raza: 'Doméstico pelo corto',
        edadTexto: '7 meses',
        sexo: 'hembra',
        tamano: 'chico',
        municipio: 'Gómez Palacio',
        colonia: 'Las Rosas',
        estatus: 'disponible',
        vacunado: true,
        esterilizado: true,
        descripcion: 'Gatita tranquila, usa arenero perfectamente y disfruta dormir cerca de ventanas.',
        contactoNombre: 'Rescate Felino GP',
        contactoTelefono: '871-234-5678',
        fotoUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800',
        creadoPor: normalUser._id,
      },
      {
        nombre: 'Canelo',
        especie: 'perro',
        raza: 'Criollo',
        edadTexto: '3 años',
        sexo: 'macho',
        tamano: 'mediano',
        municipio: 'Lerdo',
        colonia: 'Centro',
        estatus: 'disponible',
        vacunado: true,
        esterilizado: false,
        descripcion: 'Rescatado cerca del Parque Victoria. Muy leal, ideal como perro de compañía.',
        contactoNombre: 'Patitas Ciudad Jardín',
        contactoTelefono: '871-345-6789',
        fotoUrl: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800',
        creadoPor: normalUser._id,
      },
      {
        nombre: 'Mía',
        especie: 'gato',
        raza: 'Siamés mestizo',
        edadTexto: '1 año',
        sexo: 'hembra',
        tamano: 'chico',
        municipio: 'Torreón',
        colonia: 'Campestre La Rosita',
        estatus: 'adoptada',
        vacunado: true,
        esterilizado: true,
        descripcion: 'Ya encontró hogar responsable en Torreón. Se mantiene en catálogo como caso de éxito.',
        contactoNombre: 'Huellitas Torreón A.C.',
        contactoTelefono: '871-123-4567',
        fotoUrl: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=800',
        creadoPor: adminUser._id,
      },
      {
        nombre: 'Copo',
        especie: 'conejo',
        raza: 'Cabeza de León',
        edadTexto: '5 meses',
        sexo: 'macho',
        tamano: 'chico',
        municipio: 'Matamoros',
        colonia: 'Centro',
        estatus: 'disponible',
        vacunado: false,
        esterilizado: false,
        descripcion: 'Acostumbrado a interior y dieta de heno y verduras frescas. Muy dócil.',
        contactoNombre: 'Refugio Pequeñas Especies',
        contactoTelefono: '871-456-7890',
        fotoUrl: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?w=800',
        creadoPor: adminUser._id,
      },
      {
        nombre: 'Rocco',
        especie: 'perro',
        raza: 'Pastor Belga mestizo',
        edadTexto: '2 años',
        sexo: 'macho',
        tamano: 'grande',
        municipio: 'Torreón',
        colonia: 'Senderos',
        estatus: 'en_proceso',
        vacunado: true,
        esterilizado: true,
        descripcion: 'Con mucha energía, ideal para personas que salen a correr. En entrevista de adopción.',
        contactoNombre: 'Albergue Norte Laguna',
        contactoTelefono: '871-567-8901',
        fotoUrl: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=800',
        creadoPor: normalUser._id,
      },
    ]);

    console.log('Seed completado:');
    console.log('  Admin   -> admin@laguna.mx / Admin123!');
    console.log('  Usuario -> usuario@laguna.mx / User123!');
    console.log('  6 mascotas creadas en La Laguna.');
    process.exit(0);
  } catch (error) {
    console.error('Error en seed:', error);
    process.exit(1);
  }
};

runSeed();
