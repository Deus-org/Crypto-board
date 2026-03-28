import React, { useState, useEffect } from 'react';
import { cn } from '../../lib/utils';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, placeholder = 'Search coins...', className }) => {
  const [query, setQuery] = useState('');
  useEffect(() => {
    const timer = setTimeout(() => onSearch(query), 500);
    return () => clearTimeout(timer);
  }, [query, onSearch]);

  return (
    <input
      type="text"
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder={placeholder}
      className={cn(
        "w-full max-w-md px-4 py-2",
        "border border-gray-300 dark:border-gray-700 rounded-lg",
        "bg-white dark:bg-gray-800",
        "text-gray-900 dark:text-white",
        "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent",
        "transition-all duration-200",
        className
      )}
    />
  );
};
