import React, { useState, useEffect } from 'react';
import { blogService } from '../services/blogService';
import { BlogCard } from '../components/blog/BlogCard';
import { Bookmark, Sparkles } from 'lucide-react';

export const BookmarksPage = () => {
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    blogService.getBookmarks().then(res => {
      if (res.success) setBookmarks(res.data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-400">
          <Bookmark className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Saved Bookmarks</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Your personal library of bookmarked articles for offline reading.</p>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => <div key={i} className="h-72 glass-panel animate-pulse rounded-3xl" />)}
        </div>
      ) : bookmarks.length === 0 ? (
        <div className="p-16 glass-panel rounded-3xl text-center space-y-3">
          <p className="text-slate-400 font-medium">You haven't bookmarked any articles yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {bookmarks.map(blog => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
        </div>
      )}
    </div>
  );
};
