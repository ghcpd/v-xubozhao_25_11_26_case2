import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App';

beforeEach(() => {
  localStorage.clear();
});

describe('App integration', () => {
  test('can add a todo and stats update', () => {
    render(<App />);

    const input = screen.getByPlaceholderText(/add a new todo/i);
    const addBtn = screen.getByRole('button', { name: /add/i });

    fireEvent.change(input, { target: { value: 'Integration test' } });
    fireEvent.click(addBtn);

    expect(screen.getByText(/integration test/i)).toBeInTheDocument();
    // make sure Total shows 1
    const totalLabel = screen.getByText(/total:/i);
    expect(totalLabel.nextElementSibling).toHaveTextContent('1');
  });
});
