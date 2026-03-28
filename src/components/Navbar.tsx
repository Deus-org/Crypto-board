import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ThemeToggle } from './ui/ThemeToggle';

const Navbar: React.FC = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="flex justify-between items-center py-4 border-b border-gray-200 dark:border-gray-700">
      <div className="flex gap-6">
        <Link
          to="/"
          className={`text-lg transition-colors ${
            isActive('/')
              ? 'text-blue-600 dark:text-blue-400 font-semibold'
              : 'text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400'
          }`}
        >
          Home
        </Link>
        <Link
          to="/coins"
          className={`text-lg transition-colors ${
            isActive('/coins')
              ? 'text-blue-600 dark:text-blue-400 font-semibold'
              : 'text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400'
          }`}
        >
          Coins
        </Link>
        <Link
          to="/news"
          className={`text-lg transition-colors ${
            isActive('/news')
              ? 'text-blue-600 dark:text-blue-400 font-semibold'
              : 'text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400'
          }`}
        >
          News
        </Link>
        <Link
          to="/favorites"
          className={`text-lg transition-colors ${
            isActive('/favorites')
              ? 'text-blue-600 dark:text-blue-400 font-semibold'
              : 'text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400'
          }`}
        >
          ★ Favorites
        </Link>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Crypto Board
        </span>
        <ThemeToggle />
      </div>
    </div>
  );
};

export default Navbar;
