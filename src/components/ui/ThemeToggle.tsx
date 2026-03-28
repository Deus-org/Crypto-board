import React, { useRef } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { cn } from '../../lib/utils';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useAppStore();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const isDark = theme === 'dark';

  const handleClick = () => {
    toggleTheme();
    buttonRef.current?.blur();
  };

  return (
    <button
      ref={buttonRef}
      onClick={handleClick}
      className={cn(
        // Base
        "px-4 py-2 rounded-lg text-sm font-medium",
        "border transition-all duration-200",
        "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2",
        // Light mode
        "bg-white border-gray-300 text-gray-800 hover:bg-gray-50 hover:border-blue-400",
        // Dark mode
        "dark:bg-gray-800 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-700 dark:hover:border-blue-500",

        "shadow-sm hover:shadow"
      )}
      aria-label="Toggle theme"
    >
      {isDark ? 'Dark' : 'Light'}
    </button>
  );
};
