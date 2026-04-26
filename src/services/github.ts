import axios from 'axios';

const GITHUB_API_BASE = 'https://api.github.com';

export interface GitHubUser {
  login: string;
  avatar_url: string;
  name: string;
  company: string;
  blog: string;
  location: string;
  bio: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  html_url: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string;
  stargazers_count: number;
  watchers_count: number;
  language: string;
  forks_count: number;
  updated_at: string;
  homepage: string;
}

export interface LanguageStats {
  [language: string]: number;
}

export const fetchUserProfile = async (username: string): Promise<GitHubUser> => {
  const response = await axios.get(`${GITHUB_API_BASE}/users/${username}`);
  return response.data;
};

export const fetchUserRepos = async (username: string): Promise<GitHubRepo[]> => {
  // Fetch up to 100 repos, sorted by pushed to get recent active ones, or we can just fetch all and sort by stars locally
  const response = await axios.get(`${GITHUB_API_BASE}/users/${username}/repos?per_page=100&sort=pushed`);
  return response.data;
};

export const aggregateLanguages = (repos: GitHubRepo[]): LanguageStats => {
  const stats: LanguageStats = {};
  repos.forEach((repo) => {
    if (repo.language) {
      stats[repo.language] = (stats[repo.language] || 0) + 1;
    }
  });
  return stats;
};

export const getTopRepos = (repos: GitHubRepo[], limit: number = 6): GitHubRepo[] => {
  return [...repos]
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, limit);
};
