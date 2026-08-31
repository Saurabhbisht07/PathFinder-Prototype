import { Router } from 'express';
import { getProjects, toggleProjectRoadmap } from '../controllers/projectController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

router.get('/', authenticateToken, getProjects);
router.post('/:id/add', authenticateToken, toggleProjectRoadmap);

export default router;
