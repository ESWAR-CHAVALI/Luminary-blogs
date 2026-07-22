import { DataStore } from '../models/dataStore.js';

const calculateReadingTime = (content) => {
  if (!content) return '1 min read';
  const words = content.replace(/<[^>]*>/g, '').trim().split(/\s+/).length;
  const minutes = Math.ceil(words / 200);
  return `${minutes} min read`;
};

export const getBlogs = async (req, res, next) => {
  try {
    const { category, tag, search, status = 'published', authorId, sortBy = 'latest', page = 1, limit = 10 } = req.query;

    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);

    const allBlogs = await DataStore.getBlogs({
      category,
      tag,
      search,
      status: status === 'all' ? null : status,
      authorId,
      sortBy
    });

    const total = allBlogs.length;
    const startIndex = (pageNum - 1) * limitNum;
    const paginatedBlogs = allBlogs.slice(startIndex, startIndex + limitNum);

    res.json({
      success: true,
      data: paginatedBlogs,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total / limitNum)
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getBlogById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const blog = await DataStore.getBlogById(id);

    if (!blog) {
      return res.status(404).json({ success: false, message: 'Blog post not found' });
    }

    // Increment view counter
    await DataStore.incrementViews(id);

    res.json({
      success: true,
      data: blog
    });
  } catch (error) {
    next(error);
  }
};

export const createBlog = async (req, res, next) => {
  try {
    const { title, subtitle, coverImage, content, category, tags, status = 'published', featured = false } = req.body;

    if (!title || !content || !category) {
      return res.status(400).json({ success: false, message: 'Title, content, and category are required' });
    }

    const readingTime = calculateReadingTime(content);
    const parsedTags = Array.isArray(tags) ? tags : (tags ? tags.split(',').map(t => t.trim()) : []);

    const newBlog = await DataStore.createBlog({
      title,
      subtitle: subtitle || '',
      coverImage: coverImage || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=1200',
      content,
      authorId: req.user.id,
      authorName: req.user.name,
      authorAvatar: req.user.avatar,
      category,
      tags: parsedTags,
      status,
      featured: req.user.role === 'admin' ? featured : false,
      readingTime
    });

    res.status(201).json({
      success: true,
      message: status === 'draft' ? 'Draft saved successfully' : 'Blog post published successfully',
      data: newBlog
    });
  } catch (error) {
    next(error);
  }
};

export const updateBlog = async (req, res, next) => {
  try {
    const { id } = req.params;
    const blog = await DataStore.getBlogById(id);

    if (!blog) {
      return res.status(404).json({ success: false, message: 'Blog post not found' });
    }

    // Authorization check: User must be author of post or admin
    if (blog.authorId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Unauthorized to modify this blog post' });
    }

    const { title, subtitle, coverImage, content, category, tags, status, featured } = req.body;
    const updates = {};

    if (title) updates.title = title;
    if (subtitle !== undefined) updates.subtitle = subtitle;
    if (coverImage) updates.coverImage = coverImage;
    if (content) {
      updates.content = content;
      updates.readingTime = calculateReadingTime(content);
    }
    if (category) updates.category = category;
    if (tags) updates.tags = Array.isArray(tags) ? tags : tags.split(',').map(t => t.trim());
    if (status) updates.status = status;
    if (featured !== undefined && req.user.role === 'admin') updates.featured = featured;

    const updatedBlog = await DataStore.updateBlog(id, updates);

    res.json({
      success: true,
      message: 'Blog post updated successfully',
      data: updatedBlog
    });
  } catch (error) {
    next(error);
  }
};

export const deleteBlog = async (req, res, next) => {
  try {
    const { id } = req.params;
    const blog = await DataStore.getBlogById(id);

    if (!blog) {
      return res.status(404).json({ success: false, message: 'Blog post not found' });
    }

    // Check ownership or admin
    if (blog.authorId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Unauthorized to delete this blog post' });
    }

    await DataStore.deleteBlog(id);

    res.json({
      success: true,
      message: 'Blog post deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

export const getBlogsByCategory = async (req, res, next) => {
  try {
    const { category } = req.params;
    const blogs = await DataStore.getBlogs({ category, status: 'published' });
    res.json({ success: true, count: blogs.length, data: blogs });
  } catch (error) {
    next(error);
  }
};

export const searchBlogs = async (req, res, next) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ success: false, message: 'Search query parameter `q` is required' });
    }
    const blogs = await DataStore.getBlogs({ search: q, status: 'published' });
    res.json({ success: true, count: blogs.length, data: blogs });
  } catch (error) {
    next(error);
  }
};
