// skillhub-backend/routes/kelas.routes.ts
import { Router } from 'express';
import * as ctrl from '../controllers/kelas.controller';

const router = Router();

router.get('/', ctrl.getAllKelas);
router.get('/:id', ctrl.getKelasDetail)
router.post('/', ctrl.addKelas);
router.patch('/:id', ctrl.editKelas);
router.delete('/:id', ctrl.deleteKelas);

export default router;