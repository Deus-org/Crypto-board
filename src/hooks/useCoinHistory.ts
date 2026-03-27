import { useQuery } from '@tanstack/react-query';
import { getCoinHistory } from '../api/coins';

export const useCoinHistory = (id: string, days: number = 7) => {
  return useQuery({
    queryKey: ['coinHistory', id, days],
    queryFn: () => getCoinHistory(id, days),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};
