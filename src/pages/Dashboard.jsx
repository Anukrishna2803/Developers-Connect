import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useBookmarks } from '../context/BookmarkContext';
import DeveloperCard from '../components/DeveloperCard';
import { FiTrendingUp, FiUsers, FiEye, FiActivity } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuth();
  const { bookmarks } = useBookmarks();

  return (
    <div className="bg-slate-50 dark:bg-dark-bg min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
              Welcome back, {user?.name || 'Developer'}
            </h1>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              Here is what's happening with your network today.
            </p>
          </div>
          <Link to="/settings" className="mt-4 md:mt-0 btn-secondary">
            Edit Profile
          </Link>
        </div>

        {/* Analytics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { title: 'Profile Views', value: '1,245', icon: FiEye, trend: '+12%' },
            { title: 'Network Connections', value: '342', icon: FiUsers, trend: '+5%' },
            { title: 'Saved Profiles', value: bookmarks.length, icon: FiActivity, trend: '+2' },
            { title: 'Search Appearances', value: '89', icon: FiTrendingUp, trend: '+18%' },
          ].map((stat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-panel p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400">
                  <stat.icon className="text-xl" />
                </div>
                <span className="text-sm font-medium text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-full">
                  {stat.trend}
                </span>
              </div>
              <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">{stat.title}</h3>
              <p className="text-3xl font-bold text-slate-900 dark:text-white mt-1">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Saved Profiles Section */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Saved Profiles</h2>
            <Link to="/developers" className="text-primary-600 hover:text-primary-500 font-medium text-sm">
              Discover more &rarr;
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {bookmarks.length > 0 ? (
              bookmarks.map((dev) => (
                <DeveloperCard key={dev.id} developer={dev} />
              ))
            ) : (
              <div className="col-span-full glass-panel p-12 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 mb-4">
                  <FiUsers className="text-2xl" />
                </div>
                <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">No saved profiles yet</h3>
                <p className="text-slate-500 dark:text-slate-400 mb-6">Start exploring developers to build your network.</p>
                <Link to="/developers" className="btn-primary">
                  Explore Developers
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
