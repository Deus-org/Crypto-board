import { useQuery } from '@tanstack/react-query';
import type { NewsArticle, NewsApiResponse } from '../types/news';

const fetchGeneralNews = async (): Promise<NewsArticle[]> => {
  const apiKey = import.meta.env.VITE_NEWS_API_KEY;
  if (!apiKey) {
    throw new Error('News API key not configured. Add VITE_NEWS_API_KEY to .env file');
  }
  const url = `https://newsapi.org/v2/everything?q=cryptocurrency%20OR%20bitcoin%20OR%20ethereum&language=en&sortBy=publishedAt&pageSize=20&apiKey=${apiKey}`;
  const response = await fetch(url);
  const data: NewsApiResponse = await response.json();
  if (data.status === 'ok') {
    return data.articles.map((article) => ({
      title: article.title,
      url: article.url,
      source: article.source.name,
      publishedAt: article.publishedAt,
      description: article.description || '',
    }));
  }
  throw new Error(data.message || 'Failed to fetch news');
};

export const useGeneralNews = () => {
  return useQuery({
    queryKey: ['generalNews'],
    queryFn: fetchGeneralNews,
    staleTime: 10 * 60 * 1000,
    gcTime: 60 * 60 * 1000,
    retry: 2,
  });
};
