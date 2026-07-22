import { DataStore } from '../models/dataStore.js';

export const toggleLike = async (req, res, next) => {
  try {
    const { blogId } = req.body;
    if (!blogId) {
      return res.status(400).json({ success: false, message: 'Blog ID is required' });
    }

    const result = await DataStore.toggleLike({ blogId, userId: req.user.id });
    res.json({
      success: true,
      message: result.liked ? 'Blog post liked' : 'Like removed',
      ...result
    });
  } catch (error) {
    next(error);
  }
};

export const getUserLikes = async (req, res, next) => {
  try {
    const likes = await DataStore.getUserLikes(req.user.id);
    res.json({ success: true, data: likes });
  } catch (error) {
    next(error);
  }
};
