import { DataStore } from '../models/dataStore.js';

export const getCommentsByBlogId = async (req, res, next) => {
  try {
    const { blogId } = req.params;
    const comments = await DataStore.getCommentsByBlogId(blogId);
    res.json({ success: true, count: comments.length, data: comments });
  } catch (error) {
    next(error);
  }
};

export const createComment = async (req, res, next) => {
  try {
    const { blogId, content } = req.body;

    if (!blogId || !content || !content.trim()) {
      return res.status(400).json({ success: false, message: 'Blog ID and comment content are required' });
    }

    const blog = await DataStore.getBlogById(blogId);
    if (!blog) {
      return res.status(404).json({ success: false, message: 'Target blog post not found' });
    }

    const newComment = await DataStore.createComment({
      blogId,
      userId: req.user.id,
      userName: req.user.name,
      userAvatar: req.user.avatar,
      content: content.trim()
    });

    res.status(201).json({
      success: true,
      message: 'Comment posted successfully',
      data: newComment
    });
  } catch (error) {
    next(error);
  }
};

export const deleteComment = async (req, res, next) => {
  try {
    const { id } = req.params;
    await DataStore.deleteComment(id);
    res.json({ success: true, message: 'Comment deleted successfully' });
  } catch (error) {
    next(error);
  }
};
