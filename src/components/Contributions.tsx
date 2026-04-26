import React from 'react';
import { GitHubCalendar } from 'react-github-calendar';
import { motion } from 'framer-motion';
import { Tilt } from 'react-tilt';

interface ContributionsProps {
  username: string;
}

export const Contributions: React.FC<ContributionsProps> = ({ username }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 }}
      className="mt-8"
    >
      <Tilt options={{ max: 15, scale: 1, speed: 450 }} className="glass p-8 rounded-3xl overflow-x-auto border border-[var(--border-color)]">
        <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-6">
          GitHub Contributions
        </h2>
        <div className="flex justify-center min-w-max">
          <GitHubCalendar 
            username={username} 
            blockSize={14}
            blockMargin={5}
            colorScheme="dark"
          />
        </div>
      </Tilt>
    </motion.div>
  );
};
