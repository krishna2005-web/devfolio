import React from 'react';
import type { GitHubRepo } from '../services/github';
import { Star, GitFork, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { Tilt } from 'react-tilt';

interface ProjectsProps {
  repos: GitHubRepo[];
}

export const Projects: React.FC<ProjectsProps> = ({ repos }) => {
  if (repos.length === 0) return null;

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-6 flex items-center gap-2">
        Top Projects
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {repos.map((repo, index) => (
          <motion.a
            key={repo.id}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + (index * 0.1) }}
            className="w-full h-full"
          >
            <Tilt options={{ max: 25, scale: 1.05, speed: 450 }} className="glass p-6 rounded-2xl group flex flex-col h-full hover:border-[var(--accent-color)] transition-colors duration-300">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-color)] transition-colors line-clamp-1">
                  {repo.name}
                </h3>
                <ExternalLink size={20} className="text-[var(--text-secondary)] opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              
              <p className="text-[var(--text-secondary)] text-sm mb-6 flex-grow line-clamp-3">
                {repo.description || 'No description provided.'}
              </p>
              
              <div className="flex items-center gap-4 text-sm text-[var(--text-secondary)] font-medium">
                {repo.language && (
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent-color)]"></span>
                    {repo.language}
                  </div>
                )}
                <div className="flex items-center gap-1.5">
                  <Star size={16} />
                  {repo.stargazers_count}
                </div>
                <div className="flex items-center gap-1.5">
                  <GitFork size={16} />
                  {repo.forks_count}
                </div>
              </div>
            </Tilt>
          </motion.a>
        ))}
      </div>
    </div>
  );
};
