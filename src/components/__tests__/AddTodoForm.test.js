import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import AddTodoForm from '../AddTodoForm';

describe('AddTodoForm', () => {
  test('add button disabled when input empty, enabled when has content and submits trimmed value', () => {
    const onAdd = jest.fn();
    render(<AddTodoForm onAdd={onAdd} />);

    const input = screen.getByPlaceholderText(/add a new todo/i);
    const button = screen.getByRole('button', { name: /add/i });

    expect(button).toBeDisabled();

    fireEvent.change(input, { target: { value: '  hello world  ' } });
    expect(button).not.toBeDisabled();

    fireEvent.click(button);

    expect(onAdd).toHaveBeenCalledTimes(1);
    expect(onAdd).toHaveBeenCalledWith('hello world');

    // input should be cleared
    expect(input.value).toBe('');
    expect(button).toBeDisabled();
  });
});
