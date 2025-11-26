import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import FilterBar from './FilterBar';

describe('FilterBar', () => {
  it('renders filters and triggers onFilterChange', () => {
    const onFilterChange = jest.fn();
    render(<FilterBar currentFilter="all" onFilterChange={onFilterChange} />);

    const activeBtn = screen.getByRole('button', { name: /active/i });
    fireEvent.click(activeBtn);
    expect(onFilterChange).toHaveBeenCalledWith('active');
  });
});
