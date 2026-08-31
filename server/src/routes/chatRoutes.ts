import { Router } from 'express';
import { getChatHistory, sendChatMessage } from '../controllers/chatController';
import { authenticateToken } from '../middleware/auth';

const router = Router();

router.get('/history', authenticateToken, getChatHistory);
router.post('/', authenticateToken, sendChatMessage);

export default router;
