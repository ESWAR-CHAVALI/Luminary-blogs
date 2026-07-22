import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { blogService } from '../services/blogService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { ReadingProgress } from '../components/blog/ReadingProgress';
import { TableOfContents } from '../components/blog/TableOfContents';
import { CommentSection } from '../components/blog/CommentSection';
import { ShareModal } from '../components/blog/ShareModal';
import { BlogCard } from '../components/blog/BlogCard';
import {
  Heart,
  Bookmark,
  Share2,
  Eye,
  Clock,
  Calendar,
  Tag,
  ArrowLeft,
  PenSquare,
  Sparkles
} from 'lucide-react';

export const BlogDetailPage = () => {
  const { id } = useParams();
  const { user, isAuthor, isAdmin } = useAuth();
  const { showToast } = useToast();

  const [blog, setBlog] = useState(null);
  const [relatedBlogs, setRelatedBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [bookmarksCount, setBookmarksCount] = useState(0);
  const [shareOpen, setShareOpen] = useState(false);

  useEffect(() => {
    const fetchBlogDetail = async () => {
      setLoading(true);
      try {
        const res = await blogService.getBlogById(id);
        if (res.success) {
          setBlog(res.data);
          setLikesCount(res.data.likesCount || 0);
          setBookmarksCount(res.data.bookmarksCount || 0);

          // Fetch related category blogs
          const relRes = await blogService.getBlogs({ category: res.data.category, limit: 3 });
          if (relRes.success) {
            setRelatedBlogs(relRes.data.filter(b => b.id !== id));
          }
        }
      } catch (err) {
        showToast(err.message, 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchBlogDetail();
    window.scrollTo(0, 0);
  }, [id]);

  const handleLike = async () => {
    if (!user) {
      showToast('Please sign in to like posts', 'info');
      return;
    }
    try {
      const res = await blogService.toggleLike(id);
      if (res.success) {
        setIsLiked(res.liked);
        setLikesCount(res.likesCount);
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleBookmark = async () => {
    if (!user) {
      showToast('Please sign in to bookmark posts', 'info');
      return;
    }
    try {
      const res = await blogService.toggleBookmark(id);
      if (res.success) {
        setIsBookmarked(res.bookmarked);
        setBookmarksCount(res.bookmarksCount);
        showToast(res.bookmarked ? 'Saved to bookmarks' : 'Removed from bookmarks', 'success');
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 space-y-6 animate-pulse">
        <div className="h-8 bg-slate-800 rounded w-1/4" />
        <div className="h-12 bg-slate-800 rounded w-3/4" />
        <div className="h-[400px] bg-slate-800 rounded-3xl" />
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="text-center py-20 space-y-4">
        <p className="text-xl font-bold text-slate-300">Blog post not found</p>
        <Link to="/blogs" className="text-indigo-400 font-semibold hover:underline">Back to All Blogs</Link>
      </div>
    );
  }

  const formattedDate = new Date(blog.createdAt).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  const isOwner = user && (user.id === blog.authorId || isAdmin);

  return (
    <div className="relative">
      <ReadingProgress />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        
        {/* Back Link & Owner Action Toolbar */}
        <div className="flex items-center justify-between">
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Explorer</span>
          </Link>

          {isOwner && (
            <Link
              to={`/edit/${blog.id}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/30 text-xs font-bold hover:bg-amber-500/20 transition-all"
            >
              <PenSquare className="w-4 h-4" />
              <span>Edit Post</span>
            </Link>
          )}
        </div>

        {/* Post Title & Category Header */}
        <div className="space-y-4 max-w-4xl">
          <div className="flex items-center gap-3">
            <span className="px-3.5 py-1 text-xs font-bold uppercase tracking-wider rounded-full bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
              {blog.category}
            </span>
            <span className="text-xs text-slate-400 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-indigo-400" />
              {blog.readingTime}
            </span>
            <span className="text-xs text-slate-400 flex items-center gap-1">
              <Eye className="w-3.5 h-3.5 text-slate-400" />
              {blog.viewsCount} views
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
            {blog.title}
          </h1>

          <p className="text-lg text-slate-600 dark:text-slate-300 font-normal leading-relaxed">
            {blog.subtitle}
          </p>
        </div>

        {/* Author Card & Social Action Toolbar */}
        <div className="glass-panel p-6 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={blog.authorAvatar}
              alt={blog.authorName}
              className="w-14 h-14 rounded-full object-cover border-2 border-indigo-500/50 shadow-md"
            />
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">{blog.authorName}</h3>
              <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                <Calendar className="w-3.5 h-3.5" />
                <span>Published on {formattedDate}</span>
              </p>
            </div>
          </div>

          {/* Action Bar (Like, Bookmark, Share) */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleLike}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2 border transition-all ${
                isLiked
                  ? 'bg-rose-500/20 border-rose-500/50 text-rose-400'
                  : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-rose-500/50'
              }`}
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-400' : ''}`} />
              <span>{likesCount} Likes</span>
            </button>

            <button
              onClick={handleBookmark}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2 border transition-all ${
                isBookmarked
                  ? 'bg-indigo-500/20 border-indigo-500/50 text-indigo-400'
                  : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-indigo-500/50'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-indigo-400' : ''}`} />
              <span>Bookmark</span>
            </button>

            <button
              onClick={() => setShareOpen(true)}
              className="p-2.5 rounded-2xl bg-slate-900/60 border border-slate-800 text-slate-300 hover:text-white transition-colors"
              title="Share Article"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Cover Image Banner */}
        <div className="relative aspect-[21/9] rounded-3xl overflow-hidden bg-slate-900 shadow-2xl">
          <img
            src={blog.coverImage}
            alt={blog.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Main Content & Table of Contents Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Main Rich HTML Post Body */}
          <div className="lg:col-span-8 space-y-8">
            <article
              className="prose dark:prose-invert prose-indigo max-w-none text-slate-800 dark:text-slate-200 font-serif leading-relaxed text-base sm:text-lg"
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />

            {/* Tag Chips */}
            {blog.tags && blog.tags.length > 0 && (
              <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 flex-wrap">
                <Tag className="w-4 h-4 text-indigo-400" />
                <span className="text-xs font-semibold text-slate-400">Tags:</span>
                {blog.tags.map((tag, idx) => (
                  <Link
                    key={idx}
                    to={`/blogs?tag=${encodeURIComponent(tag)}`}
                    className="px-3 py-1 text-xs rounded-xl bg-slate-200 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:text-indigo-400 transition-colors"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            )}

            {/* Comment Section */}
            <CommentSection blogId={blog.id} />
          </div>

          {/* Sidebar TOC & Related Posts */}
          <div className="lg:col-span-4 space-y-6">
            <TableOfContents content={blog.content} />
          </div>

        </div>

        {/* Related Articles Carousel */}
        {relatedBlogs.length > 0 && (
          <section className="pt-16 border-t border-slate-200 dark:border-slate-800 space-y-6">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Related Articles in {blog.category}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedBlogs.map((rel) => (
                <BlogCard key={rel.id} blog={rel} />
              ))}
            </div>
          </section>
        )}

      </div>

      <ShareModal
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
        title={blog.title}
      />
    </div>
  );
};
