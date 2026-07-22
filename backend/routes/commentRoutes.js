import express from 'express';
import { getCommentsByBlogId, createComment, deleteComment } from '../controllers/commentController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/:blogId', getCommentsByBlogId);
router.post('/', authenticateToken, createComment);
router.delete('/:id', authenticateToken, deleteComment);

export default router;
