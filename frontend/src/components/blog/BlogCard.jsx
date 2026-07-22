import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Bookmark, Eye, Clock, ArrowUpRight } from 'lucide-react';
import { blogService } from '../../services/blogService';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export const BlogCard = ({ blog, isCompact = false }) => {
  const { user } = useAuth();
  const { showToast } = useToast();

  const [likesCount, setLikesCount] = useState(blog.likesCount || 0);
  const [isLiked, setIsLiked] = useState(false);
  const [bookmarksCount, setBookmarksCount] = useState(blog.bookmarksCount || 0);
  const [isBookmarked, setIsBookmarked] = useState(false);

  const handleLike = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      showToast('Please sign in to like posts', 'info');
      return;
    }
    try {
      const res = await blogService.toggleLike(blog.id);
      if (res.success) {
        setIsLiked(res.liked);
        setLikesCount(res.likesCount);
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleBookmark = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      showToast('Please sign in to bookmark posts', 'info');
      return;
    }
    try {
      const res = await blogService.toggleBookmark(blog.id);
      if (res.success) {
        setIsBookmarked(res.bookmarked);
        setBookmarksCount(res.bookmarksCount);
        showToast(res.bookmarked ? 'Post added to bookmarks' : 'Post removed from bookmarks', 'success');
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const formattedDate = new Date(blog.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <article className="glass-card rounded-3xl overflow-hidden flex flex-col group h-full">
      {/* Cover Image Container */}
      <div className="relative aspect-[16/9] overflow-hidden bg-slate-900">
        <img
          src={blog.coverImage}
          alt={blog.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
        
        {/* Category Pill Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full bg-slate-900/80 backdrop-blur-md text-indigo-400 border border-indigo-500/30">
            {blog.category}
          </span>
        </div>

        {/* Featured Tag */}
        {blog.featured && (
          <div className="absolute top-4 right-4">
            <span className="px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-widest rounded-full bg-amber-500 text-slate-950 shadow-md">
              Featured
            </span>
          </div>
        )}
      </div>

      {/* Card Content Body */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          {/* Post Meta (Date & Reading Time) */}
          <div className="flex items-center gap-4 text-xs font-medium text-slate-500 dark:text-slate-400 mb-3">
            <span>{formattedDate}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-indigo-400" />
              {blog.readingTime || '4 min read'}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2 leading-snug mb-2">
            <Link to={`/blog/${blog.id}`}>
              {blog.title}
            </Link>
          </h3>

          {/* Subtitle / Excerpt */}
          {!isCompact && (
            <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed mb-6">
              {blog.subtitle}
            </p>
          )}
        </div>

        {/* Card Footer (Author info + Engagement buttons) */}
        <div className="pt-4 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between mt-4">
          
          {/* Author Card */}
          <div className="flex items-center gap-2.5">
            <img
              src={blog.authorAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'}
              alt={blog.authorName}
              className="w-8 h-8 rounded-full object-cover border border-slate-300 dark:border-slate-700"
            />
            <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate max-w-[110px]">
              {blog.authorName}
            </span>
          </div>

          {/* Actions (Like, Bookmark, Read Link) */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleLike}
              className={`p-1.5 rounded-lg flex items-center gap-1 text-xs font-medium transition-colors ${
                isLiked
                  ? 'text-rose-500 bg-rose-500/10'
                  : 'text-slate-400 hover:text-rose-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              title="Like Post"
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-500' : ''}`} />
              <span>{likesCount}</span>
            </button>

            <button
              onClick={handleBookmark}
              className={`p-1.5 rounded-lg text-xs transition-colors ${
                isBookmarked
                  ? 'text-indigo-500 bg-indigo-500/10'
                  : 'text-slate-400 hover:text-indigo-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
              title="Bookmark Post"
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-indigo-500' : ''}`} />
            </button>

            <Link
              to={`/blog/${blog.id}`}
              className="p-1.5 rounded-lg text-slate-400 hover:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="View Article"
            >
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </div>
    </article>
  );
};
