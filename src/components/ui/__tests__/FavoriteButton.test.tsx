import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FavoriteButton } from '../FavoriteButton';
import { useAppStore } from '../../../store/useAppStore';

vi.mock('../../../store/useAppStore', () => ({
  useAppStore: vi.fn(),
}));

const mockAddFavorite = vi.fn();
const mockRemoveFavorite = vi.fn();

describe('FavoriteButton', () => {
  beforeEach(() => {
    (useAppStore as any).mockReturnValue({
      favorites: [],
      addFavorite: mockAddFavorite,
      removeFavorite: mockRemoveFavorite,
    });
    mockAddFavorite.mockClear();
    mockRemoveFavorite.mockClear();
  });

  it('calls addFavorite when star clicked', () => {
    render(<FavoriteButton coinId="bitcoin" />);
    fireEvent.click(screen.getByText('☆'));
    expect(mockAddFavorite).toHaveBeenCalledWith('bitcoin');
  });
});
