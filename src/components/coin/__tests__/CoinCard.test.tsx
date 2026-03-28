import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { CoinCard } from '../CoinCard';
import type { Coin } from '../../../types/crypto';

const mockCoin: Coin = {
  id: 'bitcoin',
  symbol: 'btc',
  name: 'Bitcoin',
  image: 'https://example.com/btc.png',
  current_price: 50000,
  market_cap: 1000000000,
  market_cap_rank: 1,
  total_volume: 50000000,
  price_change_percentage_24h: 5.5,
  circulating_supply: 19000000,
  total_supply: 21000000,
  ath: 69000,
  ath_date: '2021-11-10',
  atl: 67.81,
  atl_date: '2013-07-06',
  last_updated: '2024-01-01',
};

vi.mock('next/image', () => ({ default: vi.fn() }));

describe('CoinCard', () => {
  it('renders coin name, symbol, and price', () => {
    render(
      <BrowserRouter>
        <CoinCard coin={mockCoin} />
      </BrowserRouter>
    );
    expect(screen.getByText('Bitcoin')).toBeInTheDocument();
    expect(screen.getByText('btc')).toBeInTheDocument();
    expect(screen.getByText('$50,000.00')).toBeInTheDocument();
    expect(screen.getByText('+5.50%')).toBeInTheDocument();
  });
});
