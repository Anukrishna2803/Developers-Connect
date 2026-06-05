import React from 'react';
import { Link } from 'react-router-dom';
import { FiCode, FiGithub, FiTwitter, FiLinkedin } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-dark-surface border-t border-slate-200 dark:border-dark-border mt-auto">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-primary-600 rounded-lg text-white">
                <FiCode className="text-xl" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
                DevConnect Pro
              </span>
            </Link>
            <p className="text-slate-500 dark:text-slate-400 max-w-sm">
              The premier networking platform for developers. Discover talent, showcase your portfolio, and connect with peers globally.
            </p>
            <div className="flex space-x-6 mt-6">
              <a href="#" className="text-slate-400 hover:text-primary-600 transition-colors">
                <span className="sr-only">GitHub</span>
                <FiGithub className="text-xl" />
              </a>
              <a href="#" className="text-slate-400 hover:text-primary-600 transition-colors">
                <span className="sr-only">Twitter</span>
                <FiTwitter className="text-xl" />
              </a>
              <a href="#" className="text-slate-400 hover:text-primary-600 transition-colors">
                <span className="sr-only">LinkedIn</span>
                <FiLinkedin className="text-xl" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-4">Platform</h3>
            <ul className="space-y-4">
              <li>
                <Link to="/developers" className="text-base text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  Find Developers
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-base text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/settings" className="text-base text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  Settings
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-4">Support</h3>
            <ul className="space-y-4">
              <li>
                <a href="#" className="text-base text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-base text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-base text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-200 dark:border-dark-border pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-base text-slate-400 text-center md:text-left">
            &copy; {new Date().getFullYear()} DevConnect Pro. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
