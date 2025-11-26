import React from 'react';
import { render, screen } from '@testing-library/react';
import StatsPanel from '../components/StatsPanel';

describe('StatsPanel', () => {
  test('shows stats correctly', () => {
    const stats = { total: 3, active: 2, completed: 1 };
    render(<StatsPanel stats={stats} />);

    expect(screen.getByText('Total:')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('Active:')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('Completed:')).toBeInTheDocument();
    expect(screen.getByText('1')).toBeInTheDocument();
  });
});
