import { useQuery } from '@tanstack/react-query';
import { getCoinHistory } from '../api/coins';

interface HistoryPoint {
  date: number;
  price: number;
}

export const useAllCoinHistory = (id: string) => {
  const hourly90 = useQuery<HistoryPoint[]>({
    queryKey: ['coinHistory', id, 'hourly', 90],
    queryFn: () => getCoinHistory(id, 90, 'hourly'),
    enabled: !!id,
    staleTime: 10 * 60 * 1000,
  });

  const daily365 = useQuery<HistoryPoint[]>({
    queryKey: ['coinHistory', id, 'daily', 365],
    queryFn: () => getCoinHistory(id, 365, 'daily'),
    enabled: !!id,
    staleTime: 10 * 60 * 1000,
  });

  return {
    hourlyData: hourly90.data,
    dailyData: daily365.data,
    isLoading: hourly90.isLoading || daily365.isLoading,
    error: hourly90.error || daily365.error,
  };
};
