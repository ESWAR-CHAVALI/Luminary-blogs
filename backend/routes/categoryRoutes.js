import express from 'express';
import { getCategories, createCategory, updateCategory, deleteCategory } from '../controllers/categoryController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/', getCategories);
router.post('/', authenticateToken, authorizeRoles('admin'), createCategory);
router.put('/:id', authenticateToken, authorizeRoles('admin'), updateCategory);
router.delete('/:id', authenticateToken, authorizeRoles('admin'), deleteCategory);

export default router;
