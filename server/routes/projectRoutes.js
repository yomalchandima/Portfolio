import { Router } from 'express';
import {
  createProject,
  deleteProject,
  getProjectById,
  getProjects,
  updateProject,
} from '../controllers/projectController.js';
import { requireAdminAuth } from '../middleware/authMiddleware.js';
import {
  validateObjectId,
  validateProjectPayload,
} from '../middleware/validateMiddleware.js';

const router = Router();

// Public read endpoints
router.get('/', getProjects);
router.get('/:id', validateObjectId('id'), getProjectById);

// Protected administrator write endpoints
router.post(
  '/',
  requireAdminAuth,
  validateProjectPayload({ partial: false }),
  createProject
);
router.put(
  '/:id',
  requireAdminAuth,
  validateObjectId('id'),
  validateProjectPayload({ partial: false }),
  updateProject
);
router.patch(
  '/:id',
  requireAdminAuth,
  validateObjectId('id'),
  validateProjectPayload({ partial: true }),
  updateProject
);
router.delete('/:id', requireAdminAuth, validateObjectId('id'), deleteProject);

export default router;
