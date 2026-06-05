import React, { useState, useEffect, useCallback } from 'react';
import { FiSearch, FiFilter } from 'react-icons/fi';
import DeveloperCard from '../components/DeveloperCard';
import SkeletonCard from '../components/SkeletonCard';
import { getDevelopers } from '../services/githubApi';

const Developers = () => {
  const [developers, setDevelopers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [language, setLanguage] = useState('');
  const [location, setLocation] = useState('');

  // Debounce search slightly to avoid too many API calls
  const fetchDevs = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getDevelopers(search, language, location);
      setDevelopers(data);
    } catch (error) {
      console.error('Failed to fetch devs', error);
    } finally {
      setLoading(false);
    }
  }, [search, language, location]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchDevs();
    }, 500);

    return () => clearTimeout(timer);
  }, [fetchDevs]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchDevs();
  };

  return (
    <div className="bg-slate-50 dark:bg-dark-bg min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
            Discover Developers
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl">
            Find the perfect match for your team or connect with like-minded peers across the globe.
          </p>
        </div>

        {/* Filters and Search */}
        <div className="glass-panel p-4 mb-8">
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiSearch className="text-slate-400" />
              </div>
              <input
                type="text"
                placeholder="Search by name, username..."
                className="input-field pl-10"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            
            <div className="flex gap-4">
              <select 
                className="input-field w-full md:w-48 appearance-none bg-no-repeat"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option value="">All Languages</option>
                <option value="JavaScript">JavaScript</option>
                <option value="TypeScript">TypeScript</option>
                <option value="Python">Python</option>
                <option value="Java">Java</option>
                <option value="C++">C++</option>
                <option value="Ruby">Ruby</option>
                <option value="Go">Go</option>
                <option value="Rust">Rust</option>
              </select>

              <select 
                className="input-field w-full md:w-48 appearance-none"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              >
                <option value="">All Locations</option>
                <option value="USA">USA</option>
                <option value="UK">UK</option>
                <option value="Canada">Canada</option>
                <option value="Germany">Germany</option>
                <option value="India">India</option>
                <option value="Australia">Australia</option>
                <option value="Brazil">Brazil</option>
              </select>
              
              <button type="submit" className="btn-primary flex items-center justify-center min-w-[100px]">
                <FiFilter className="mr-2" /> Filter
              </button>
            </div>
          </form>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {loading ? (
            Array.from({ length: 12 }).map((_, index) => (
              <SkeletonCard key={index} />
            ))
          ) : developers.length > 0 ? (
            developers.map((dev) => (
              <DeveloperCard key={dev.id} developer={dev} />
            ))
          ) : (
            <div className="col-span-full py-20 text-center">
              <h3 className="text-xl font-medium text-slate-900 dark:text-white mb-2">No developers found</h3>
              <p className="text-slate-600 dark:text-slate-400">Try adjusting your search criteria</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Developers;
