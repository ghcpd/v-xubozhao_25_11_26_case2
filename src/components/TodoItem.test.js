import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TodoItem from './TodoItem';

const baseTodo = {
  id: 1,
  text: 'Sample todo',
  completed: false,
  priority: 'medium',
};

function setup(overrides = {}) {
  const todo = { ...baseTodo, ...overrides };
  const onToggle = jest.fn();
  const onDelete = jest.fn();
  const onUpdate = jest.fn();
  const onPriorityChange = jest.fn();
  render(
    <TodoItem
      todo={todo}
      onToggle={onToggle}
      onDelete={onDelete}
      onUpdate={onUpdate}
      onPriorityChange={onPriorityChange}
    />
  );
  return { onToggle, onDelete, onUpdate, onPriorityChange };
}

test('renders todo text and toggles completion', async () => {
  const user = userEvent.setup();
  const { onToggle } = setup();

  const checkbox = screen.getByRole('checkbox', { name: /sample todo/i });
  await user.click(checkbox);
  expect(onToggle).toHaveBeenCalledWith(1);
});

test('enters edit mode via double click or keyboard and saves changes', async () => {
  const user = userEvent.setup();
  const { onUpdate, onPriorityChange } = setup();

  const content = screen.getByRole('button', { name: /edit sample todo/i });
  await user.dblClick(content);

  const input = screen.getByDisplayValue('Sample todo');
  await user.clear(input);
  await user.type(input, 'Edited todo');
  const select = screen.getByLabelText(/change priority/i);
  await user.selectOptions(select, 'high');

  await user.click(screen.getByText(/save/i));

  expect(onUpdate).toHaveBeenCalledWith(1, 'Edited todo');
  expect(onPriorityChange).toHaveBeenCalledWith(1, 'high');
});

test('cancel edit reverts changes and escape cancels', async () => {
  const user = userEvent.setup();
  const { onUpdate } = setup();

  const content = screen.getByRole('button', { name: /edit sample todo/i });
  await user.dblClick(content);

  const input = screen.getByDisplayValue('Sample todo');
  await user.clear(input);
  await user.type(input, 'Will cancel');

  await user.click(screen.getByText(/cancel/i));

  expect(onUpdate).not.toHaveBeenCalled();
  expect(screen.getByText('Sample todo')).toBeInTheDocument();

  // Re-enter edit mode and cancel via Escape
  await user.dblClick(content);
  const input2 = screen.getByDisplayValue('Sample todo');
  await user.type(input2, 'Another change');
  await user.keyboard('{Escape}');
  expect(onUpdate).not.toHaveBeenCalled();
});

test('keyboard enter/space on content triggers edit mode', async () => {
  const user = userEvent.setup();
  setup();

  const content = screen.getByRole('button', { name: /edit sample todo/i });
  await user.keyboard('{Tab}');
  expect(content).toHaveFocus();
  await user.keyboard('{Enter}');
  expect(screen.getByDisplayValue('Sample todo')).toBeInTheDocument();
});
