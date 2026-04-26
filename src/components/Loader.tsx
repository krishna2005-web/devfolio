import React from 'react';
import { motion } from 'framer-motion';

export const Loader: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-transparent relative z-50">
      <div className="relative">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="w-24 h-24 border-2 border-[var(--accent-color)] border-t-transparent rounded-full shadow-[0_0_20px_var(--glow-color)]"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          className="absolute inset-2 border-2 border-purple-500 border-b-transparent rounded-full opacity-50"
        />
      </div>
      <motion.h2
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="text-2xl font-black mt-8 tracking-widest uppercase"
      >
        <span className="text-gradient">Initializing</span>
      </motion.h2>
      <p className="text-[var(--text-secondary)] mt-3 font-medium animate-pulse tracking-wide">Syncing with GitHub Data-Stream...</p>
    </div>
  );
};
