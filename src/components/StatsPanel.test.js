import React from 'react';
import { render, screen } from '@testing-library/react';
import StatsPanel from './StatsPanel';

describe('StatsPanel Component', () => {
  test('renders stats panel with all labels', () => {
    const stats = { total: 5, active: 3, completed: 2 };
    render(<StatsPanel stats={stats} />);
    
    expect(screen.getByText('Total:')).toBeInTheDocument();
    expect(screen.getByText('Active:')).toBeInTheDocument();
    expect(screen.getByText('Completed:')).toBeInTheDocument();
  });

  test('displays correct stat values', () => {
    const stats = { total: 5, active: 3, completed: 2 };
    render(<StatsPanel stats={stats} />);
    
    expect(screen.getByLabelText('Total todos: 5')).toHaveTextContent('5');
    expect(screen.getByLabelText('Active todos: 3')).toHaveTextContent('3');
    expect(screen.getByLabelText('Completed todos: 2')).toHaveTextContent('2');
  });

  test('renders zero values correctly', () => {
    const stats = { total: 0, active: 0, completed: 0 };
    render(<StatsPanel stats={stats} />);
    
    expect(screen.getByLabelText('Total todos: 0')).toHaveTextContent('0');
    expect(screen.getByLabelText('Active todos: 0')).toHaveTextContent('0');
    expect(screen.getByLabelText('Completed todos: 0')).toHaveTextContent('0');
  });

  test('renders with proper accessibility attributes', () => {
    const stats = { total: 5, active: 3, completed: 2 };
    render(<StatsPanel stats={stats} />);
    
    const panel = screen.getByRole('region', { name: 'Statistics' });
    expect(panel).toBeInTheDocument();
  });

  test('has proper aria-label on stat values', () => {
    const stats = { total: 10, active: 7, completed: 3 };
    render(<StatsPanel stats={stats} />);
    
    expect(screen.getByLabelText('Total todos: 10')).toBeInTheDocument();
    expect(screen.getByLabelText('Active todos: 7')).toBeInTheDocument();
    expect(screen.getByLabelText('Completed todos: 3')).toBeInTheDocument();
  });

  test('renders three stat items', () => {
    const stats = { total: 5, active: 3, completed: 2 };
    const { container } = render(<StatsPanel stats={stats} />);
    
    const statItems = container.querySelectorAll('.stat-item');
    expect(statItems.length).toBe(3);
  });

  test('displays stats in correct order', () => {
    const stats = { total: 5, active: 3, completed: 2 };
    const { container } = render(<StatsPanel stats={stats} />);
    
    const labels = container.querySelectorAll('.stat-label');
    expect(labels[0]).toHaveTextContent('Total:');
    expect(labels[1]).toHaveTextContent('Active:');
    expect(labels[2]).toHaveTextContent('Completed:');
  });
});
