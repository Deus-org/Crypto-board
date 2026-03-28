import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { useTopCoins } from '../hooks/useTopCoins';
import { useCoinDetails } from '../hooks/useCoinDetails';
import { useCoinHistory } from '../hooks/useCoinHistory';
import { useNews } from '../hooks/useNews';
import { formatCurrency, formatPercentage } from '../utils/formatters';
import { FavoriteButton } from '../components/ui/FavoriteButton';
import Navbar from '../components/Navbar';
import type { FullCoin } from '../types/crypto';
import { cn } from '../lib/utils';

const periods = [
  { label: '24h', days: 1 },
  { label: '7d', days: 7 },
  { label: '30d', days: 30 },
  { label: '1y', days: 365 },
];

const formatXAxis = (timestamp: number, periodDays: number) => {
  const date = new Date(timestamp);
  if (periodDays === 1) {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } else {
    return date.toLocaleString([], { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  }
};

const CoinPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [period, setPeriod] = useState(7);

  const { data: allCoins } = useTopCoins(200);
  const { data: coinDetails, isLoading: detailsLoading } = useCoinDetails(id!);
  const { data: history, isLoading: historyLoading, isFetching: historyFetching } = useCoinHistory(id!, period);

  const cachedCoin = useMemo(() => allCoins?.find(coin => coin.id === id), [allCoins, id]);

  const coin: FullCoin | null = useMemo(() => {
    if (!cachedCoin) return null;
    if (coinDetails) {
      return {
        ...cachedCoin,
        current_price: coinDetails.market_data.current_price.usd,
        market_cap: coinDetails.market_data.market_cap.usd,
        total_volume: coinDetails.market_data.total_volume.usd,
        price_change_percentage_24h: coinDetails.market_data.price_change_percentage_24h,
        circulating_supply: coinDetails.market_data.circulating_supply,
        description: coinDetails.description.en,
        largeImage: coinDetails.image.large,
      };
    }
    return cachedCoin as FullCoin;
  }, [cachedCoin, coinDetails]);

  const chartData = useMemo(() => {
    if (!history) return [];
    return history.map((point) => ({
      timestamp: point.date,
      price: point.price,
      label: formatXAxis(point.date, period),
    }));
  }, [history, period]);

  const { news, loading: newsLoading, error: newsError } = useNews(coin?.name || '', coin?.symbol || '');

  const showDetailSpinner = detailsLoading && !coinDetails;
  const showHistorySpinner = historyLoading && !history;
  const isLoading = !cachedCoin;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!coin) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center text-gray-600 dark:text-gray-400">Coin not found</div>
      </div>
    );
  }

  const price = coin.current_price;
  const change24h = coin.price_change_percentage_24h;
  const marketCap = coin.market_cap;
  const volume = coin.total_volume;
  const symbol = coin.symbol.toUpperCase();
  const name = coin.name;
  const imageUrl = coin.largeImage || coin.image;
  const circulatingSupply = coin.circulating_supply;
  const description = coin.description;

  const periodButtonClass = (days: number) =>
    cn(
      "px-3 py-1 rounded transition-colors",
      period === days
        ? "bg-blue-600 text-white"
        : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
    );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8 animate-fade-in-up">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent text-center mb-6">
          {name} Details
        </h1>
        <Navbar />

        <div className="mt-8">
          <Link
            to="/coins"
            className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline mb-6"
          >
            ← Back to list
          </Link>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              <img src={imageUrl} alt={name} className="w-16 h-16" />
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  {name}
                </h1>
                <p className="text-gray-500 dark:text-gray-400 uppercase">{symbol}</p>
              </div>
            </div>
            <FavoriteButton coinId={id!} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <p className="text-5xl font-bold text-gray-900 dark:text-white mb-2">
                {formatCurrency(price)}
              </p>
              <p className={cn("text-xl", change24h >= 0 ? "text-green-600" : "text-red-600")}>
                24h: {formatPercentage(change24h)}
              </p>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700">
                <span className="font-semibold text-gray-600 dark:text-gray-400">Market Cap</span>
                <span className="text-gray-900 dark:text-white">{formatCurrency(marketCap)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700">
                <span className="font-semibold text-gray-600 dark:text-gray-400">24h Volume</span>
                <span className="text-gray-900 dark:text-white">{formatCurrency(volume)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-700">
                <span className="font-semibold text-gray-600 dark:text-gray-400">Circulating Supply</span>
                <span className="text-gray-900 dark:text-white">
                  {circulatingSupply ? circulatingSupply.toLocaleString() : 'N/A'} {symbol}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Price Chart</h2>
              <div className="flex items-center gap-2">
                {(historyFetching || showHistorySpinner) && (
                  <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
                    <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-blue-600"></div>
                    Updating...
                  </div>
                )}
                <div className="flex gap-2">
                  {periods.map((p) => (
                    <button
                      key={p.days}
                      onClick={() => setPeriod(p.days)}
                      className={periodButtonClass(p.days)}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="h-80">
              {showHistorySpinner ? (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis
                      dataKey="label"
                      stroke="#9CA3AF"
                      tick={{ fontSize: 10 }}
                      angle={period !== 1 ? -30 : 0}
                      textAnchor={period !== 1 ? 'end' : 'middle'}
                      height={period !== 1 ? 60 : 30}
                      interval="preserveStartEnd"
                    />
                    <YAxis
                      domain={['auto', 'auto']}
                      tickFormatter={(value) => `$${value}`}
                      stroke="#9CA3AF"
                    />
                    <Tooltip
                      formatter={(value) => formatCurrency(value as number)}
                      labelFormatter={(label, payload) => {
                        if (payload && payload.length) {
                          const timestamp = payload[0].payload.timestamp;
                          return new Date(timestamp).toLocaleString();
                        }
                        return label;
                      }}
                      contentStyle={{ backgroundColor: '#1F2937', border: 'none', borderRadius: '8px', color: '#F9FAFB' }}
                    />
                    <Line
                      type="monotone"
                      dataKey="price"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      dot={false}
                      activeDot={{ r: 6, fill: '#3b82f6' }}
                      isAnimationActive={true}
                      animationDuration={500}
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">About {name}</h2>
            {showDetailSpinner ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
            ) : description ? (
              <div
                className="prose prose-gray dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: description.length > 600 ? `${description.slice(0, 600)}...` : description,
                }}
              />
            ) : (
              <p className="text-gray-500 dark:text-gray-400">No description available.</p>
            )}
          </div>

          <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Latest News</h2>
            {newsLoading ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
            ) : newsError ? (
              <div className="text-yellow-600 dark:text-yellow-400 text-sm p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                {newsError}. To enable news, get a free API key at <a href="https://newsapi.org/" target="_blank" rel="noopener noreferrer" className="underline">newsapi.org</a> and add it to <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">.env</code> file.
              </div>
            ) : news.length > 0 ? (
              <ul className="space-y-4">
                {news.map((item, idx) => (
                  <li key={idx}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                    >
                      <h3 className="font-semibold text-gray-900 dark:text-white">{item.title}</h3>
                      <div className="flex gap-4 mt-2 text-sm text-gray-500 dark:text-gray-400">
                        <span>{item.source}</span>
                        <span>{new Date(item.publishedAt).toLocaleDateString()}</span>
                      </div>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 dark:text-gray-400">No news available for this coin.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoinPage;
