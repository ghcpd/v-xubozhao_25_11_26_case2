import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import AddTodoForm from './AddTodoForm';

describe('AddTodoForm', () => {
  it('disables Add button when input is empty and enables when typing', () => {
    const onAdd = jest.fn();
    render(<AddTodoForm onAdd={onAdd} />);

    const input = screen.getByLabelText(/todo input/i);
    const button = screen.getByRole('button', { name: /add todo/i });

    expect(button).toBeDisabled();

    fireEvent.change(input, { target: { value: 'Test Todo' } });
    expect(button).toBeEnabled();

    fireEvent.click(button);
    expect(onAdd).toHaveBeenCalledWith('Test Todo');
    expect(input.value).toBe('');
  });
});
