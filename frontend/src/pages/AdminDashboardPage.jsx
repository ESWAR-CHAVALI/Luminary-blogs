import React, { useState, useEffect } from 'react';
import { blogService } from '../services/blogService';
import { useToast } from '../context/ToastContext';
import { GrowthLineChart, CategoryPieChart } from '../components/analytics/AnalyticsCharts';
import {
  ShieldCheck,
  Users,
  FileText,
  FolderTree,
  MessageSquare,
  Heart,
  Ban,
  CheckCircle,
  Plus,
  Trash2,
  Edit3,
  TrendingUp,
  X
} from 'lucide-react';

export const AdminDashboardPage = () => {
  const { showToast } = useToast();

  const [analytics, setAnalytics] = useState(null);
  const [usersList, setUsersList] = useState([]);
  const [categoriesList, setCategoriesList] = useState([]);
  const [loading, setLoading] = useState(true);

  // Category Modal State
  const [catModalOpen, setCatModalOpen] = useState(false);
  const [catName, setCatName] = useState('');
  const [catDescription, setCatDescription] = useState('');

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const [analyticsRes, usersRes, catRes] = await Promise.all([
        blogService.getAdminAnalytics(),
        blogService.getAdminUsers(),
        blogService.getCategories()
      ]);

      if (analyticsRes.success) setAnalytics(analyticsRes.data);
      if (usersRes.success) setUsersList(usersRes.data);
      if (catRes.success) setCategoriesList(catRes.data);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleToggleBan = async (userId, currentStatus) => {
    const nextStatus = currentStatus === 'banned' ? 'active' : 'banned';
    try {
      const res = await blogService.toggleBanUser(userId, nextStatus);
      if (res.success) {
        setUsersList(usersList.map(u => u.id === userId ? { ...u, status: nextStatus } : u));
        showToast(`User status updated to ${nextStatus}`, 'success');
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!confirm('Are you sure you want to permanently delete this user account?')) return;
    try {
      const res = await blogService.deleteAdminUser(userId);
      if (res.success) {
        setUsersList(usersList.filter(u => u.id !== userId));
        showToast('User account removed', 'success');
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleCreateCategory = async (e) => {
    e.preventDefault();
    if (!catName.trim()) return;

    try {
      const res = await blogService.createCategory({ name: catName.trim(), description: catDescription.trim() });
      if (res.success) {
        setCategoriesList([...categoriesList, res.data]);
        setCatName('');
        setCatDescription('');
        setCatModalOpen(false);
        showToast('Category created successfully!', 'success');
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleDeleteCategory = async (catId) => {
    if (!confirm('Delete this category?')) return;
    try {
      const res = await blogService.deleteCategory(catId);
      if (res.success) {
        setCategoriesList(categoriesList.filter(c => c.id !== catId));
        showToast('Category deleted', 'success');
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 space-y-6 animate-pulse">
        <div className="h-10 bg-slate-800 rounded w-1/3" />
        <div className="grid grid-cols-4 gap-4 h-32 bg-slate-800 rounded-3xl" />
      </div>
    );
  }

  const stats = analytics?.stats || {};

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Admin Title Banner */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Admin Control Panel</h1>
            <p className="text-xs text-slate-400">Global platform oversight, user moderation, categories, and metrics.</p>
          </div>
        </div>

        <button
          onClick={() => setCatModalOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md flex items-center gap-2 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>New Category</span>
        </button>
      </div>

      {/* Global Stat Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        
        <div className="glass-panel p-5 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">Total Users</span>
            <Users className="w-4 h-4 text-indigo-400" />
          </div>
          <p className="text-3xl font-extrabold text-slate-900 dark:text-white">{stats.totalUsers || 0}</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">Total Blogs</span>
            <FileText className="w-4 h-4 text-purple-400" />
          </div>
          <p className="text-3xl font-extrabold text-slate-900 dark:text-white">{stats.totalBlogs || 0}</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">Categories</span>
            <FolderTree className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-3xl font-extrabold text-slate-900 dark:text-white">{categoriesList.length}</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">Comments</span>
            <MessageSquare className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-3xl font-extrabold text-slate-900 dark:text-white">{stats.totalComments || 0}</p>
        </div>

        <div className="glass-panel p-5 rounded-2xl space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-semibold">Likes</span>
            <Heart className="w-4 h-4 text-rose-400" />
          </div>
          <p className="text-3xl font-extrabold text-slate-900 dark:text-white">{stats.totalLikes || 0}</p>
        </div>

      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Line Chart */}
        <div className="lg:col-span-7 glass-panel p-6 rounded-3xl space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-indigo-400" />
            <span>Monthly Growth & Page Views</span>
          </h3>
          <GrowthLineChart data={analytics?.monthlyPosts || []} />
        </div>

        {/* Category Pie Chart */}
        <div className="lg:col-span-5 glass-panel p-6 rounded-3xl space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FolderTree className="w-4 h-4 text-amber-400" />
            <span>Category Article Breakdown</span>
          </h3>
          <CategoryPieChart data={analytics?.categoryDistribution || []} />
        </div>

      </div>

      {/* User Management Section */}
      <div className="glass-panel p-6 rounded-3xl space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-indigo-400" />
            <span>User Management ({usersList.length})</span>
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-100 dark:bg-slate-900/80 text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="p-4">User</th>
                <th className="p-4">Role</th>
                <th className="p-4">Status</th>
                <th className="p-4">Joined Date</th>
                <th className="p-4 text-right">Moderation Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/50 dark:divide-slate-800/50">
              {usersList.map((usr) => (
                <tr key={usr.id} className="hover:bg-slate-500/5 transition-colors">
                  <td className="p-4 flex items-center gap-3">
                    <img src={usr.avatar} alt={usr.name} className="w-9 h-9 rounded-full object-cover border border-slate-700" />
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">{usr.name}</p>
                      <p className="text-xs text-slate-400">{usr.email}</p>
                    </div>
                  </td>

                  <td className="p-4">
                    <span className="px-2.5 py-0.5 text-[10px] font-extrabold uppercase rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                      {usr.role}
                    </span>
                  </td>

                  <td className="p-4">
                    <span className={`px-2.5 py-0.5 text-[10px] font-extrabold uppercase rounded-full ${
                      usr.status === 'banned' ? 'bg-rose-500/20 text-rose-400' : 'bg-emerald-500/20 text-emerald-400'
                    }`}>
                      {usr.status || 'active'}
                    </span>
                  </td>

                  <td className="p-4 text-xs text-slate-400">
                    {new Date(usr.createdAt).toLocaleDateString()}
                  </td>

                  <td className="p-4 text-right space-x-2">
                    <button
                      onClick={() => handleToggleBan(usr.id, usr.status)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                        usr.status === 'banned'
                          ? 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30'
                          : 'bg-rose-500/20 text-rose-400 hover:bg-rose-500/30'
                      }`}
                    >
                      {usr.status === 'banned' ? 'Unban User' : 'Ban User'}
                    </button>

                    <button
                      onClick={() => handleDeleteUser(usr.id)}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-600 text-slate-400 hover:text-white transition-colors"
                      title="Delete User"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Category Manager Section */}
      <div className="glass-panel p-6 rounded-3xl space-y-6">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <FolderTree className="w-5 h-5 text-amber-400" />
          <span>Category Directory Management ({categoriesList.length})</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categoriesList.map(cat => (
            <div key={cat.id} className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
              <div>
                <h4 className="text-base font-bold text-white">{cat.name}</h4>
                <p className="text-xs text-slate-400 mt-1 line-clamp-1">{cat.description || 'No description'}</p>
              </div>
              <button
                onClick={() => handleDeleteCategory(cat.id)}
                className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Create Category Modal */}
      {catModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="glass-panel w-full max-w-md rounded-3xl p-6 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-white">Create New Category</h3>
              <button onClick={() => setCatModalOpen(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCategory} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Category Name</label>
                <input
                  type="text"
                  required
                  value={catName}
                  onChange={(e) => setCatName(e.target.value)}
                  placeholder="e.g. Cloud Computing"
                  className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Description</label>
                <textarea
                  value={catDescription}
                  onChange={(e) => setCatDescription(e.target.value)}
                  placeholder="Kubernetes, Serverless architectures, AWS and Azure..."
                  rows={3}
                  className="w-full p-3 rounded-xl bg-slate-900 border border-slate-800 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-md"
              >
                Create Category
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
