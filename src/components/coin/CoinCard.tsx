import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { Coin } from '../../types/crypto';
import { formatCurrency, formatPercentage } from '../../utils/formatters';
import { FavoriteButton } from '../ui/FavoriteButton';
import { cn } from '../../lib/utils';

interface CoinCardProps {
  coin: Coin;
}

export const CoinCard: React.FC<CoinCardProps> = React.memo(({ coin }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const priceChange = coin.price_change_percentage_24h;
  const isPositive = priceChange != null && priceChange >= 0;
  const imageUrl = typeof coin.image === 'string' && coin.image ? coin.image : null;

  useEffect(() => {
    if (!imageUrl) return;
    const img = new Image();
    img.onload = () => { setImageLoaded(true); setImageError(false); };
    img.onerror = () => { setImageLoaded(false); setImageError(true); };
    img.src = imageUrl;
    return () => { img.onload = null; img.onerror = null; };
  }, [imageUrl]);

  const getInitials = () => coin.symbol.slice(0, 2).toUpperCase();
  const showImage = imageLoaded && !imageError && imageUrl;

  return (
    <div
      className={cn(
        "bg-white dark:bg-gray-800 rounded-xl p-5",
        "border border-gray-100 dark:border-gray-700",
        "shadow-md hover:shadow-2xl",
        "transition-all duration-300 hover:scale-105"
      )}
    >
      <div className="flex items-center justify-between">
        <Link to={`/coin/${coin.id}`} className="flex items-center space-x-3 flex-1">
          <div className={cn(
            "w-10 h-10 rounded-full overflow-hidden",
            "bg-gray-300 dark:bg-gray-600",
            "flex items-center justify-center flex-shrink-0"
          )}>
            {showImage ? (
              <img src={imageUrl!} alt={coin.name} className="w-full h-full object-cover" loading="lazy" />
            ) : (
              <span className="text-gray-700 dark:text-gray-300 font-bold text-sm">
                {getInitials()}
              </span>
            )}
          </div>
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white text-lg truncate max-w-[150px]">
              {coin.name}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 uppercase">
              {coin.symbol}
            </p>
          </div>
        </Link>
        <FavoriteButton coinId={coin.id} />
      </div>
      <div className="mt-4 flex justify-between items-end">
        <div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {formatCurrency(coin.current_price)}
          </p>
          <p className={cn(
            "text-sm font-medium",
            isPositive ? "text-green-600" : "text-red-600"
          )}>
            {formatPercentage(priceChange)}
          </p>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">
          Rank #{coin.market_cap_rank}
        </p>
      </div>
    </div>
  );
});
