import React from 'react';

export const LoadingSkeleton: React.FC = () => {
  return (
    <div id="weather-loading-skeleton" className="space-y-6 animate-pulse">
      {/* Current Weather Skeleton */}
      <div className="p-6 md:p-8 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-6">
        <div className="flex justify-between items-start">
          <div className="space-y-2">
            <div className="h-4 w-28 bg-slate-800 rounded-lg" />
            <div className="h-8 w-56 bg-slate-800 rounded-lg" />
            <div className="h-3 w-40 bg-slate-800 rounded-lg" />
          </div>
          <div className="h-9 w-24 bg-slate-800 rounded-xl" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-slate-800 rounded-2xl shrink-0" />
            <div className="space-y-2">
              <div className="h-14 w-32 bg-slate-800 rounded-xl" />
              <div className="h-4 w-24 bg-slate-800 rounded-lg" />
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <div className="h-16 w-32 bg-slate-800 rounded-xl" />
            <div className="h-16 w-32 bg-slate-800 rounded-xl" />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-800">
          <div className="h-16 bg-slate-800/60 rounded-xl" />
          <div className="h-16 bg-slate-800/60 rounded-xl" />
          <div className="h-16 bg-slate-800/60 rounded-xl" />
          <div className="h-16 bg-slate-800/60 rounded-xl" />
        </div>
      </div>

      {/* 7-Day Forecast Skeleton */}
      <div className="space-y-3">
        <div className="h-6 w-48 bg-slate-800 rounded-lg" />
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="h-44 bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-3">
              <div className="h-4 w-16 bg-slate-800 rounded" />
              <div className="w-10 h-10 mx-auto bg-slate-800 rounded-xl" />
              <div className="h-3 w-12 mx-auto bg-slate-800 rounded" />
              <div className="h-4 w-full bg-slate-800 rounded" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
