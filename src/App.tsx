import { useState, useEffect } from 'react';
import { SearchSection } from './components/SearchSection';
import { Portfolio } from './components/Portfolio';
import { Loader } from './components/Loader';
import type { 
  GitHubUser, 
  GitHubRepo, 
  LanguageStats 
} from './services/github';
import { fetchUserProfile, fetchUserRepos, aggregateLanguages, getTopRepos } from './services/github';
import { motion, AnimatePresence } from 'framer-motion';
import { StarsCanvas } from './components/canvas/Stars';

function App() {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [languages, setLanguages] = useState<LanguageStats>({});
  const [totalStars, setTotalStars] = useState<number>(0);
  const [isDark, setIsDark] = useState<boolean>(true);

  useEffect(() => {
    // Check if there's a username in the URL hash (e.g., #torvalds)
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      handleSearch(hash);
    }
  }, []);

  useEffect(() => {
    // Sync theme with document class
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const handleSearch = async (searchUsername: string) => {
    setLoading(true);
    setError(null);
    window.location.hash = searchUsername;

    try {
      // Check local cache first
      const cachedData = localStorage.getItem(`devfolio_${searchUsername}`);
      const cacheTimestamp = localStorage.getItem(`devfolio_${searchUsername}_time`);
      
      const isCacheValid = cacheTimestamp && (Date.now() - parseInt(cacheTimestamp) < 1000 * 60 * 60); // 1 hour cache
      
      if (cachedData && isCacheValid) {
        const parsedData = JSON.parse(cachedData);
        setUser(parsedData.user);
        setRepos(parsedData.repos);
        setLanguages(parsedData.languages);
        setTotalStars(parsedData.totalStars);
        setLoading(false);
        return;
      }

      const userProfile = await fetchUserProfile(searchUsername);
      const userRepos = await fetchUserRepos(searchUsername);
      
      const aggregatedLangs = aggregateLanguages(userRepos);
      const topRepos = getTopRepos(userRepos, 6);
      
      const stars = userRepos.reduce((acc, repo) => acc + repo.stargazers_count, 0);

      setUser(userProfile);
      setRepos(topRepos);
      setLanguages(aggregatedLangs);
      setTotalStars(stars);
      
      // Save to cache
      const dataToCache = {
        user: userProfile,
        repos: topRepos,
        languages: aggregatedLangs,
        totalStars: stars
      };
      
      localStorage.setItem(`devfolio_${searchUsername}`, JSON.stringify(dataToCache));
      localStorage.setItem(`devfolio_${searchUsername}_time`, Date.now().toString());

    } catch (err: any) {
      console.error(err);
      if (err.response && err.response.status === 404) {
        setError("User not found. Please check the username and try again.");
      } else if (err.response && err.response.status === 403) {
        setError("API rate limit exceeded. Please try again later.");
      } else {
        setError("An error occurred while fetching data.");
      }
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    setUser(null);
    window.location.hash = '';
  };

  return (
    <div className="relative z-0 bg-[var(--bg-primary)]">
      <AnimatePresence mode="wait">
        {user ? (
          <motion.div
            key="portfolio"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Portfolio 
              user={user} 
              repos={repos} 
              languages={languages} 
              totalStars={totalStars}
              onBack={handleBack}
              isDark={isDark}
              toggleTheme={() => setIsDark(!isDark)}
            />
          </motion.div>
        ) : loading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Loader />
          </motion.div>
        ) : (
          <motion.div
            key="search"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-10"
          >
            <SearchSection onSearch={handleSearch} isLoading={loading} />
            
            {error && (
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-red-500/10 border border-red-500 text-red-500 px-6 py-3 rounded-xl shadow-lg z-50 backdrop-blur-md"
              >
                {error}
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
      <StarsCanvas />
    </div>
  );
}

export default App;
