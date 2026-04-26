import React, { useRef } from 'react';
import type { GitHubUser, GitHubRepo, LanguageStats } from '../services/github';
import { Hero } from './Hero';
import { Stats } from './Stats';
import { Skills } from './Skills';
import { Projects } from './Projects';
import { Contributions } from './Contributions';
import { Toolbar } from './Toolbar';
import { motion } from 'framer-motion';

interface PortfolioProps {
  user: GitHubUser;
  repos: GitHubRepo[];
  languages: LanguageStats;
  totalStars: number;
  onBack: () => void;
  isDark: boolean;
  toggleTheme: () => void;
}

export const Portfolio: React.FC<PortfolioProps> = ({ 
  user, repos, languages, totalStars, onBack, isDark, toggleTheme 
}) => {
  const portfolioRef = useRef<HTMLDivElement>(null);

  return (
    <div className="min-h-screen bg-transparent pb-20 relative">
      <Toolbar 
        onBack={onBack} 
        portfolioRef={portfolioRef} 
        isDark={isDark} 
        toggleTheme={toggleTheme} 
      />
      
      <motion.div 
        ref={portfolioRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto px-6 pt-32 relative z-10"
      >
        <Hero user={user} />
        <Stats user={user} totalStars={totalStars} />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          <div className="lg:col-span-1">
            <Skills languages={languages} />
          </div>
          <div className="lg:col-span-2">
            <Projects repos={repos} />
          </div>
        </div>
        
        <Contributions username={user.login} />
        
        <footer className="mt-20 py-8 text-center text-[var(--text-secondary)] border-t border-[var(--border-color)]">
          <p>Generated with DevFolio</p>
        </footer>
      </motion.div>
    </div>
  );
};
