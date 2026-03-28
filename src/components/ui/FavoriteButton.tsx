import React from 'react';
import { useAppStore } from '../../store/useAppStore';
import { cn } from '../../lib/utils';

interface FavoriteButtonProps {
  coinId: string;
  className?: string;
}

export const FavoriteButton: React.FC<FavoriteButtonProps> = ({ coinId, className }) => {
  const { favorites, addFavorite, removeFavorite } = useAppStore();
  const isFavorite = favorites.includes(coinId);
  const toggleFavorite = () => {
    if (isFavorite) removeFavorite(coinId);
    else addFavorite(coinId);
  };
  return (
    <button
      onClick={toggleFavorite}
      className={cn(
        "text-2xl transition-all duration-200 hover:scale-125",
        isFavorite ? "text-yellow-500" : "text-gray-400",
        className
      )}
      aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
    >
      {isFavorite ? '★' : '☆'}
    </button>
  );
};
