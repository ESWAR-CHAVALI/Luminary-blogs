import { fetchApi } from './api';

export const blogService = {
  async getBlogs(params = {}) {
    const query = new URLSearchParams(params).toString();
    return await fetchApi(`/blogs${query ? `?${query}` : ''}`);
  },

  async getBlogById(id) {
    return await fetchApi(`/blogs/${id}`);
  },

  async createBlog(blogData) {
    return await fetchApi('/blogs', { method: 'POST', body: blogData });
  },

  async updateBlog(id, blogData) {
    return await fetchApi(`/blogs/${id}`, { method: 'PUT', body: blogData });
  },

  async deleteBlog(id) {
    return await fetchApi(`/blogs/${id}`, { method: 'DELETE' });
  },

  async getComments(blogId) {
    return await fetchApi(`/comments/${blogId}`);
  },

  async addComment(blogId, content) {
    return await fetchApi('/comments', { method: 'POST', body: { blogId, content } });
  },

  async deleteComment(id) {
    return await fetchApi(`/comments/${id}`, { method: 'DELETE' });
  },

  async toggleLike(blogId) {
    return await fetchApi('/likes', { method: 'POST', body: { blogId } });
  },

  async toggleBookmark(blogId) {
    return await fetchApi('/bookmarks', { method: 'POST', body: { blogId } });
  },

  async getBookmarks() {
    return await fetchApi('/bookmarks');
  },

  async getCategories() {
    return await fetchApi('/categories');
  },

  async createCategory(catData) {
    return await fetchApi('/categories', { method: 'POST', body: catData });
  },

  async updateCategory(id, catData) {
    return await fetchApi(`/categories/${id}`, { method: 'PUT', body: catData });
  },

  async deleteCategory(id) {
    return await fetchApi(`/categories/${id}`, { method: 'DELETE' });
  },

  async getAdminUsers() {
    return await fetchApi('/admin/users');
  },

  async deleteAdminUser(id) {
    return await fetchApi(`/admin/users/${id}`, { method: 'DELETE' });
  },

  async toggleBanUser(userId, status) {
    return await fetchApi('/admin/users/ban', { method: 'PUT', body: { userId, status } });
  },

  async getAdminAnalytics() {
    return await fetchApi('/admin/analytics');
  }
};
