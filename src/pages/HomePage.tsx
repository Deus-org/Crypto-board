import React, { useState, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useTopCoins } from '../hooks/useTopCoins';
import { useAppStore } from '../store/useAppStore';
import { useWebSocketPrices } from '../hooks/useWebSocketPrices';
import { CoinCard } from '../components/coin/CoinCard';
import { SearchBar } from '../components/ui/SearchBar';
import { Pagination } from '../components/ui/Pagination';
import { ThemeToggle } from '../components/ui/ThemeToggle';
import type { Coin } from '../types/crypto';
import axios from 'axios';

const COINS_PER_PAGE = 40;
const TOTAL_COINS = 200;
const TOTAL_PAGES = Math.ceil(TOTAL_COINS / COINS_PER_PAGE);

type SortField = 'price' | 'change' | 'marketCap';
type SortOrder = 'asc' | 'desc';

const HomePage: React.FC = () => {
  const [page, setPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState<SortField>('marketCap');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const { data: allCoins, isLoading, error, refetch } = useTopCoins(TOTAL_COINS);
  const favorites = useAppStore((state) => state.favorites);
  useWebSocketPrices(favorites);

  const handlePageChange = useCallback((newPage: number) => {
    setPage(newPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const filteredAndSortedCoins = useMemo(() => {
    if (!allCoins) return [];

    let result = [...allCoins];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(coin =>
        coin.name.toLowerCase().includes(query) ||
        coin.symbol.toLowerCase().includes(query)
      );
    }

    result.sort((a, b) => {
      let aVal: number, bVal: number;
      switch (sortField) {
        case 'price':
          aVal = a.current_price;
          bVal = b.current_price;
          break;
        case 'change':
          aVal = a.price_change_percentage_24h ?? 0;
          bVal = b.price_change_percentage_24h ?? 0;
          break;
        case 'marketCap':
        default:
          aVal = a.market_cap;
          bVal = b.market_cap;
      }
      return sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
    });

    return result;
  }, [allCoins, searchQuery, sortField, sortOrder]);

  const paginatedCoins = useMemo(() => {
    if (searchQuery) return filteredAndSortedCoins;
    const start = (page - 1) * COINS_PER_PAGE;
    const end = start + COINS_PER_PAGE;
    return filteredAndSortedCoins.slice(start, end);
  }, [filteredAndSortedCoins, page, searchQuery]);

  const totalPages = searchQuery ? 1 : TOTAL_PAGES;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    const isRateLimit = axios.isAxiosError(error) && error.response?.status === 429;
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6 max-w-md text-center">
          <h2 className="text-xl font-bold text-red-700 dark:text-red-400 mb-2">
            {isRateLimit ? 'Rate Limit Exceeded' : 'Something went wrong'}
          </h2>
          <p className="text-red-600 dark:text-red-300 mb-4">
            {isRateLimit
              ? 'Too many requests. Please wait a moment and try again.'
              : 'Failed to load cryptocurrency data. Please check your connection.'}
          </p>
          <button
            onClick={() => refetch()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Crypto Board
          </h1>
          <div className="flex gap-4 items-center">
            <Link
              to="/favorites"
              className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              ★ Favorites
            </Link>
            <ThemeToggle />
          </div>
        </div>

        <div className="mb-6 flex flex-wrap gap-4 items-center">
          <div className="flex-1 min-w-[200px]">
            <SearchBar onSearch={setSearchQuery} />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => handleSort('marketCap')}
              className={`px-3 py-1 rounded ${
                sortField === 'marketCap'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700'
              }`}
            >
              Market Cap {sortField === 'marketCap' && (sortOrder === 'asc' ? '↑' : '↓')}
            </button>
            <button
              onClick={() => handleSort('price')}
              className={`px-3 py-1 rounded ${
                sortField === 'price'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700'
              }`}
            >
              Price {sortField === 'price' && (sortOrder === 'asc' ? '↑' : '↓')}
            </button>
            <button
              onClick={() => handleSort('change')}
              className={`px-3 py-1 rounded ${
                sortField === 'change'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 dark:bg-gray-700'
              }`}
            >
              24h Change {sortField === 'change' && (sortOrder === 'asc' ? '↑' : '↓')}
            </button>
          </div>
        </div>

        {paginatedCoins.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg">No coins found.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
              {paginatedCoins.map((coin: Coin) => (
                <CoinCard key={coin.id} coin={coin} />
              ))}
            </div>
            {!searchQuery && (
              <div className="mt-10">
                <Pagination
                  currentPage={page}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default HomePage;
