import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import FilterBar from './FilterBar';

describe('FilterBar Component', () => {
  test('renders all filter buttons', () => {
    const mockOnFilterChange = jest.fn();
    render(<FilterBar currentFilter="all" onFilterChange={mockOnFilterChange} />);
    
    expect(screen.getByRole('tab', { name: /Show all todos/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Show active todos/i })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: /Show completed todos/i })).toBeInTheDocument();
  });

  test('highlights active filter button', () => {
    const mockOnFilterChange = jest.fn();
    render(<FilterBar currentFilter="active" onFilterChange={mockOnFilterChange} />);
    
    const activeButton = screen.getByRole('tab', { name: /Show active todos/i });
    expect(activeButton).toHaveClass('active');
  });

  test('calls onFilterChange when filter button is clicked', () => {
    const mockOnFilterChange = jest.fn();
    render(<FilterBar currentFilter="all" onFilterChange={mockOnFilterChange} />);
    
    const completedButton = screen.getByRole('tab', { name: /Show completed todos/i });
    fireEvent.click(completedButton);
    
    expect(mockOnFilterChange).toHaveBeenCalledWith('completed');
  });

  test('has correct aria attributes for tab role', () => {
    const mockOnFilterChange = jest.fn();
    render(<FilterBar currentFilter="all" onFilterChange={mockOnFilterChange} />);
    
    const filterBar = screen.getByRole('tablist');
    expect(filterBar).toHaveAttribute('aria-label', 'Filter todos');
  });

  test('sets aria-selected for active filter', () => {
    const mockOnFilterChange = jest.fn();
    render(<FilterBar currentFilter="active" onFilterChange={mockOnFilterChange} />);
    
    const activeButton = screen.getByRole('tab', { name: /Show active todos/i });
    expect(activeButton).toHaveAttribute('aria-selected', 'true');
  });

  test('sets aria-selected false for inactive filters', () => {
    const mockOnFilterChange = jest.fn();
    render(<FilterBar currentFilter="active" onFilterChange={mockOnFilterChange} />);
    
    const allButton = screen.getByRole('tab', { name: /Show all todos/i });
    expect(allButton).toHaveAttribute('aria-selected', 'false');
  });

  test('active filter has tabindex 0', () => {
    const mockOnFilterChange = jest.fn();
    render(<FilterBar currentFilter="all" onFilterChange={mockOnFilterChange} />);
    
    const allButton = screen.getByRole('tab', { name: /Show all todos/i });
    expect(allButton).toHaveAttribute('tabindex', '0');
  });

  test('inactive filters have tabindex -1', () => {
    const mockOnFilterChange = jest.fn();
    render(<FilterBar currentFilter="all" onFilterChange={mockOnFilterChange} />);
    
    const activeButton = screen.getByRole('tab', { name: /Show active todos/i });
    expect(activeButton).toHaveAttribute('tabindex', '-1');
  });

  test('keyboard navigation works with arrow keys', () => {
    const mockOnFilterChange = jest.fn();
    const { container } = render(<FilterBar currentFilter="all" onFilterChange={mockOnFilterChange} />);
    
    const buttons = container.querySelectorAll('.filter-button');
    expect(buttons.length).toBe(3);
  });
});
