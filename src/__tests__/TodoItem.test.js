import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TodoItem from '../components/TodoItem';

const sampleTodo = { id: 1, text: 'Sample', completed: false };

test('TodoItem edit and update behavior', async () => {
  const user = userEvent.setup();
  const onToggle = jest.fn();
  const onDelete = jest.fn();
  const onUpdate = jest.fn();

  render(<TodoItem todo={sampleTodo} onToggle={onToggle} onDelete={onDelete} onUpdate={onUpdate} />);

  // Toggle
  const checkbox = screen.getByRole('checkbox', { name: /toggle todo/i });
  await user.click(checkbox);
  expect(onToggle).toHaveBeenCalledWith(sampleTodo.id);

  // Edit
  // Click edit and update
  let editBtn = screen.getByRole('button', { name: /edit sample/i });
  await user.click(editBtn);

  const editInput = screen.getByRole('textbox', { name: /edit todo/i });
  await user.clear(editInput);
  await user.type(editInput, 'Updated todo');
  await user.keyboard('{Enter}');

  expect(onUpdate).toHaveBeenCalledWith(sampleTodo.id, 'Updated todo');

  // Cancel on empty input - re-query the edit button (label changed)
  editBtn = screen.getByRole('button', { name: /edit sample/i });
  await user.click(editBtn);
  const editInput2 = screen.getByRole('textbox', { name: /edit todo/i });
  await user.clear(editInput2);
  await user.keyboard('{Enter}');

  // onUpdate shouldn't be called again
  expect(onUpdate).toHaveBeenCalledTimes(1);
});
