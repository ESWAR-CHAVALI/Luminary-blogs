import express from 'express';
import { getUsers, deleteUser, toggleBanUser, getAnalytics } from '../controllers/adminController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/roleMiddleware.js';

const router = express.Router();

// Require admin role for all routes under /api/admin
router.use(authenticateToken, authorizeRoles('admin'));

router.get('/users', getUsers);
router.delete('/users/:id', deleteUser);
router.put('/users/ban', toggleBanUser);
router.get('/analytics', getAnalytics);

export default router;
