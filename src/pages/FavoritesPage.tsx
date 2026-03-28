import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useTopCoins } from '../hooks/useTopCoins';
import { useAppStore } from '../store/useAppStore';
import { useWebSocketPrices } from '../hooks/useWebSocketPrices';
import { CoinCard } from '../components/coin/CoinCard';
import Navbar from '../components/Navbar';
import type { Coin } from '../types/crypto';

const FavoritesPage: React.FC = () => {
  const favorites = useAppStore((state) => state.favorites);
  const { data: allCoins, isLoading } = useTopCoins(200);
  useWebSocketPrices(favorites);

  const favoriteCoins = useMemo(() => {
    if (!allCoins) return [];
    return allCoins.filter(coin => favorites.includes(coin.id));
  }, [allCoins, favorites]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8 animate-fade-in-up">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent text-center mb-6">
          My Favorites
        </h1>
        <Navbar />

        {favoriteCoins.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              No favorites yet. Add some from the{' '}
              <Link to="/coins" className="text-blue-600 dark:text-blue-400 underline">
                coins list
              </Link>
              !
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">
            {favoriteCoins.map(coin => (
              <CoinCard key={coin.id} coin={coin as Coin} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;
