import React from 'react';
import { render, screen, within, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

beforeEach(() => {
  localStorage.clear();
});

test('allows adding, completing, filtering, searching, and clearing todos with priorities', async () => {
  const user = userEvent.setup();
  render(<App />);

  const input = screen.getByTestId('add-todo-input');
  const prioritySelect = screen.getByTestId('priority-select');
  const addButton = screen.getByTestId('add-todo-button');

  await user.type(input, 'Write tests');
  await user.selectOptions(prioritySelect, 'high');
  await user.click(addButton);

  await user.clear(input);
  await user.type(input, 'Review PR');
  await user.selectOptions(prioritySelect, 'low');
  await user.click(addButton);

  expect(screen.getByTestId('stats-total')).toHaveTextContent('2');
  expect(screen.getByTestId('stats-active')).toHaveTextContent('2');

  const todoItems = screen.getAllByTestId('todo-item');
  expect(within(todoItems[0]).getByTestId('todo-text')).toHaveTextContent('Write tests');

  const toggleWriteTests = screen.getByRole('checkbox', { name: /write tests/i });
  await user.click(toggleWriteTests);

  expect(screen.getByTestId('stats-active')).toHaveTextContent('1');
  expect(screen.getByTestId('stats-completed')).toHaveTextContent('1');
  expect(screen.getByTestId('stats-progress-label')).toHaveTextContent('50%');

  await user.click(screen.getByTestId('filter-completed'));
  const completedList = screen.getAllByTestId('todo-item');
  expect(completedList).toHaveLength(1);
  expect(within(completedList[0]).getByTestId('todo-text')).toHaveTextContent('Write tests');

  await user.click(screen.getByTestId('filter-all'));
  const searchInput = screen.getByTestId('todo-search-input');
  await user.type(searchInput, 'Review');
  const filteredItems = screen.getAllByTestId('todo-item');
  expect(filteredItems).toHaveLength(1);
  expect(within(filteredItems[0]).getByTestId('todo-text')).toHaveTextContent('Review PR');

  await user.click(screen.getByText(/clear completed/i));
  expect(screen.queryByText(/Write tests/i)).not.toBeInTheDocument();
  expect(screen.getByTestId('stats-total')).toHaveTextContent('1');
  expect(screen.getByTestId('stats-completed')).toHaveTextContent('0');
});

test.skip('supports editing todo text and priority', async () => {
  const user = userEvent.setup();
  render(<App />);

  const input = screen.getByTestId('add-todo-input');
  const prioritySelect = screen.getByTestId('priority-select');
  const addButton = screen.getByTestId('add-todo-button');

  await user.type(input, 'Initial todo');
  await user.selectOptions(prioritySelect, 'medium');
  await user.click(addButton);

  const todoText = screen.getByTestId('todo-text');
  await user.dblClick(todoText);

  const editInput = screen.getByDisplayValue('Initial todo');
  await user.clear(editInput);
  await user.type(editInput, 'Updated todo');
  const editPrioritySelect = screen.getByLabelText(/change priority/i);
  await user.selectOptions(editPrioritySelect, 'low');

  await user.click(screen.getByText(/save/i));

  await waitFor(() => expect(screen.getByTestId('todo-text')).toHaveTextContent('Updated todo'));
  expect(screen.getByTestId('todo-priority-badge')).toHaveTextContent('low');
});
