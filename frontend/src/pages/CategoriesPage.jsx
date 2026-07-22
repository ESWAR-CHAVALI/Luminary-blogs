import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { blogService } from '../services/blogService';
import { FolderTree, Compass, ArrowRight } from 'lucide-react';

export const CategoriesPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    blogService.getCategories().then(res => {
      if (res.success) setCategories(res.data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Category Index</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Explore published articles categorized by knowledge domain.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="glass-card p-6 rounded-3xl space-y-4 flex flex-col justify-between group"
          >
            <div className="space-y-3">
              <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-400 w-fit">
                <Compass className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-indigo-400 transition-colors">
                {cat.name}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {cat.description || 'Explore top quality articles, guides, and architectural breakdowns.'}
              </p>
            </div>

            <Link
              to={`/blogs?category=${encodeURIComponent(cat.name)}`}
              className="inline-flex items-center gap-2 text-xs font-bold text-indigo-400 group-hover:translate-x-1 transition-transform pt-4 border-t border-slate-200/50 dark:border-slate-800/50"
            >
              <span>Explore Category Articles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};
