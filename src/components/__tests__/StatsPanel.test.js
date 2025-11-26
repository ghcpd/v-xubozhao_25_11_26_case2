import React from 'react';
import { render, screen } from '@testing-library/react';
import StatsPanel from '../StatsPanel';

describe('StatsPanel', () => {
  test('displays the provided stats', () => {
    render(<StatsPanel stats={{ total: 3, active: 2, completed: 1 }} />);

    expect(screen.getByText(/total/i)).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('1')).toBeInTheDocument();
  });
});
