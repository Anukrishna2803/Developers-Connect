import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiUsers, FiTrendingUp, FiAward } from 'react-icons/fi';

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="bg-slate-50 dark:bg-dark-bg min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-white dark:from-dark-surface dark:to-dark-bg z-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-8">
              Connect with <span className="bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">Top Developers</span>
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-600 dark:text-slate-300 mb-10">
              The premier platform for software engineers to showcase their skills, find opportunities, and build their professional network.
            </p>
            <div className="flex justify-center gap-4">
              <Link to="/developers" className="btn-primary px-8 py-3 text-lg rounded-full">
                Find Talent
              </Link>
              <Link to="/signup" className="btn-secondary px-8 py-3 text-lg rounded-full">
                Join Network
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white dark:bg-dark-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              { icon: FiUsers, title: 'Active Developers', stat: '50,000+' },
              { icon: FiTrendingUp, title: 'Projects Shared', stat: '120,000+' },
              { icon: FiAward, title: 'Hiring Partners', stat: '500+' }
            ].map((item, index) => (
              <motion.div key={index} variants={itemVariants} className="glass-panel p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 mb-6">
                  <item.icon className="text-3xl" />
                </div>
                <h3 className="text-xl font-medium text-slate-500 dark:text-slate-400 mb-2">{item.title}</h3>
                <p className="text-4xl font-bold text-slate-900 dark:text-white">{item.stat}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      
      {/* Trending Tech */}
      <section className="py-24 bg-slate-50 dark:bg-dark-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
           >
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-12">Trending Technologies</h2>
              <div className="flex flex-wrap justify-center gap-4">
                {['React', 'Node.js', 'TypeScript', 'Python', 'Go', 'AWS', 'Docker', 'GraphQL'].map((tech) => (
                  <span key={tech} className="px-6 py-3 glass-panel text-lg font-medium text-slate-700 dark:text-slate-200 hover:border-primary-500 transition-colors cursor-pointer">
                    {tech}
                  </span>
                ))}
              </div>
           </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
