import { useState, useEffect } from 'react';
import type { NewsArticle, NewsApiResponse } from '../types/news';

export const useNews = (coinName: string, coinSymbol: string) => {
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!coinName && !coinSymbol) return;

    const fetchNews = async () => {
      setLoading(true);
      setError(null);

      const apiKey = import.meta.env.VITE_NEWS_API_KEY;
      if (!apiKey) {
        setError('News API key not configured. Add VITE_NEWS_API_KEY to .env file');
        setLoading(false);
        return;
      }

      const query = `${coinName} ${coinSymbol} cryptocurrency`.toLowerCase();
      const url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&language=en&sortBy=publishedAt&pageSize=5&apiKey=${apiKey}`;

      try {
        const response = await fetch(url);
        const data: NewsApiResponse = await response.json();
        if (data.status === 'ok') {
          const articles = data.articles.map((article) => ({
            title: article.title,
            url: article.url,
            source: article.source.name,
            publishedAt: article.publishedAt,
          }));
          setNews(articles);
        } else {
          setError(data.message || 'Failed to fetch news');
        }
      } catch {
        setError('Network error');
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [coinName, coinSymbol]);

  return { news, loading, error };
};
