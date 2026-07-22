import { DataStore } from '../models/dataStore.js';

export const toggleBookmark = async (req, res, next) => {
  try {
    const { blogId } = req.body;
    if (!blogId) {
      return res.status(400).json({ success: false, message: 'Blog ID is required' });
    }

    const result = await DataStore.toggleBookmark({ blogId, userId: req.user.id });
    res.json({
      success: true,
      message: result.bookmarked ? 'Blog post bookmarked' : 'Bookmark removed',
      ...result
    });
  } catch (error) {
    next(error);
  }
};

export const getBookmarks = async (req, res, next) => {
  try {
    const bookmarkedBlogs = await DataStore.getUserBookmarks(req.user.id);
    res.json({ success: true, count: bookmarkedBlogs.length, data: bookmarkedBlogs });
  } catch (error) {
    next(error);
  }
};
