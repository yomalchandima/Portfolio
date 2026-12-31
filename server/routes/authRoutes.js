import { Router } from 'express';
import {
  getAdminSession,
  loginAdmin,
  logoutAdmin,
} from '../controllers/authController.js';
import { requireAdminAuth } from '../middleware/authMiddleware.js';
import { authLoginLimiter } from '../middleware/securityMiddleware.js';
import { validateLoginPayload } from '../middleware/validateMiddleware.js';

const router = Router();

router.post('/login', authLoginLimiter, validateLoginPayload, loginAdmin);
router.post('/logout', logoutAdmin);
router.get('/me', requireAdminAuth, getAdminSession);

export default router;
