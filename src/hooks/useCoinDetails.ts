import { useQuery } from '@tanstack/react-query';
import { getCoinDetails } from '../api/coins';
import type { CoinDetail } from '../types/crypto';

export const useCoinDetails = (id: string) => {
  return useQuery<CoinDetail>({
    queryKey: ['coin', id],
    queryFn: () => getCoinDetails(id),
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};
