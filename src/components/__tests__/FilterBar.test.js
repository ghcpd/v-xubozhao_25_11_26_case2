import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import FilterBar from '../FilterBar';

describe('FilterBar', () => {
  test('renders filters and calls onFilterChange', () => {
    const onFilterChange = jest.fn();
    render(<FilterBar currentFilter="all" onFilterChange={onFilterChange} />);

    const allBtn = screen.getByRole('button', { name: /all/i });
    const activeBtn = screen.getByRole('button', { name: /active/i });

    expect(allBtn).toHaveClass('active');

    fireEvent.click(activeBtn);
    expect(onFilterChange).toHaveBeenCalledWith('active');
  });
});
