import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import StatsPanel from './StatsPanel';

describe('StatsPanel Component', () => {
  test('renders statistics correctly', () => {
    const stats = { total: 5, active: 3, completed: 2 };
    render(<StatsPanel stats={stats} />);
    
    expect(screen.getByLabelText('5 total todos')).toBeInTheDocument();
    expect(screen.getByLabelText('3 active todos')).toBeInTheDocument();
    expect(screen.getByLabelText('2 completed todos')).toBeInTheDocument();
  });

  test('displays progress bar when todos exist', () => {
    const stats = { total: 10, active: 6, completed: 4 };
    render(<StatsPanel stats={stats} />);
    
    const progressBar = screen.getByRole('progressbar');
    expect(progressBar).toBeInTheDocument();
    expect(progressBar).toHaveAttribute('aria-valuenow', '40');
  });

  test('does not display progress bar when no todos', () => {
    const stats = { total: 0, active: 0, completed: 0 };
    render(<StatsPanel stats={stats} />);
    
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument();
  });

  test('calculates completion percentage correctly', () => {
    const stats = { total: 4, active: 1, completed: 3 };
    render(<StatsPanel stats={stats} />);
    
    const progressBar = screen.getByRole('progressbar');
    expect(progressBar).toHaveAttribute('aria-valuenow', '75');
    expect(screen.getByText('75%')).toBeInTheDocument();
  });

  test('shows 0% when no completed todos', () => {
    const stats = { total: 5, active: 5, completed: 0 };
    render(<StatsPanel stats={stats} />);
    
    const progressBar = screen.getByRole('progressbar');
    expect(progressBar).toHaveAttribute('aria-valuenow', '0');
  });

  test('shows 100% when all todos completed', () => {
    const stats = { total: 3, active: 0, completed: 3 };
    render(<StatsPanel stats={stats} />);
    
    const progressBar = screen.getByRole('progressbar');
    expect(progressBar).toHaveAttribute('aria-valuenow', '100');
    expect(screen.getByText('100%')).toBeInTheDocument();
  });

  test('has proper ARIA region label', () => {
    const stats = { total: 5, active: 3, completed: 2 };
    render(<StatsPanel stats={stats} />);
    
    const statsPanel = screen.getByRole('region');
    expect(statsPanel).toHaveAttribute('aria-label', 'Todo statistics');
  });

  test('displays icons for each stat', () => {
    const stats = { total: 5, active: 3, completed: 2 };
    render(<StatsPanel stats={stats} />);
    
    const statsPanel = screen.getByRole('region');
    expect(statsPanel.textContent).toContain('📊');
    expect(statsPanel.textContent).toContain('⏳');
    expect(statsPanel.textContent).toContain('✅');
  });
});
