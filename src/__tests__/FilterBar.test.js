import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FilterBar from '../components/FilterBar';

test('FilterBar triggers filter change', async () => {
  const user = userEvent.setup();
  const onFilterChange = jest.fn();
  render(<FilterBar currentFilter="all" onFilterChange={onFilterChange} />);

  const activeBtn = screen.getByRole('button', { name: /active/i });

  await user.click(activeBtn);
  expect(onFilterChange).toHaveBeenCalledWith('active');
});
