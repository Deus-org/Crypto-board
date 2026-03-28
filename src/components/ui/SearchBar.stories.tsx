import type { Meta, StoryObj } from '@storybook/react';
import { SearchBar } from './SearchBar';
import { useState } from 'react';

const meta: Meta<typeof SearchBar> = {
  title: 'UI/SearchBar',
  component: SearchBar,
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof SearchBar>;

const SearchBarWithState = () => {
  const [query, setQuery] = useState('');
  return (
    <div>
      <SearchBar onSearch={setQuery} />
      <p className="mt-4 text-sm">Searching for: {query}</p>
    </div>
  );
};

export const Default: Story = {
  render: () => <SearchBarWithState />,
};

export const CustomPlaceholder: Story = {
  args: {
    placeholder: 'Find your favorite coin...',
  },
};
