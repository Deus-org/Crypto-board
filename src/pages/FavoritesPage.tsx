import React, { useMemo } from 'react';
import { useTopCoins } from '../hooks/useTopCoins';
import { useAppStore } from '../store/useAppStore';
import { useWebSocketPrices } from '../hooks/useWebSocketPrices';
import { CoinCard } from '../components/coin/CoinCard';
import { ThemeToggle } from '../components/ui/ThemeToggle';
import { Link } from 'react-router-dom';

const FavoritesPage: React.FC = () => {
  const favorites = useAppStore((state) => state.favorites);
  const { data: allCoins, isLoading } = useTopCoins(200);
  useWebSocketPrices(favorites); // обновляем live-цены

  const favoriteCoins = useMemo(() => {
    if (!allCoins) return [];
    return allCoins.filter(coin => favorites.includes(coin.id));
  }, [allCoins, favorites]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <Link
            to="/"
            className="text-blue-600 dark:text-blue-400 hover:underline"
          >
            ← Back to home
          </Link>
          <ThemeToggle />
        </div>

        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          My Favorites
        </h1>

        {favoriteCoins.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              No favorites yet. Add some from the main list!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {favoriteCoins.map(coin => (
              <CoinCard key={coin.id} coin={coin} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FavoritesPage;
