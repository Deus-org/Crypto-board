import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent text-center mb-6">
          Crypto Board
        </h1>
        <Navbar />

        <div className="max-w-3xl mx-auto mt-12 text-center">
          <p className="text-xl text-gray-700 dark:text-gray-300 mb-6">
            Real‑time cryptocurrency tracker with live prices, interactive charts, personalized watchlist, and the latest crypto news.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              to="/coins"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Explore Coins
            </Link>
            <Link
              to="/news"
              className="px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              Read News
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
