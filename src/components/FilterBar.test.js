import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import FilterBar from './FilterBar';

describe('FilterBar Component', () => {
  test('renders all filter buttons', () => {
    const mockOnFilterChange = jest.fn();
    render(<FilterBar currentFilter="all" onFilterChange={mockOnFilterChange} />);
    
    expect(screen.getByRole('button', { name: /show all todos/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /show active todos/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /show completed todos/i })).toBeInTheDocument();
  });

  test('marks current filter as active', () => {
    const mockOnFilterChange = jest.fn();
    render(<FilterBar currentFilter="active" onFilterChange={mockOnFilterChange} />);
    
    const activeButton = screen.getByRole('button', { name: /show active todos/i });
    expect(activeButton).toHaveClass('active');
    expect(activeButton).toHaveAttribute('aria-pressed', 'true');
  });

  test('calls onFilterChange when button is clicked', () => {
    const mockOnFilterChange = jest.fn();
    render(<FilterBar currentFilter="all" onFilterChange={mockOnFilterChange} />);
    
    const completedButton = screen.getByRole('button', { name: /show completed todos/i });
    fireEvent.click(completedButton);
    
    expect(mockOnFilterChange).toHaveBeenCalledWith('completed');
  });

  test('displays filter icons', () => {
    const mockOnFilterChange = jest.fn();
    render(<FilterBar currentFilter="all" onFilterChange={mockOnFilterChange} />);
    
    const allButton = screen.getByRole('button', { name: /show all todos/i });
    expect(allButton.textContent).toContain('📋');
  });

  test('has proper ARIA role', () => {
    const mockOnFilterChange = jest.fn();
    render(<FilterBar currentFilter="all" onFilterChange={mockOnFilterChange} />);
    
    const filterBar = screen.getByRole('group');
    expect(filterBar).toHaveAttribute('aria-label', 'Filter todos by status');
  });
});
