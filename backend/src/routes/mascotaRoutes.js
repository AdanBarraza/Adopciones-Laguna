import { Router } from 'express';
import {
  getMascotas,
  getMascotaById,
  createMascota,
  updateMascota,
  deleteMascota,
} from '../controllers/mascotaController.js';
import { verifyToken, isAdmin } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', getMascotas);
router.get('/:id', getMascotaById);
router.post('/', verifyToken, createMascota);
router.put('/:id', verifyToken, updateMascota);
router.delete('/:id', verifyToken, isAdmin, deleteMascota);

export default router;
