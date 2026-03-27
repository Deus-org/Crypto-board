import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getCoinHistory } from '../api/coins';

interface HistoryPoint {
  date: number;
  price: number;
}

export const useCoinHistory = (id: string, days: number = 7) => {
  let queryDays: number;
  let interval: 'hourly' | 'daily' | undefined;
  let queryKey: unknown[];

  if (days <= 90) {
    queryDays = 90;
    interval = 'hourly';
    queryKey = ['coinHistory', id, 'hourly', 90];
  } else {
    queryDays = 365;
    interval = 'daily';
    queryKey = ['coinHistory', id, 'daily', 365];
  }

  const { data: fullHistory, isLoading, isFetching, error } = useQuery<HistoryPoint[]>({
    queryKey,
    queryFn: () => getCoinHistory(id, queryDays, interval),
    enabled: !!id,
    staleTime: 10 * 60 * 1000,
    placeholderData: (previousData) => previousData,
    retry: (failureCount, err) => {
      const axiosError = err as { response?: { status: number } };
      if (axiosError?.response?.status === 429 && failureCount < 5) return true;
      return false;
    },
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 60000),
  });

  const slicedData = useMemo(() => {
    if (!fullHistory) return [];
    const maxDate = Math.max(...fullHistory.map(p => p.date));
    const cutoff = maxDate - days * 24 * 60 * 60 * 1000;
    return fullHistory.filter(point => point.date >= cutoff);
  }, [fullHistory, days]);

  return { data: slicedData, isLoading, isFetching, error };
};
