import { Router } from 'express';
import {
  deleteContactMessage,
  getContactMessageById,
  getContactMessages,
  submitContactMessage,
  updateContactMessageStatus,
} from '../controllers/contactController.js';
import { requireAdminAuth } from '../middleware/authMiddleware.js';
import { contactSubmitLimiter } from '../middleware/securityMiddleware.js';
import {
  validateContactPayload,
  validateContactStatusPayload,
  validateObjectId,
} from '../middleware/validateMiddleware.js';

const router = Router();

// Public contact form submission
router.post(
  '/',
  contactSubmitLimiter,
  validateContactPayload,
  submitContactMessage
);

// Protected administrator message management
router.get('/', requireAdminAuth, getContactMessages);
router.get('/:id', requireAdminAuth, validateObjectId('id'), getContactMessageById);
router.patch(
  '/:id',
  requireAdminAuth,
  validateObjectId('id'),
  validateContactStatusPayload,
  updateContactMessageStatus
);
router.delete(
  '/:id',
  requireAdminAuth,
  validateObjectId('id'),
  deleteContactMessage
);

export default router;
