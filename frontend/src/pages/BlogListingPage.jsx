import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BlogCard } from '../components/blog/BlogCard';
import { BlogCardSkeleton } from '../components/common/SkeletonLoader';
import { blogService } from '../services/blogService';
import { Search, Filter, LayoutGrid, List, SlidersHorizontal, ChevronLeft, ChevronRight, X } from 'lucide-react';

export const BlogListingPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [selectedTag, setSelectedTag] = useState(searchParams.get('tag') || '');
  const [sortBy, setSortBy] = useState('latest');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'

  // Pagination states
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const res = await blogService.getBlogs({
        search: searchQuery,
        category: selectedCategory,
        tag: selectedTag,
        sortBy,
        page,
        limit: 6
      });
      if (res.success) {
        setBlogs(res.data);
        setTotalPages(res.pagination.totalPages);
        setTotalCount(res.pagination.total);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    blogService.getCategories().then(res => {
      if (res.success) setCategories(res.data);
    });
  }, []);

  useEffect(() => {
    fetchBlogs();
  }, [searchQuery, selectedCategory, selectedTag, sortBy, page]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    fetchBlogs();
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedTag('');
    setSortBy('latest');
    setPage(1);
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Explore Articles</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Discover insights across tech, engineering, design, and artificial intelligence.
        </p>
      </div>

      {/* Control Bar (Search, Category Filter, Sort, View Toggle) */}
      <div className="glass-panel p-5 rounded-3xl space-y-4">
        <form onSubmit={handleSearchSubmit} className="flex flex-col md:flex-row items-center gap-4">
          
          {/* Search Box */}
          <div className="relative flex-1 w-full">
            <input
              type="text"
              placeholder="Search by title, keywords, tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
            />
            <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
          </div>

          {/* Category Dropdown */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <select
              value={selectedCategory}
              onChange={(e) => { setSelectedCategory(e.target.value); setPage(1); }}
              className="w-full md:w-48 px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">All Categories</option>
              {categories.map(c => (
                <option key={c.id} value={c.name}>{c.name}</option>
              ))}
            </select>

            {/* Sort Selector */}
            <select
              value={sortBy}
              onChange={(e) => { setSortBy(e.target.value); setPage(1); }}
              className="w-full md:w-44 px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="latest">Sort: Latest</option>
              <option value="popular">Sort: Popular</option>
              <option value="most-viewed">Sort: Most Viewed</option>
            </select>

            {/* Grid/List Toggle */}
            <div className="hidden sm:flex items-center bg-slate-200 dark:bg-slate-800 p-1.5 rounded-2xl">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-xl transition-colors ${viewMode === 'grid' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
                title="Grid View"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-xl transition-colors ${viewMode === 'list' ? 'bg-indigo-600 text-white' : 'text-slate-400'}`}
                title="List View"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>

        </form>

        {/* Active Filter Chips */}
        {(selectedCategory || selectedTag || searchQuery) && (
          <div className="flex items-center gap-2 pt-2 border-t border-slate-200/50 dark:border-slate-800/50 flex-wrap">
            <span className="text-xs font-semibold text-slate-400">Active Filters:</span>
            {selectedCategory && (
              <span className="px-3 py-1 text-xs rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 flex items-center gap-1">
                Category: {selectedCategory}
                <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedCategory('')} />
              </span>
            )}
            {searchQuery && (
              <span className="px-3 py-1 text-xs rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/30 flex items-center gap-1">
                Query: "{searchQuery}"
                <X className="w-3 h-3 cursor-pointer" onClick={() => setSearchQuery('')} />
              </span>
            )}
            <button
              onClick={clearFilters}
              className="text-xs text-rose-400 hover:underline font-semibold ml-2"
            >
              Reset All
            </button>
          </div>
        )}
      </div>

      {/* Blogs Counter */}
      <div className="flex items-center justify-between text-xs text-slate-400 px-2">
        <span>Showing {blogs.length} of {totalCount} published articles</span>
        <span>Page {page} of {totalPages || 1}</span>
      </div>

      {/* Main Blog List / Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => <BlogCardSkeleton key={i} />)}
        </div>
      ) : blogs.length === 0 ? (
        <div className="text-center py-16 glass-panel rounded-3xl space-y-4">
          <p className="text-lg font-bold text-slate-300">No matching articles found</p>
          <p className="text-sm text-slate-500">Try clearing filters or searching for different keywords.</p>
          <button
            onClick={clearFilters}
            className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold text-xs shadow-md"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8' : 'space-y-6'}>
          {blogs.map(blog => (
            <BlogCard key={blog.id} blog={blog} isCompact={viewMode === 'list'} />
          ))}
        </div>
      )}

      {/* Pagination Bar */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-4 pt-8">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="px-4 py-2.5 rounded-xl glass-panel disabled:opacity-40 text-slate-200 text-sm font-semibold flex items-center gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <span className="text-xs font-bold text-slate-400">
            {page} / {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="px-4 py-2.5 rounded-xl glass-panel disabled:opacity-40 text-slate-200 text-sm font-semibold flex items-center gap-2"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

    </div>
  );
};
