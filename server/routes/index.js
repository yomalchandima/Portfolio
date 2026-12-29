import { Router } from 'express';
import healthRoutes from './healthRoutes.js';

const router = Router();

router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Yomal Peiris Portfolio API Foundation',
    endpoints: {
      health: '/api/health',
    },
  });
});

router.use('/health', healthRoutes);

export default router;
