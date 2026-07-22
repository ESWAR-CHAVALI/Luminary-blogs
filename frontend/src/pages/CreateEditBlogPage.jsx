import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { blogService } from '../services/blogService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { RichTextEditor } from '../components/blog/RichTextEditor';
import { Sparkles, Save, Send, Image as ImageIcon, Tag, Layers, ArrowLeft } from 'lucide-react';

export const CreateEditBlogPage = () => {
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const { user, isAdmin } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [coverImage, setCoverImage] = useState('');
  const [category, setCategory] = useState('Technology');
  const [tags, setTags] = useState('');
  const [content, setContent] = useState('');
  const [featured, setFeatured] = useState(false);
  const [status, setStatus] = useState('published');
  const [loading, setLoading] = useState(false);
  const [categoriesList, setCategoriesList] = useState([]);

  useEffect(() => {
    blogService.getCategories().then(res => {
      if (res.success) setCategoriesList(res.data);
    });

    if (isEditMode) {
      blogService.getBlogById(id).then(res => {
        if (res.success) {
          const b = res.data;
          setTitle(b.title || '');
          setSubtitle(b.subtitle || '');
          setCoverImage(b.coverImage || '');
          setCategory(b.category || 'Technology');
          setTags(b.tags ? b.tags.join(', ') : '');
          setContent(b.content || '');
          setFeatured(b.featured || false);
          setStatus(b.status || 'published');
        }
      });
    }
  }, [id, isEditMode]);

  const handleSubmit = async (submitStatus) => {
    if (!title.trim() || !content.trim()) {
      showToast('Title and blog content are required', 'error');
      return;
    }

    setLoading(true);
    const blogData = {
      title: title.trim(),
      subtitle: subtitle.trim(),
      coverImage: coverImage.trim() || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=1200',
      category,
      tags: tags.split(',').map(t => t.trim()).filter(Boolean),
      content,
      status: submitStatus,
      featured
    };

    try {
      if (isEditMode) {
        const res = await blogService.updateBlog(id, blogData);
        if (res.success) {
          showToast('Blog post updated successfully!', 'success');
          navigate(`/blog/${id}`);
        }
      } else {
        const res = await blogService.createBlog(blogData);
        if (res.success) {
          showToast(submitStatus === 'draft' ? 'Draft saved!' : 'Blog post published!', 'success');
          navigate('/dashboard');
        }
      }
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header Bar */}
      <div className="flex items-center justify-between">
        <div>
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-xs text-slate-400 hover:text-white mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
            {isEditMode ? 'Edit Blog Post' : 'Create New Article'}
          </h1>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleSubmit('draft')}
            disabled={loading}
            className="px-4 py-2.5 rounded-xl glass-panel text-slate-300 font-semibold text-xs flex items-center gap-2 hover:bg-slate-800 transition-all"
          >
            <Save className="w-4 h-4 text-amber-400" />
            <span>Save Draft</span>
          </button>

          <button
            onClick={() => handleSubmit('published')}
            disabled={loading}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs shadow-lg shadow-indigo-500/25 flex items-center gap-2 transition-all"
          >
            <Send className="w-4 h-4" />
            <span>{loading ? 'Processing...' : (isEditMode ? 'Update Article' : 'Publish Article')}</span>
          </button>
        </div>
      </div>

      {/* Main Metadata Form */}
      <div className="glass-panel p-8 rounded-3xl space-y-6">
        
        {/* Title Input */}
        <div className="space-y-1">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Post Title *</label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Architecting High-Throughput Event Loops in Node.js"
            className="w-full text-xl font-bold p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Subtitle Input */}
        <div className="space-y-1">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Subtitle / Excerpt</label>
          <input
            type="text"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            placeholder="A brief high-level summary of your article..."
            className="w-full p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Category & Tags Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div className="space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-indigo-400" />
              <span>Category *</span>
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {categoriesList.map(c => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-indigo-400" />
              <span>Tags (Comma separated)</span>
            </label>
            <input
              type="text"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="Node.js, Microservices, React"
              className="w-full p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

        </div>

        {/* Cover Image URL */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <ImageIcon className="w-3.5 h-3.5 text-indigo-400" />
            <span>Cover Image URL</span>
          </label>
          <input
            type="url"
            value={coverImage}
            onChange={(e) => setCoverImage(e.target.value)}
            placeholder="https://images.unsplash.com/photo-1558494949-ef010cbdcc31"
            className="w-full p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          {coverImage && (
            <div className="relative aspect-[21/9] rounded-2xl overflow-hidden bg-slate-900 border border-slate-800">
              <img src={coverImage} alt="Cover Preview" className="w-full h-full object-cover" />
            </div>
          )}
        </div>

        {/* Admin Featured Post Checkbox */}
        {isAdmin && (
          <div className="flex items-center gap-3 pt-2">
            <input
              type="checkbox"
              id="featured-toggle"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
            />
            <label htmlFor="featured-toggle" className="text-xs font-bold text-amber-400 uppercase tracking-wider">
              Feature this post on Hero Carousel Spotlight
            </label>
          </div>
        )}

      </div>

      {/* Rich Text Content Editor */}
      <div className="space-y-2">
        <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Article Content *</label>
        <RichTextEditor content={content} onChange={setContent} />
      </div>

    </div>
  );
};
