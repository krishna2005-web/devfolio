import React from 'react';
import type { GitHubUser } from '../services/github';
import { Users, UserPlus, BookMarked, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { Tilt } from 'react-tilt';

interface StatsProps {
  user: GitHubUser;
  totalStars: number;
}

export const Stats: React.FC<StatsProps> = ({ user, totalStars }) => {
  const statItems = [
    { label: 'Followers', value: user.followers, icon: Users, color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.1)' },
    { label: 'Following', value: user.following, icon: UserPlus, color: '#a855f7', bg: 'rgba(168, 85, 247, 0.1)' },
    { label: 'Repositories', value: user.public_repos, icon: BookMarked, color: '#10b981', bg: 'rgba(16, 185, 129, 0.1)' },
    { label: 'Total Stars', value: totalStars, icon: Star, color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.1)' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-8">
      {statItems.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 * index }}
          className="w-full"
        >
          <Tilt options={{ max: 45, scale: 1, speed: 450 }} className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center h-full border border-[var(--border-color)]">
            <div className="w-12 h-12 rounded-full flex items-center justify-center mb-3" style={{ backgroundColor: stat.bg }}>
              <stat.icon style={{ color: stat.color }} size={24} />
            </div>
            <h3 className="text-3xl font-bold text-[var(--text-primary)] mb-1">
              {stat.value.toLocaleString()}
            </h3>
            <p className="text-sm font-medium text-[var(--text-secondary)] uppercase tracking-wider">
              {stat.label}
            </p>
          </Tilt>
        </motion.div>
      ))}
    </div>
  );
};
