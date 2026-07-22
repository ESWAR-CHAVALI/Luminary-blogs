import { DataStore } from '../models/dataStore.js';

export const getUsers = async (req, res, next) => {
  try {
    const users = await DataStore.getUsers();
    // Exclude password hashes
    const safeUsers = users.map(({ passwordHash, ...u }) => u);
    res.json({ success: true, count: safeUsers.length, data: safeUsers });
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (id === req.user.id) {
      return res.status(400).json({ success: false, message: 'Administrators cannot delete their own account via admin user management.' });
    }
    await DataStore.deleteUser(id);
    res.json({ success: true, message: 'User account removed successfully' });
  } catch (error) {
    next(error);
  }
};

export const toggleBanUser = async (req, res, next) => {
  try {
    const { userId, status } = req.body;
    if (!userId || !['active', 'banned'].includes(status)) {
      return res.status(400).json({ success: false, message: 'User ID and valid status (active/banned) are required' });
    }

    const updatedUser = await DataStore.updateUser(userId, { status });
    res.json({
      success: true,
      message: `User status changed to ${status}`,
      user: updatedUser
    });
  } catch (error) {
    next(error);
  }
};

export const getAnalytics = async (req, res, next) => {
  try {
    const analytics = await DataStore.getAdminAnalytics();
    res.json({
      success: true,
      data: analytics
    });
  } catch (error) {
    next(error);
  }
};
