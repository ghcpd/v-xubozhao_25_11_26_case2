import React from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';

beforeEach(() => {
  localStorage.clear();
});

test('Add, toggle, filter, and clear completed', async () => {
  const user = userEvent.setup();
  render(<App />);

  // Add todo
  const input = screen.getByRole('textbox', { name: /todo input/i });
  const addBtn = screen.getByRole('button', { name: /add todo/i });

  await user.type(input, 'Integration Todo');
  await user.click(addBtn);

  expect(await screen.findByText('Integration Todo')).toBeInTheDocument();

  // Toggle todo
  const toggleCheckbox = screen.getByRole('checkbox', { name: /toggle todo integration todo/i });
  await user.click(toggleCheckbox);

  // Filter completed within the filter bar
  const filterBar = screen.getByRole('tablist', { name: /filter todos/i });
  const completedBtn = within(filterBar).getByRole('button', { name: /completed/i });
  await user.click(completedBtn);

  expect(await screen.findByText('Integration Todo')).toBeInTheDocument();

  // Clear completed
  const clearBtn = screen.getByRole('button', { name: /clear completed/i });
  await user.click(clearBtn);

  expect(screen.queryByText('Integration Todo')).not.toBeInTheDocument();
});
