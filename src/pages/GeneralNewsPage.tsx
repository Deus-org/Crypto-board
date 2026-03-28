import React from 'react';
import { useGeneralNews } from '../hooks/useGeneralNews';
import Navbar from '../components/Navbar';
import { cn } from '../lib/utils';

const GeneralNewsPage: React.FC = () => {
  const { data: news, isLoading, error } = useGeneralNews();

  const newsItemClass = cn(
    "block p-6 bg-white dark:bg-gray-800 rounded-xl",
    "shadow-md hover:shadow-2xl",
    "transition-all duration-300 hover:scale-105"
  );

  const errorClass = cn(
    "text-yellow-600 dark:text-yellow-400 text-sm p-4",
    "bg-yellow-50 dark:bg-yellow-900/20 rounded-lg text-center"
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8 animate-fade-in-up">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent text-center mb-6">
          Crypto News
        </h1>
        <Navbar />

        <div className="mt-8 max-w-4xl mx-auto">
          {isLoading && (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          )}

          {error && (
            <div className={errorClass}>
              {error instanceof Error ? error.message : 'Failed to load news'}. To enable news, get a free API key at{' '}
              <a href="https://newsapi.org/" target="_blank" rel="noopener noreferrer" className="underline">
                newsapi.org
              </a>{' '}
              and add it to <code className="bg-gray-200 dark:bg-gray-700 px-1 rounded">.env</code> file.
            </div>
          )}

          {!isLoading && !error && (!news || news.length === 0) && (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
              No news available at the moment.
            </div>
          )}

          <div className="space-y-6">
            {news?.map((item, idx) => (
              <a
                key={idx}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={newsItemClass}
              >
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{item.title}</h2>
                <div className="flex gap-4 text-sm text-gray-500 dark:text-gray-400">
                  <span>{item.source}</span>
                  <span>{new Date(item.publishedAt).toLocaleDateString()}</span>
                </div>
                {item.description && (
                  <p className="mt-2 text-gray-600 dark:text-gray-300 line-clamp-2">{item.description}</p>
                )}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeneralNewsPage;
