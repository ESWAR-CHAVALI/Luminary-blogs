import express from 'express';
import { toggleLike, getUserLikes } from '../controllers/likeController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', authenticateToken, toggleLike);
router.get('/', authenticateToken, getUserLikes);

export default router;
