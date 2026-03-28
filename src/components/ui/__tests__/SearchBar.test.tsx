import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { SearchBar } from '../SearchBar';

describe('SearchBar', () => {
  it('calls onSearch with debounce', async () => {
    const onSearch = vi.fn();
    render(<SearchBar onSearch={onSearch} />);
    const input = screen.getByPlaceholderText('Search coins...');
    fireEvent.change(input, { target: { value: 'bitcoin' } });
    await waitFor(() => expect(onSearch).toHaveBeenCalledWith('bitcoin'), { timeout: 600 });
  });
});
