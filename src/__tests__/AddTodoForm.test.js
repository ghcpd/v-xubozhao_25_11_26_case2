import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AddTodoForm from '../components/AddTodoForm';

test('AddTodoForm disables Add button and adds todo', async () => {
  const user = userEvent.setup();
  const onAdd = jest.fn();
  render(<AddTodoForm onAdd={onAdd} />);

  const input = screen.getByRole('textbox', { name: /todo input/i });
  const button = screen.getByRole('button', { name: /add todo/i });

  expect(button).toBeDisabled();

  await user.type(input, 'Test todo');
  expect(button).toBeEnabled();

  await user.click(button);
  expect(onAdd).toHaveBeenCalledWith('Test todo');
  expect(input).toHaveValue('');
});
