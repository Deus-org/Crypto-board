import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { cn } from '../lib/utils';

const LandingPage: React.FC = () => {
  const features = [
    { icon: '📈', title: 'Real‑time Charts', description: 'Interactive price charts with multiple timeframes (24h, 7d, 30d, 1y).' },
    { icon: '⭐', title: 'Favorites', description: 'Save your favorite coins and track them with live prices via WebSocket.' },
    { icon: '🔄', title: 'Live Prices', description: 'Binance WebSocket integration for instant price updates.' },
    { icon: '📰', title: 'Crypto News', description: 'Latest news from the crypto world, powered by NewsAPI.' },
  ];

  const buttonClass = cn(
    "px-6 py-3 rounded-lg",
    "transition-all duration-200 hover:scale-105"
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8 animate-fade-in-up">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent text-center mb-6">
          Crypto Board
        </h1>
        <Navbar />

        <div className="max-w-4xl mx-auto mt-12 text-center">
          <p className="text-xl text-gray-700 dark:text-gray-300 mb-6">
            Track cryptocurrencies in real time. Get live prices, interactive charts, personalized watchlist, and the latest news.
          </p>
          <div className="flex justify-center gap-4 mb-12">
            <Link to="/coins" className={cn(buttonClass, "bg-blue-600 text-white hover:bg-blue-700")}>
              Explore Coins
            </Link>
            <Link to="/news" className={cn(buttonClass, "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600")}>
              Read News
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className={cn(
                  "bg-white dark:bg-gray-800 p-6 rounded-xl",
                  "shadow-md hover:shadow-xl",
                  "transition-all duration-300 hover:scale-105",
                  "animate-fade-in-up"
                )}
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="text-4xl mb-3">{feature.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 bg-gray-100 dark:bg-gray-800/50 rounded-xl p-6">
            <div>
              <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">200+</p>
              <p className="text-gray-600 dark:text-gray-400">Cryptocurrencies tracked</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">1</p>
              <p className="text-gray-600 dark:text-gray-400">News source (NewsAPI)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
