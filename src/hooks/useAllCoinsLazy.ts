import { useState, useEffect } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { getCoins } from '../api/coins';
import type { Coin } from '../types/crypto';

const TOTAL_PAGES = 10;

export const useAllCoinsLazy = () => {
  const [allCoins, setAllCoins] = useState<Coin[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const queryClient = useQueryClient();

  const loadAll = async () => {
    setIsLoading(true);
    setError(null);
    const newCoins: Coin[] = [];
    try {
      for (let page = 1; page <= TOTAL_PAGES; page++) {
        // сначала проверяем, есть ли уже в кэше
        let data = queryClient.getQueryData<Coin[]>(['coins', page]);
        if (!data) {
          // загружаем с задержкой между запросами, чтобы не превышать лимит
          await new Promise(resolve => setTimeout(resolve, 2000));
          data = await getCoins(page);
          queryClient.setQueryData(['coins', page], data);
        }
        newCoins.push(...data);
      }
      setAllCoins(newCoins);
    } catch (err) {
      setError(err as Error);
    } finally {
      setIsLoading(false);
    }
  };

  return { allCoins, isLoading, error, loadAll };
};
