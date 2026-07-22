import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Sparkles, Mail, Lock, LogIn, Chrome, Shield, Feather, UserCheck } from 'lucide-react';

export const LoginPage = () => {
  const { login, googleLogin } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await login(email, password);
      if (res.success) {
        showToast(`Welcome back, ${res.user.name}!`, 'success');
        navigate('/dashboard');
      }
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const fillDemoAccount = (demoEmail, demoPassword) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
  };

  const handleGoogleSignIn = async () => {
    try {
      const mockGoogleUser = {
        email: 'google.user@luminary.com',
        name: 'Google Pioneer',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=400',
        googleId: 'google_123456789'
      };
      const res = await googleLogin(mockGoogleUser);
      if (res.success) {
        showToast(`Google Sign-In successful! Welcome ${res.user.name}`, 'success');
        navigate('/dashboard');
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex p-3 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-xl shadow-indigo-500/20 mb-2">
            <Sparkles className="w-6 h-6" />
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Welcome Back</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Sign in to your Luminary Blogs account</p>
        </div>

        {/* Quick Demo Credentials Panel */}
        <div className="glass-panel p-4 rounded-2xl border border-indigo-500/30 space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-400 text-center">⚡ Quick Demo Login Presets</p>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => fillDemoAccount('admin@luminary.com', 'Password123!')}
              className="px-2 py-1.5 rounded-xl bg-slate-800 hover:bg-indigo-600 text-white text-[11px] font-semibold flex items-center justify-center gap-1 transition-colors"
            >
              <Shield className="w-3 h-3 text-amber-400" />
              <span>Admin</span>
            </button>
            <button
              onClick={() => fillDemoAccount('author@luminary.com', 'Password123!')}
              className="px-2 py-1.5 rounded-xl bg-slate-800 hover:bg-indigo-600 text-white text-[11px] font-semibold flex items-center justify-center gap-1 transition-colors"
            >
              <Feather className="w-3 h-3 text-indigo-400" />
              <span>Author</span>
            </button>
            <button
              onClick={() => fillDemoAccount('reader@luminary.com', 'Password123!')}
              className="px-2 py-1.5 rounded-xl bg-slate-800 hover:bg-indigo-600 text-white text-[11px] font-semibold flex items-center justify-center gap-1 transition-colors"
            >
              <UserCheck className="w-3 h-3 text-emerald-400" />
              <span>Reader</span>
            </button>
          </div>
        </div>

        {/* Main Login Card */}
        <div className="glass-panel rounded-3xl p-8 shadow-2xl space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Email Field */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">Password</label>
                <Link to="/forgot-password" className="text-xs text-indigo-500 hover:underline">Forgot?</Link>
              </div>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-sm shadow-lg shadow-indigo-500/25 transition-all flex items-center justify-center gap-2"
            >
              <LogIn className="w-4 h-4" />
              <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
            </button>
          </form>

          <div className="relative flex items-center justify-center my-4">
            <div className="border-t border-slate-300 dark:border-slate-800 w-full" />
            <span className="bg-slate-900 px-3 text-xs text-slate-500 uppercase font-semibold absolute">Or continue with</span>
          </div>

          <button
            onClick={handleGoogleSignIn}
            className="w-full py-2.5 rounded-xl border border-slate-300 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-900 font-semibold text-sm text-slate-800 dark:text-slate-200 flex items-center justify-center gap-3 transition-colors"
          >
            <Chrome className="w-5 h-5 text-indigo-400" />
            <span>Sign in with Google</span>
          </button>
        </div>

        <p className="text-center text-xs text-slate-500">
          Don't have an account?{' '}
          <Link to="/signup" className="text-indigo-500 font-semibold hover:underline">
            Create free account
          </Link>
        </p>

      </div>
    </div>
  );
};
