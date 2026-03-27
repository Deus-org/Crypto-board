import { useQuery } from '@tanstack/react-query';
import { api } from '../api/axios';
import type { Coin } from '../types/crypto';

const fetchTopCoins = async (limit: number = 200): Promise<Coin[]> => {
  const { data } = await api.get<Coin[]>('/coins/markets', {
    params: {
      vs_currency: 'usd',
      order: 'market_cap_desc',
      per_page: limit,
      page: 1,
      sparkline: false,
    },
  });
  return data;
};

export const useTopCoins = (limit: number = 200) => {
  return useQuery<Coin[]>({
    queryKey: ['topCoins', limit],
    queryFn: () => fetchTopCoins(limit),
    staleTime: 10 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    placeholderData: (previousData) => previousData,
    retry: (failureCount, error) => {
      const axiosError = error as { response?: { status: number } };
      if (axiosError?.response?.status === 429 && failureCount < 5) return true;
      return false;
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 60000),
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
  });
};
