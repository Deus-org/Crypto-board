import type { Meta, StoryObj } from '@storybook/react';
import { BrowserRouter } from 'react-router-dom';
import { CoinCard } from './CoinCard';
import type { Coin } from '../../types/crypto';

const mockCoin: Coin = {
  id: 'bitcoin',
  symbol: 'btc',
  name: 'Bitcoin',
  image: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png',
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

const meta: Meta<typeof CoinCard> = {
  title: 'Coin/CoinCard',
  component: CoinCard,
  decorators: [
    (Story) => (
      <BrowserRouter>
        <Story />
      </BrowserRouter>
    ),
  ],
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof CoinCard>;

export const Default: Story = {
  args: {
    coin: mockCoin,
  },
};

export const NegativeChange: Story = {
  args: {
    coin: { ...mockCoin, price_change_percentage_24h: -3.2 },
  },
};

export const LowPrice: Story = {
  args: {
    coin: { ...mockCoin, current_price: 0.00001234 },
  },
};
