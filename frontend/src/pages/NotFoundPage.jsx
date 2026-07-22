import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowLeft } from 'lucide-react';

export const NotFoundPage = () => {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 text-center">
      <div className="glass-panel p-12 rounded-3xl max-w-md space-y-6">
        <div className="p-4 rounded-full bg-indigo-500/10 text-indigo-400 w-fit mx-auto">
          <Compass className="w-12 h-12 animate-spin-slow" />
        </div>

        <div className="space-y-2">
          <h1 className="text-6xl font-black text-slate-900 dark:text-white">404</h1>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Page Not Found</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            The page or article you are looking for has been moved or doesn't exist.
          </p>
        </div>

        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm shadow-md transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return Home</span>
        </Link>
      </div>
    </div>
  );
};
