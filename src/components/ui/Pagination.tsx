import React from 'react';
import { cn } from '../../lib/utils';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  const getPageNumbers = () => {
    const delta = 2;
    const range = [];
    for (let i = Math.max(2, currentPage - delta); i <= Math.min(totalPages - 1, currentPage + delta); i++) {
      range.push(i);
    }
    if (currentPage - delta > 2) range.unshift('...');
    if (currentPage + delta < totalPages - 1) range.push('...');
    range.unshift(1);
    if (totalPages !== 1) range.push(totalPages);
    return range;
  };

  const pages = getPageNumbers();

  const baseButtonClass = cn(
    "px-3 py-1 rounded",
    "bg-gray-200 dark:bg-gray-700",
    "transition-all duration-200 hover:scale-105",
    "disabled:opacity-50 disabled:cursor-not-allowed"
  );

  const activeButtonClass = cn("bg-blue-600 text-white");

  return (
    <div className="flex justify-center items-center space-x-2 mt-8">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={baseButtonClass}
      >
        Previous
      </button>
      {pages.map((page, idx) => (
        <button
          key={idx}
          onClick={() => typeof page === 'number' && onPageChange(page)}
          disabled={page === '...'}
          className={cn(
            baseButtonClass,
            page === currentPage && activeButtonClass,
            page === '...' && "cursor-default bg-transparent"
          )}
        >
          {page}
        </button>
      ))}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={baseButtonClass}
      >
        Next
      </button>
    </div>
  );
};
