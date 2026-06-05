import React from 'react';
import { motion } from 'framer-motion';

const SkeletonCard = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="glass-panel p-6 animate-pulse"
    >
      <div className="flex items-start space-x-4">
        <div className="w-16 h-16 rounded-full bg-slate-200 dark:bg-slate-700" />
        <div className="flex-1 space-y-3 py-1">
          <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4" />
          <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/2" />
        </div>
      </div>
      <div className="mt-6 space-y-3">
        <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded" />
        <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-5/6" />
      </div>
      <div className="mt-6 flex justify-between">
        <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-24" />
        <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-8" />
      </div>
    </motion.div>
  );
};

export default SkeletonCard;
