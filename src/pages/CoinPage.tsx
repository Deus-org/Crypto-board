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
import { useCoinDetails } from '../hooks/useCoinDetails';
import { useCoinHistory } from '../hooks/useCoinHistory';
import { formatCurrency, formatPercentage } from '../utils/formatters';
import { FavoriteButton } from '../components/ui/FavoriteButton';
import { ThemeToggle } from '../components/ui/ThemeToggle';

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
  } else if (periodDays <= 7) {
    return date.toLocaleString([], { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  } else {
    return date.toLocaleString([], { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  }
};

const CoinPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [period, setPeriod] = useState(7);

  // Все хуки вызываем в начале, до любых условных возвратов
  const { data: coin, isLoading: detailsLoading, error: detailsError, refetch } = useCoinDetails(id!);
  const { data: history, isLoading: historyLoading } = useCoinHistory(id!, period);

  const isLoading = detailsLoading || historyLoading;

  const handlePeriodChange = (days: number) => {
    setPeriod(days);
  };

  // Теперь, после всех хуков, можно делать ранние возвраты
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (detailsError || !coin) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6 max-w-md text-center">
          <h2 className="text-xl font-bold text-red-700 dark:text-red-400 mb-2">Error</h2>
          <p className="text-red-600 dark:text-red-300 mb-4">
            Failed to load coin details.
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

  const price = coin.market_data.current_price.usd;
  const change24h = coin.market_data.price_change_percentage_24h;
  const marketCap = coin.market_data.market_cap.usd;
  const volume = coin.market_data.total_volume.usd;

  const chartData = useMemo(() => {
    if (!history) return [];
    return history.map((point) => ({
      timestamp: point.date,
      price: point.price,
      label: formatXAxis(point.date, period),
    }));
  }, [history, period]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <Link
            to="/"
            className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline"
          >
            ← Back to list
          </Link>
          <ThemeToggle />
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              <img src={coin.image.large} alt={coin.name} className="w-16 h-16" />
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  {coin.name}
                </h1>
                <p className="text-gray-500 dark:text-gray-400 uppercase">{coin.symbol}</p>
              </div>
            </div>
            <FavoriteButton coinId={coin.id} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <p className="text-5xl font-bold text-gray-900 dark:text-white mb-2">
                {formatCurrency(price)}
              </p>
              <p className={`text-xl ${change24h >= 0 ? 'text-green-600' : 'text-red-600'}`}>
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
                  {coin.market_data.circulating_supply.toLocaleString()} {coin.symbol.toUpperCase()}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Price Chart</h2>
              <div className="flex gap-2">
                {periods.map((p) => (
                  <button
                    key={p.days}
                    onClick={() => handlePeriodChange(p.days)}
                    className={`px-3 py-1 rounded transition-colors ${
                      period === p.days
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="h-80">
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
            </div>
          </div>

          {coin.description.en && (
            <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">About {coin.name}</h2>
              <div
                className="prose prose-gray dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 leading-relaxed"
                dangerouslySetInnerHTML={{
                  __html: coin.description.en.length > 600
                    ? `${coin.description.en.slice(0, 600)}...`
                    : coin.description.en,
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CoinPage;
