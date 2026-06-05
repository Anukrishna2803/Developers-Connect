import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMapPin, FiLink, FiTwitter, FiGithub, FiBookmark, FiArrowLeft, FiStar, FiGitBranch } from 'react-icons/fi';
import { getDeveloperProfile } from '../services/githubApi';
import { useBookmarks } from '../context/BookmarkContext';

const DeveloperProfile = () => {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const { toggleBookmark, isBookmarked } = useBookmarks();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getDeveloperProfile(id);
        setProfile(data);
      } catch (error) {
        console.error('Failed to fetch profile', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-dark-bg flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-dark-bg flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Developer not found</h2>
        <Link to="/developers" className="btn-primary">Back to Developers</Link>
      </div>
    );
  }

  const bookmarked = isBookmarked(profile.id);

  return (
    <div className="bg-slate-50 dark:bg-dark-bg min-h-screen py-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/developers" className="inline-flex items-center text-slate-500 hover:text-primary-600 mb-6 transition-colors">
          <FiArrowLeft className="mr-2" /> Back to Search
        </Link>

        {/* Profile Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-8 mb-8 relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-primary-600 to-primary-400 opacity-20 dark:opacity-10"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-8">
            <img 
              src={profile.avatar_url} 
              alt={profile.name || profile.login} 
              className="w-32 h-32 rounded-full border-4 border-white dark:border-dark-surface shadow-lg object-cover"
            />
            
            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                  {profile.name || profile.login}
                </h1>
                <button 
                  onClick={() => toggleBookmark(profile)}
                  className={`mt-4 md:mt-0 flex items-center px-4 py-2 rounded-full transition-colors ${bookmarked ? 'bg-primary-100 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400' : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'}`}
                >
                  <FiBookmark className={`mr-2 ${bookmarked ? 'fill-current' : ''}`} />
                  {bookmarked ? 'Bookmarked' : 'Save Profile'}
                </button>
              </div>
              
              <p className="text-lg text-primary-600 dark:text-primary-400 font-medium mb-4">
                @{profile.login}
              </p>
              
              <p className="text-slate-600 dark:text-slate-300 mb-6 max-w-2xl">
                {profile.bio || 'No bio provided.'}
              </p>
              
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm text-slate-500 dark:text-slate-400">
                {profile.location && (
                  <div className="flex items-center">
                    <FiMapPin className="mr-1.5" /> {profile.location}
                  </div>
                )}
                {profile.blog && (
                  <a href={profile.blog.startsWith('http') ? profile.blog : `https://${profile.blog}`} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-primary-600 transition-colors">
                    <FiLink className="mr-1.5" /> Website
                  </a>
                )}
                {profile.twitter_username && (
                  <a href={`https://twitter.com/${profile.twitter_username}`} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-primary-600 transition-colors">
                    <FiTwitter className="mr-1.5" /> @{profile.twitter_username}
                  </a>
                )}
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-slate-200 dark:border-dark-border">
            <div className="text-center">
              <span className="block text-2xl font-bold text-slate-900 dark:text-white">{profile.followers}</span>
              <span className="text-sm text-slate-500">Followers</span>
            </div>
            <div className="text-center">
              <span className="block text-2xl font-bold text-slate-900 dark:text-white">{profile.following}</span>
              <span className="text-sm text-slate-500">Following</span>
            </div>
            <div className="text-center">
              <span className="block text-2xl font-bold text-slate-900 dark:text-white">{profile.public_repos}</span>
              <span className="text-sm text-slate-500">Repositories</span>
            </div>
            <div className="text-center">
              <span className="block text-2xl font-bold text-slate-900 dark:text-white">{profile.public_gists}</span>
              <span className="text-sm text-slate-500">Gists</span>
            </div>
          </div>
        </motion.div>

        {/* Portfolio / Repos */}
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Top Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {profile.repos && profile.repos.length > 0 ? (
            profile.repos.map((repo) => (
              <motion.a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5 }}
                className="glass-panel p-6 flex flex-col h-full hover:border-primary-500 transition-colors block"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white truncate pr-4">
                    {repo.name}
                  </h3>
                  <FiGithub className="text-slate-400 flex-shrink-0" />
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 flex-grow mb-4 line-clamp-2">
                  {repo.description || 'No description provided.'}
                </p>
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mt-auto">
                  <div className="flex items-center space-x-4">
                    {repo.language && (
                      <span className="flex items-center">
                        <span className="w-2 h-2 rounded-full bg-primary-500 mr-1.5"></span>
                        {repo.language}
                      </span>
                    )}
                    <span className="flex items-center">
                      <FiStar className="mr-1" /> {repo.stargazers_count}
                    </span>
                    <span className="flex items-center">
                      <FiGitBranch className="mr-1" /> {repo.forks_count}
                    </span>
                  </div>
                </div>
              </motion.a>
            ))
          ) : (
            <p className="col-span-full text-slate-500 dark:text-slate-400">No public repositories found.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default DeveloperProfile;
