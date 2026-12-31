import { Router } from 'express';
import {
  getProfile,
  updateProfile,
} from '../controllers/profileController.js';
import { requireAdminAuth } from '../middleware/authMiddleware.js';
import { validateProfilePayload } from '../middleware/validateMiddleware.js';

const router = Router();

// Public profile retrieval
router.get('/', getProfile);

// Protected profile modification
router.put('/', requireAdminAuth, validateProfilePayload, updateProfile);
router.patch('/', requireAdminAuth, validateProfilePayload, updateProfile);

export default router;
