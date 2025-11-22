// skillhub-backend/routes/peserta.routes.ts
import { Router } from 'express';
import * as ctrl from '../controllers/peserta.controller';

const router = Router();

// CRUD Peserta
router.get('/', ctrl.getAllPeserta);
router.get('/:id', ctrl.getPesertaDetail)
router.post('/', ctrl.addPeserta);
router.patch('/:id', ctrl.editPeserta)
router.delete('/:id', ctrl.deletePeserta);
// Tambahkan PUT untuk edit peserta di sini

// Logika Relasi M:M (Pendaftaran)
// router.get('/enrollments/peserta/:pesertaId', ctrl.getEnrolledClasses);

export default router;