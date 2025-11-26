import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from '../App';

describe('Performance Test (simple)', () => {
  jest.setTimeout(30000);
  test('adds many todos without crashing', async () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Add a new todo...');
    const addBtn = screen.getByRole('button', { name: /add/i });
    const select = screen.getByLabelText('Priority');

    const count = 200;
    for (let i = 0; i < count; i++) {
      fireEvent.change(input, { target: { value: `Item ${i}` } });
      fireEvent.change(select, { target: { value: i % 3 === 0 ? 'high' : 'low' } });
      fireEvent.click(addBtn);
    }

    const items = screen.getAllByText(/Item/i);
    expect(items.length).toBeGreaterThanOrEqual(200);
  });
});
