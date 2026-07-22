import express from 'express';
import {
  getBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
  getBlogsByCategory,
  searchBlogs
} from '../controllers/blogController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/', getBlogs);
router.get('/search', searchBlogs);
router.get('/category/:category', getBlogsByCategory);
router.get('/:id', getBlogById);

// Author & Admin Protected routes
router.post('/', authenticateToken, authorizeRoles('author', 'admin'), createBlog);
router.put('/:id', authenticateToken, authorizeRoles('author', 'admin'), updateBlog);
router.delete('/:id', authenticateToken, authorizeRoles('author', 'admin'), deleteBlog);

export default router;
