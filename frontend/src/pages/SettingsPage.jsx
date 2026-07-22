import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Settings, Moon, Sun, Shield, Bell } from 'lucide-react';

export const SettingsPage = () => {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">Preferences & Settings</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Customize your Luminary Blogs workspace appearance and options.</p>
      </div>

      <div className="glass-panel p-8 rounded-3xl space-y-6">
        
        {/* Dark Mode Preference */}
        <div className="flex items-center justify-between py-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              {theme === 'dark' ? <Moon className="w-5 h-5 text-indigo-400" /> : <Sun className="w-5 h-5 text-amber-500" />}
              <span>Interface Theme Mode</span>
            </h4>
            <p className="text-xs text-slate-400 mt-1">Switch between dark glassmorphism and light mode theme.</p>
          </div>
          <button
            onClick={toggleTheme}
            className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-semibold text-xs shadow-md"
          >
            Switch to {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </div>

        {/* Email Notification Preference */}
        <div className="flex items-center justify-between py-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Bell className="w-5 h-5 text-purple-400" />
              <span>Weekly Email Digests</span>
            </h4>
            <p className="text-xs text-slate-400 mt-1">Receive curated highlights of top published articles.</p>
          </div>
          <input type="checkbox" defaultChecked className="w-5 h-5 rounded text-indigo-600" />
        </div>

      </div>
    </div>
  );
};
