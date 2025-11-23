// skillhub-backend/routes/enrollment.routes.ts
import { Router } from 'express';
import * as ctrl from '../controllers/enrollment.controller';

const router = Router();

// Rute Query Relasional
router.get('/peserta/:pesertaId', ctrl.getEnrolledClasses);
router.get('/kelas/:classId', ctrl.getEnrolledPeserta);

// Rute Aksi Pendaftaran
router.post('/', ctrl.enrollPeserta);
router.delete('/:id', ctrl.removeEnrollment);

export default router;