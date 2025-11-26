import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import FilterBar from '../components/FilterBar';

describe('FilterBar', () => {
  test('renders filter buttons and triggers change', () => {
    const onFilterChange = jest.fn();
    render(<FilterBar currentFilter="all" onFilterChange={onFilterChange} />);

    const activeButton = screen.getByRole('button', { name: /Active/i });
    fireEvent.click(activeButton);
    expect(onFilterChange).toHaveBeenCalledWith('active');
  });
});
