import React from 'react';
import type { LanguageStats } from '../services/github';
import { motion } from 'framer-motion';
import { Tilt } from 'react-tilt';

interface SkillsProps {
  languages: LanguageStats;
}

const colorMap: Record<string, string> = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  Java: '#b07219',
  'C++': '#f34b7d',
  C: '#555555',
  'C#': '#178600',
  PHP: '#4F5D95',
  Ruby: '#701516',
  Go: '#00ADD8',
  Rust: '#dea584',
  Swift: '#F05138',
  Kotlin: '#A97BFF',
  Dart: '#00B4AB',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Vue: '#41b883',
  Shell: '#89e051',
  Jupyter: '#DA5B0B'
};

export const Skills: React.FC<SkillsProps> = ({ languages }) => {
  const total = Object.values(languages).reduce((acc, curr) => acc + curr, 0);
  
  // Sort by count and take top 10
  const sortedLanguages = Object.entries(languages)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10);

  if (sortedLanguages.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="mt-8"
    >
      <Tilt options={{ max: 25, scale: 1, speed: 450 }} className="glass p-8 rounded-3xl border border-[var(--border-color)]">
        <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-6 flex items-center gap-2">
          Top Languages
        </h2>
      
      <div className="flex flex-wrap gap-3">
        {sortedLanguages.map(([lang, count], index) => {
          const percentage = ((count / total) * 100).toFixed(1);
          const color = colorMap[lang] || '#8b949e';
          
          return (
            <motion.div
              key={lang}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + (index * 0.05) }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--bg-tertiary)] border border-[var(--border-color)] hover:border-[var(--accent-color)] transition-colors"
            >
              <span 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: color }}
              />
              <span className="font-medium text-[var(--text-primary)]">{lang}</span>
              <span className="text-sm text-[var(--text-secondary)]">{percentage}%</span>
            </motion.div>
          );
        })}
        </div>
      </Tilt>
    </motion.div>
  );
};
