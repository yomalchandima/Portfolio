import { Router } from 'express';
import {
  createSkill,
  deleteSkill,
  getSkillById,
  getSkills,
  updateSkill,
} from '../controllers/skillController.js';
import {
  optionalAdminAuth,
  requireAdminAuth,
} from '../middleware/authMiddleware.js';
import {
  validateObjectId,
  validateSkillPayload,
} from '../middleware/validateMiddleware.js';

const router = Router();

// Public read endpoints (optionalAdminAuth allows ?includeHidden=true for signed-in admin)
router.get('/', optionalAdminAuth, getSkills);
router.get('/:id', validateObjectId('id'), getSkillById);

// Protected administrator write endpoints
router.post(
  '/',
  requireAdminAuth,
  validateSkillPayload({ partial: false }),
  createSkill
);
router.put(
  '/:id',
  requireAdminAuth,
  validateObjectId('id'),
  validateSkillPayload({ partial: false }),
  updateSkill
);
router.patch(
  '/:id',
  requireAdminAuth,
  validateObjectId('id'),
  validateSkillPayload({ partial: true }),
  updateSkill
);
router.delete('/:id', requireAdminAuth, validateObjectId('id'), deleteSkill);

export default router;
