import { api } from './axios';
import type { CoinDetail } from '../types/crypto';

export const getCoinDetails = async (id: string) => {
  const { data } = await api.get<CoinDetail>(`/coins/${id}`, {
    params: {
      localization: false,
      tickers: false,
      market_data: true,
      community_data: false,
      developer_data: false,
      sparkline: true,
    },
  });
  return data;
};

export const getCoinHistory = async (id: string, days: number, interval?: 'hourly' | 'daily') => {
  const { data } = await api.get(`/coins/${id}/market_chart`, {
    params: {
      vs_currency: 'usd',
      days,
      interval,
    },
  });
  return data.prices.map((price: [number, number]) => ({
    date: price[0],
    price: price[1],
  }));
};
