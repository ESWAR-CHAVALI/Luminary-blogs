import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { blogService } from '../services/blogService';
import { BlogCard } from '../components/blog/BlogCard';
import {
  LayoutDashboard,
  FileText,
  Bookmark,
  Heart,
  Eye,
  Plus,
  PenSquare,
  Trash2,
  Settings,
  User,
  ShieldCheck
} from 'lucide-react';

export const UserDashboardPage = () => {
  const { user, isAuthor, isAdmin, updateProfile } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('blogs'); // 'blogs' | 'bookmarks' | 'settings'
  const [myBlogs, setMyBlogs] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Settings form states
  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [avatar, setAvatar] = useState(user?.avatar || '');

  const fetchData = async () => {
    setLoading(true);
    try {
      if (user) {
        const [blogsRes, bmRes] = await Promise.all([
          blogService.getBlogs({ authorId: user.id, status: 'all' }),
          blogService.getBookmarks()
        ]);
        if (blogsRes.success) setMyBlogs(blogsRes.data);
        if (bmRes.success) setBookmarks(bmRes.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user]);

  const handleDeleteBlog = async (blogId) => {
    if (!confirm('Are you sure you want to delete this blog post?')) return;
    try {
      const res = await blogService.deleteBlog(blogId);
      if (res.success) {
        setMyBlogs(myBlogs.filter(b => b.id !== blogId));
        showToast('Blog post deleted', 'success');
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleUpdateSettings = async (e) => {
    e.preventDefault();
    try {
      const res = await updateProfile({ name, bio, avatar });
      if (res.success) {
        showToast('Profile updated successfully!', 'success');
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const totalViews = myBlogs.reduce((acc, b) => acc + (b.viewsCount || 0), 0);
  const totalLikes = myBlogs.reduce((acc, b) => acc + (b.likesCount || 0), 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Profile Banner */}
      <div className="glass-panel p-8 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-6 border border-indigo-500/20">
        <div className="flex items-center gap-5">
          <img
            src={user?.avatar}
            alt={user?.name}
            className="w-20 h-20 rounded-full object-cover border-4 border-indigo-500/40 shadow-xl"
          />
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">{user?.name}</h1>
              <span className="px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/30">
                {user?.role}
              </span>
            </div>
            <p className="text-xs text-slate-400">{user?.email}</p>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-xl line-clamp-1">{user?.bio || 'No bio specified.'}</p>
          </div>
        </div>

        {isAuthor && (
          <Link
            to="/create"
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-sm shadow-lg shadow-indigo-500/25 flex items-center gap-2 transition-all self-start md:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Article</span>
          </Link>
        )}
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-panel p-5 rounded-2xl flex items-center gap-4">
          <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{myBlogs.length}</p>
            <p className="text-xs text-slate-400">My Posts</p>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl flex items-center gap-4">
          <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400">
            <Eye className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{totalViews}</p>
            <p className="text-xs text-slate-400">Total Views</p>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl flex items-center gap-4">
          <div className="p-3 rounded-xl bg-rose-500/10 text-rose-400">
            <Heart className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{totalLikes}</p>
            <p className="text-xs text-slate-400">Total Likes</p>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl flex items-center gap-4">
          <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400">
            <Bookmark className="w-6 h-6" />
          </div>
          <div>
            <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{bookmarks.length}</p>
            <p className="text-xs text-slate-400">Bookmarks Saved</p>
          </div>
        </div>
      </div>

      {/* Tabs Control */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('blogs')}
          className={`px-4 py-2 text-sm font-bold rounded-xl flex items-center gap-2 transition-colors ${
            activeTab === 'blogs'
              ? 'bg-indigo-600 text-white'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>My Articles ({myBlogs.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('bookmarks')}
          className={`px-4 py-2 text-sm font-bold rounded-xl flex items-center gap-2 transition-colors ${
            activeTab === 'bookmarks'
              ? 'bg-indigo-600 text-white'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Bookmark className="w-4 h-4" />
          <span>Saved Bookmarks ({bookmarks.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('settings')}
          className={`px-4 py-2 text-sm font-bold rounded-xl flex items-center gap-2 transition-colors ${
            activeTab === 'settings'
              ? 'bg-indigo-600 text-white'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>Account Settings</span>
        </button>
      </div>

      {/* TAB CONTENT: MY BLOGS */}
      {activeTab === 'blogs' && (
        <div className="glass-panel rounded-3xl overflow-hidden">
          {myBlogs.length === 0 ? (
            <div className="p-12 text-center space-y-4">
              <p className="text-slate-400 font-medium">You haven't authored any blog posts yet.</p>
              {isAuthor && (
                <Link
                  to="/create"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-bold shadow-md"
                >
                  <Plus className="w-4 h-4" />
                  <span>Write First Article</span>
                </Link>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-100 dark:bg-slate-900/80 text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="p-4">Article</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Views</th>
                    <th className="p-4">Likes</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/50 dark:divide-slate-800/50">
                  {myBlogs.map((blog) => (
                    <tr key={blog.id} className="hover:bg-slate-500/5 transition-colors">
                      <td className="p-4 max-w-xs">
                        <Link to={`/blog/${blog.id}`} className="font-bold text-slate-900 dark:text-white hover:text-indigo-400 line-clamp-1">
                          {blog.title}
                        </Link>
                        <span className="text-[11px] text-slate-400">{new Date(blog.createdAt).toLocaleDateString()}</span>
                      </td>

                      <td className="p-4">
                        <span className="px-2.5 py-0.5 text-[11px] font-bold rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                          {blog.category}
                        </span>
                      </td>

                      <td className="p-4">
                        <span className={`px-2 py-0.5 text-[10px] font-extrabold uppercase rounded-full ${
                          blog.status === 'published' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                        }`}>
                          {blog.status}
                        </span>
                      </td>

                      <td className="p-4 font-semibold text-slate-300">{blog.viewsCount || 0}</td>
                      <td className="p-4 font-semibold text-slate-300">{blog.likesCount || 0}</td>

                      <td className="p-4 text-right space-x-2">
                        <Link
                          to={`/edit/${blog.id}`}
                          className="p-2 inline-flex rounded-lg bg-slate-800 hover:bg-indigo-600 text-slate-300 hover:text-white transition-colors"
                          title="Edit Article"
                        >
                          <PenSquare className="w-4 h-4" />
                        </Link>

                        <button
                          onClick={() => handleDeleteBlog(blog.id)}
                          className="p-2 inline-flex rounded-lg bg-slate-800 hover:bg-rose-600 text-slate-300 hover:text-white transition-colors"
                          title="Delete Article"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB CONTENT: BOOKMARKS */}
      {activeTab === 'bookmarks' && (
        <div>
          {bookmarks.length === 0 ? (
            <div className="p-12 glass-panel text-center rounded-3xl text-slate-400">
              <p>No saved bookmarks found. Click the bookmark icon on any article to save it for offline reading.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bookmarks.map(blog => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB CONTENT: SETTINGS */}
      {activeTab === 'settings' && (
        <div className="glass-panel p-8 rounded-3xl max-w-2xl space-y-6">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Profile & Preferences</h3>

          <form onSubmit={handleUpdateSettings} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-sm text-slate-900 dark:text-white"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Avatar Image URL</label>
              <input
                type="url"
                value={avatar}
                onChange={(e) => setAvatar(e.target.value)}
                className="w-full p-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-sm text-slate-900 dark:text-white"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Bio</label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
                className="w-full p-3 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-sm text-slate-900 dark:text-white"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md transition-all"
            >
              Save Profile Changes
            </button>
          </form>
        </div>
      )}

    </div>
  );
};
