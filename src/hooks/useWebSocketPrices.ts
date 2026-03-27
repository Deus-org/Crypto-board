import { useEffect, useRef } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import type { Coin } from '../types/crypto';

export const useWebSocketPrices = (symbols: string[]) => {
  const queryClient = useQueryClient();
  const wsRef = useRef<WebSocket | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout>();

  useEffect(() => {
    if (!symbols.length) return;

    const streams = symbols.map(symbol => `${symbol.toLowerCase()}usdt@ticker`).join('/');
    const ws = new WebSocket(`wss://stream.binance.com:9443/stream?streams=${streams}`);
    wsRef.current = ws;

    ws.onopen = () => {
      console.log('WebSocket connected for favorites');
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      const stream = data.stream;
      const ticker = data.data;
      const symbol = stream.split('@')[0].toUpperCase().replace('USDT', '');
      const price = parseFloat(ticker.c);

      queryClient.setQueryData<Coin[]>(['topCoins', 200], (old) => {
        if (!old) return old;
        return old.map(coin =>
          coin.symbol.toUpperCase() === symbol
            ? { ...coin, current_price: price }
            : coin
        );
      });
    };

    ws.onerror = (err) => {
      console.warn('WebSocket error:', err);
    };

    ws.onclose = () => {
      // Попытка переподключения через 10 секунд, если есть избранные
      if (symbols.length && !timeoutRef.current) {
        timeoutRef.current = setTimeout(() => {
          timeoutRef.current = undefined;
          // рекурсивно вызвать эффект через обновление состояния – не делаем, просто перезапустим WebSocket
          const newStreams = symbols.map(s => `${s.toLowerCase()}usdt@ticker`).join('/');
          const newWs = new WebSocket(`wss://stream.binance.com:9443/stream?streams=${newStreams}`);
          wsRef.current = newWs;
          // скопируем обработчики – проще заново установить, но для краткости просто пересоздадим
          newWs.onmessage = ws.onmessage;
          newWs.onerror = ws.onerror;
          newWs.onclose = ws.onclose;
        }, 10000);
      }
    };

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (wsRef.current) {
        wsRef.current.close();
        wsRef.current = null;
      }
    };
  }, [symbols, queryClient]); // Зависимость от symbols
};
