import React from 'react';

export const BlogCardSkeleton = () => {
  return (
    <div className="glass-card rounded-3xl p-4 space-y-4 animate-pulse">
      <div className="w-full aspect-[16/9] bg-slate-200 dark:bg-slate-800 rounded-2xl" />
      <div className="space-y-2">
        <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/3" />
        <div className="h-6 bg-slate-200 dark:bg-slate-800 rounded w-3/4" />
        <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-full" />
      </div>
      <div className="flex items-center justify-between pt-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800" />
          <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded w-20" />
        </div>
        <div className="w-12 h-4 bg-slate-200 dark:bg-slate-800 rounded" />
      </div>
    </div>
  );
};

export const TableSkeleton = () => {
  return (
    <div className="space-y-3 animate-pulse">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="h-12 bg-slate-200 dark:bg-slate-800/60 rounded-xl" />
      ))}
    </div>
  );
};
