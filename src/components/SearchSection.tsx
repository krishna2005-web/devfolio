import React, { useState } from 'react';
import { Search, User } from 'lucide-react';
import { motion } from 'framer-motion';

interface SearchSectionProps {
  onSearch: (username: string) => void;
  isLoading: boolean;
}

export const SearchSection: React.FC<SearchSectionProps> = ({ onSearch, isLoading }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      onSearch(input.trim());
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-transparent relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-xl z-10"
      >
        <div className="text-center mb-10">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="inline-flex items-center justify-center w-20 h-20 rounded-3xl glass border border-[var(--card-border)] mb-6 shadow-xl relative"
          >
            <div className="absolute inset-0 bg-[var(--accent-color)] opacity-20 blur-xl rounded-full"></div>
            <User size={40} className="text-[var(--accent-color)] relative z-10" />
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tight drop-shadow-lg">
            <span className="text-gradient">DevFolio</span>
          </h1>
          <p className="text-[var(--text-secondary)] text-xl font-medium">
            Generate a stunning 3D portfolio in seconds.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-[#00f0ff] to-[#9333ea] rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative flex items-center">
            <Search className="absolute left-5 text-[var(--text-secondary)]" size={24} />
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter GitHub username..."
              className="w-full py-6 pl-14 pr-40 rounded-3xl glass text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)] shadow-2xl transition-all text-xl placeholder:text-[var(--text-secondary)] border border-[var(--border-color)]"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="absolute right-3 px-8 py-3 bg-[var(--accent-color)] hover:bg-[var(--accent-hover)] text-white font-bold rounded-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(0,240,255,0.3)] active:scale-95"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  <span>Generating</span>
                </div>
              ) : 'Generate'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
