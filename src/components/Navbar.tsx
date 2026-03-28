import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ThemeToggle } from './ui/ThemeToggle';
import { cn } from '../lib/utils';

const Navbar: React.FC = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  const linkClasses = (path: string) =>
    cn(
      "transition-all duration-200",
      // Responsive font size: smaller on mobile, normal on larger screens
      "text-base sm:text-lg",
      isActive(path)
        ? "text-blue-600 dark:text-blue-400 font-semibold"
        : "text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
    );

  return (
    <div className="flex justify-between items-center py-4 border-b border-gray-200 dark:border-gray-700 gap-2 sm:gap-6">
      <div className="flex gap-2 sm:gap-6">
        <Link to="/" className={linkClasses('/')}>Home</Link>
        <Link to="/coins" className={linkClasses('/coins')}>Coins</Link>
        <Link to="/news" className={linkClasses('/news')}>News</Link>
        <Link to="/favorites" className={linkClasses('/favorites')}>Favorites</Link>
      </div>
      <div className="flex items-center gap-2 flex-shrink-0">
        <span className="text-sm text-gray-600 dark:text-gray-400 hidden sm:inline">Theme</span>
        <ThemeToggle />
      </div>
    </div>
  );
};

export default Navbar;
