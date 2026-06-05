import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiMapPin, FiUsers, FiBookmark, FiFolder } from 'react-icons/fi';
import { useBookmarks } from '../context/BookmarkContext';

const DeveloperCard = ({ developer }) => {
  const { toggleBookmark, isBookmarked } = useBookmarks();
  const bookmarked = isBookmarked(developer.id);

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="glass-panel p-6 flex flex-col h-full"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-4">
          <img 
            src={developer.avatar_url} 
            alt={developer.login} 
            className="w-16 h-16 rounded-full border-2 border-primary-100 dark:border-primary-900 object-cover"
          />
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white line-clamp-1">
              {developer.name || developer.login}
            </h3>
            <p className="text-sm text-primary-600 dark:text-primary-400 font-medium">
              @{developer.login}
            </p>
          </div>
        </div>
        <button 
          onClick={() => toggleBookmark(developer)}
          className={`p-2 rounded-full transition-colors ${bookmarked ? 'bg-primary-100 text-primary-600 dark:bg-primary-900/30 dark:text-primary-400' : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
          aria-label="Toggle Bookmark"
        >
          <FiBookmark className={bookmarked ? 'fill-current' : ''} />
        </button>
      </div>

      <p className="mt-4 text-sm text-slate-600 dark:text-slate-300 line-clamp-2 flex-grow">
        {developer.bio || 'Passionate developer building awesome things.'}
      </p>

      <div className="mt-4 flex items-center space-x-4 text-xs text-slate-500 dark:text-slate-400">
        {developer.location && (
          <div className="flex items-center">
            <FiMapPin className="mr-1" />
            <span className="truncate max-w-[100px]">{developer.location}</span>
          </div>
        )}
        <div className="flex items-center">
          <FiUsers className="mr-1" />
          <span>{developer.followers}</span>
        </div>
        <div className="flex items-center">
          <FiFolder className="mr-1" />
          <span>{developer.public_repos}</span>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">
        {developer.language && (
          <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
            {developer.language}
          </span>
        )}
        <Link 
          to={`/developers/${developer.login}`}
          className="btn-primary py-1.5 px-4 text-sm ml-auto"
        >
          View Profile
        </Link>
      </div>
    </motion.div>
  );
};

export default DeveloperCard;
