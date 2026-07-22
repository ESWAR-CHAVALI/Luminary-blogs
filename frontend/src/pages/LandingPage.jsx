import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BlogCard } from '../components/blog/BlogCard';
import { blogService } from '../services/blogService';
import {
  Sparkles,
  TrendingUp,
  Flame,
  Clock,
  Compass,
  ArrowRight,
  Users,
  BookOpen,
  Award,
  Feather,
  Cpu,
  Palette,
  Code,
  CheckCircle
} from 'lucide-react';

export const LandingPage = () => {
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [blogsRes, catRes] = await Promise.all([
          blogService.getBlogs({ limit: 12 }),
          blogService.getCategories()
        ]);
        if (blogsRes.success) setBlogs(blogsRes.data);
        if (catRes.success) setCategories(catRes.data);
      } catch (err) {
        console.error('Error fetching landing page data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const featuredBlog = blogs.find(b => b.featured) || blogs[0];
  const trendingBlogs = blogs.filter(b => b.trending).slice(0, 4);
  const filteredBlogs = activeCategory === 'all'
    ? blogs
    : blogs.filter(b => b.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <div className="space-y-20 pb-20">
      
      {/* HERO SECTION */}
      <section className="relative pt-12 pb-20 overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-indigo-600/30 via-purple-600/30 to-amber-500/20 blur-[120px] rounded-full pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-indigo-500/30 text-indigo-400 text-xs font-bold uppercase tracking-widest shadow-lg">
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            <span>Next-Gen Publishing Platform</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight max-w-4xl mx-auto leading-[1.1]">
            Illuminate Ideas with{' '}
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-amber-400 bg-clip-text text-transparent">
              Luminary Blogs
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
            A premium full-stack blogging ecosystem built for engineers, designers, and thought leaders to read, write, and grow.
          </p>

          {/* Hero Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <Link
              to="/blogs"
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-base shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5 transition-all flex items-center gap-3"
            >
              <Compass className="w-5 h-5" />
              <span>Explore Articles</span>
            </Link>

            <Link
              to="/create"
              className="px-8 py-4 rounded-2xl glass-panel hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-800 dark:text-slate-200 font-bold text-base border border-slate-300 dark:border-slate-800 transition-all flex items-center gap-3"
            >
              <Feather className="w-5 h-5 text-indigo-400" />
              <span>Start Writing</span>
            </Link>
          </div>

          {/* Key Metrics Counter Strip */}
          <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="glass-panel p-5 rounded-2xl text-center">
              <p className="text-3xl font-extrabold text-indigo-400">10k+</p>
              <p className="text-xs text-slate-400 font-medium mt-1">Active Readers</p>
            </div>
            <div className="glass-panel p-5 rounded-2xl text-center">
              <p className="text-3xl font-extrabold text-purple-400">2.5k+</p>
              <p className="text-xs text-slate-400 font-medium mt-1">Published Articles</p>
            </div>
            <div className="glass-panel p-5 rounded-2xl text-center">
              <p className="text-3xl font-extrabold text-amber-400">150+</p>
              <p className="text-xs text-slate-400 font-medium mt-1">Expert Authors</p>
            </div>
            <div className="glass-panel p-5 rounded-2xl text-center">
              <p className="text-3xl font-extrabold text-emerald-400">99.9%</p>
              <p className="text-xs text-slate-400 font-medium mt-1">Reader Satisfaction</p>
            </div>
          </div>

        </div>
      </section>

      {/* FEATURED HERO POST */}
      {featuredBlog && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-6">
            <Award className="w-5 h-5 text-amber-400" />
            <h2 className="text-xl font-bold uppercase tracking-wider text-slate-900 dark:text-white">Editor's Spotlight</h2>
          </div>

          <div className="glass-panel rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 border border-indigo-500/30 group hover:shadow-2xl transition-all duration-300">
            <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto bg-slate-900 overflow-hidden">
              <img
                src={featuredBlog.coverImage}
                alt={featuredBlog.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent lg:hidden" />
            </div>

            <div className="lg:col-span-5 p-8 lg:p-12 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 text-xs font-bold uppercase tracking-widest rounded-full bg-indigo-600/20 text-indigo-400 border border-indigo-500/30">
                    {featuredBlog.category}
                  </span>
                  <span className="text-xs text-slate-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-indigo-400" />
                    {featuredBlog.readingTime}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white group-hover:text-indigo-400 transition-colors leading-tight">
                  <Link to={`/blog/${featuredBlog.id}`}>
                    {featuredBlog.title}
                  </Link>
                </h3>

                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed line-clamp-3">
                  {featuredBlog.subtitle}
                </p>
              </div>

              <div className="pt-6 border-t border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={featuredBlog.authorAvatar}
                    alt={featuredBlog.authorName}
                    className="w-10 h-10 rounded-full object-cover border-2 border-indigo-500/50"
                  />
                  <div>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{featuredBlog.authorName}</p>
                    <p className="text-xs text-slate-400">Featured Author</p>
                  </div>
                </div>

                <Link
                  to={`/blog/${featuredBlog.id}`}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs flex items-center gap-2 shadow-md transition-all"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TRENDING POSTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 mb-8">
          <Flame className="w-6 h-6 text-rose-500" />
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Trending on Luminary</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingBlogs.map((blog, idx) => (
            <div key={blog.id} className="glass-card p-6 rounded-3xl relative flex flex-col justify-between group">
              <span className="text-5xl font-black text-slate-300 dark:text-slate-800 absolute top-4 right-4 group-hover:text-indigo-500/30 transition-colors pointer-events-none">
                0{idx + 1}
              </span>

              <div className="space-y-3 relative z-10">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-indigo-400">
                  {blog.category}
                </span>

                <h4 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-indigo-400 transition-colors line-clamp-2">
                  <Link to={`/blog/${blog.id}`}>{blog.title}</Link>
                </h4>
              </div>

              <div className="pt-4 mt-6 border-t border-slate-200/50 dark:border-slate-800/50 flex items-center justify-between text-xs text-slate-400">
                <span>{blog.authorName}</span>
                <span>{blog.readingTime}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORY EXPLORER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Browse by Category</h2>
            <p className="text-xs text-slate-400 mt-1">Discover articles tailored to your core technical domain</p>
          </div>
          <Link to="/categories" className="text-xs font-semibold text-indigo-400 hover:underline flex items-center gap-1">
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.name)}
              className={`p-5 rounded-2xl glass-panel text-left flex flex-col justify-between border transition-all ${
                activeCategory === cat.name
                  ? 'border-indigo-500 bg-indigo-500/10 shadow-indigo-500/10'
                  : 'hover:border-slate-700'
              }`}
            >
              <div className="p-3 rounded-xl bg-slate-800/60 w-fit text-indigo-400 mb-3">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">{cat.name}</h4>
                <p className="text-[11px] text-slate-400 mt-1">{cat.count || 4} Articles</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* LATEST BLOGS GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Latest Articles</h2>
          <Link to="/blogs" className="text-xs font-semibold text-indigo-400 hover:underline flex items-center gap-1">
            <span>Explore All ({blogs.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => <div key={i} className="h-80 glass-panel animate-pulse rounded-3xl" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBlogs.slice(0, 6).map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        )}
      </section>

    </div>
  );
};
