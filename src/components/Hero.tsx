import React from 'react';
import type { GitHubUser } from '../services/github';
import { MapPin, Link as LinkIcon, Building2, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeroProps {
  user: GitHubUser;
}

export const Hero: React.FC<HeroProps> = ({ user }) => {
  const joinDate = new Date(user.created_at).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass p-8 rounded-3xl relative overflow-hidden min-h-[400px] flex items-center border border-[var(--border-color)]"
    >
      <div className="flex flex-col md:flex-row items-center w-full relative z-10 gap-8">
        <div className="flex-1 text-center md:text-left order-2 md:order-1">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-6">
            <div>
              <h1 className="text-4xl md:text-7xl font-bold mb-2 tracking-tight">
                <span className="text-gradient drop-shadow-sm">{user.name || user.login}</span>
              </h1>
              <a
                href={user.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent-color)] hover:text-white transition-colors font-medium text-xl inline-block drop-shadow-[0_0_10px_var(--glow-color)]"
              >
                @{user.login}
              </a>
            </div>
          </div>
          
          {user.bio && (
            <p className="text-[var(--text-secondary)] text-lg mb-6 max-w-2xl leading-relaxed">
              {user.bio}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-[var(--text-secondary)]">
            {user.location && (
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg-tertiary)] border border-[var(--border-color)]">
                <MapPin size={14} className="text-[var(--accent-color)]" />
                <span>{user.location}</span>
              </div>
            )}
            {user.company && (
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg-tertiary)] border border-[var(--border-color)]">
                <Building2 size={14} className="text-[var(--accent-color)]" />
                <span>{user.company}</span>
              </div>
            )}
            {user.blog && (
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg-tertiary)] border border-[var(--border-color)]">
                <LinkIcon size={14} className="text-[var(--accent-color)]" />
                <a href={user.blog.startsWith('http') ? user.blog : `https://${user.blog}`} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent-color)] transition-colors">
                  {user.blog.replace(/^https?:\/\//, '')}
                </a>
              </div>
            )}
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg-tertiary)] border border-[var(--border-color)]">
              <Calendar size={14} className="text-[var(--accent-color)]" />
              <span>Joined {joinDate}</span>
            </div>
          </div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 w-full h-[400px] md:h-[550px] order-1 md:order-2 relative flex justify-center items-end overflow-hidden"
        >
          {/* Decorative cyberpunk glow behind the image */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-[var(--accent-color)] opacity-30 blur-[150px] rounded-full z-0 pointer-events-none transform scale-110"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[var(--accent-color)] opacity-10 blur-[80px] rounded-full z-0 pointer-events-none animate-pulse"></div>
          
          {/* Large profile photo that blends into background */}
          <img 
            src={user.avatar_url} 
            alt={user.name || user.login}
            className="relative z-10 w-[320px] md:w-[420px] h-auto max-h-[500px] object-cover object-top drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            style={{
              maskImage: 'linear-gradient(to bottom, black 60%, transparent 98%), linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 60%, transparent 98%), linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)',
              maskComposite: 'intersect',
              WebkitMaskComposite: 'destination-in',
            }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
};
