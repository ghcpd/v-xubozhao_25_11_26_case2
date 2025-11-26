import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

beforeEach(() => localStorage.clear());

test('persists todos to localStorage', async () => {
  const user = userEvent.setup();
  render(<App />);

  const input = screen.getByRole('textbox', { name: /todo input/i });
  const addBtn = screen.getByRole('button', { name: /add todo/i });

  await user.type(input, 'Persisted Todo');
  await user.click(addBtn);

  const stored = JSON.parse(localStorage.getItem('todos'));
  expect(stored).toHaveLength(1);
  expect(stored[0].text).toBe('Persisted Todo');
});
