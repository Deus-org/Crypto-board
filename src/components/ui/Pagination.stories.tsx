import type { Meta, StoryObj } from '@storybook/react';
import { Pagination } from './Pagination';
import { useState } from 'react';

const meta: Meta<typeof Pagination> = {
  title: 'UI/Pagination',
  component: Pagination,
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof Pagination>;

const PaginationWithState = ({ totalPages, initialPage = 1 }: { totalPages: number; initialPage?: number }) => {
  const [page, setPage] = useState(initialPage);
  return <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />;
};

export const FivePages: Story = {
  render: () => <PaginationWithState totalPages={5} />,
};

export const TenPages: Story = {
  render: () => <PaginationWithState totalPages={10} />,
};

export const ManyPages: Story = {
  render: () => <PaginationWithState totalPages={20} />,
};
