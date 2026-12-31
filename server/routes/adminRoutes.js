import { Router } from 'express';
import { getAdminOverviewStats } from '../controllers/adminController.js';
import { requireAdminAuth } from '../middleware/authMiddleware.js';

const router = Router();

router.use(requireAdminAuth);
router.get('/stats', getAdminOverviewStats);

export default router;
