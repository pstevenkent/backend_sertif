// skillhub-backend/routes/index.ts
import { Router } from 'express';
import pesertaRoutes from './routes/peserta.routes';
import kelasRoutes from './routes/kelas.routes';
import enrollmentRoutes from './routes/enrollment.routes'; // <-- IMPORT BARU
// import * as pesertaCtrl from '../controllers/peserta.controller';

const router = Router();

// Endpoint untuk entitas master
router.use('/peserta', pesertaRoutes);
router.use('/kelas', kelasRoutes);
router.use('/enrollments', enrollmentRoutes);
// Endpoint Relasi M:M (Dapat diletakkan di sini atau di rute Peserta)
// router.post('/enrollments', pesertaCtrl.enrollPeserta);
// router.delete('/enrollments', pesertaCtrl.removeEnrollment);

export default router;