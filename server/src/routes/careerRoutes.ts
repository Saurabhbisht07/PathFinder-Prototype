import { Router } from 'express';
import { analyzeCareer, getRecommendations, getRoadmap, toggleRoadmapItem } from '../controllers/careerController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

router.post('/analyze', authenticateToken, analyzeCareer);
router.get('/recommendations', authenticateToken, getRecommendations);
router.get('/roadmap', authenticateToken, getRoadmap);
router.put('/roadmap/items/:itemId', authenticateToken, toggleRoadmapItem);

export default router;
