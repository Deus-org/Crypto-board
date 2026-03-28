import type { Meta, StoryObj } from '@storybook/react';
import { FavoriteButton } from './FavoriteButton';
import { useAppStore } from '../../store/useAppStore';
import { useEffect } from 'react';

const meta: Meta<typeof FavoriteButton> = {
  title: 'UI/FavoriteButton',
  component: FavoriteButton,
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => {
      const { favorites, removeFavorite } = useAppStore.getState();
      useEffect(() => {
        favorites.forEach((id) => removeFavorite(id));
      }, []);
      return <Story />;
    },
  ],
};

export default meta;
type Story = StoryObj<typeof FavoriteButton>;

export const NotFavorite: Story = {
  args: {
    coinId: 'bitcoin',
  },
};

export const Favorite: Story = {
  args: {
    coinId: 'bitcoin',
  },
  decorators: [
    (Story) => {
      const { addFavorite } = useAppStore.getState();
      useEffect(() => {
        addFavorite('bitcoin');
      }, []);
      return <Story />;
    },
  ],
};
