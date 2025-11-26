import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import AddTodoForm from '../components/AddTodoForm';

describe('AddTodoForm', () => {
  test('adds a todo with text and priority', () => {
    const onAdd = jest.fn();
    render(<AddTodoForm onAdd={onAdd} />);

    const input = screen.getByPlaceholderText('Add a new todo...');
    const select = screen.getByLabelText('Priority');
    const addButton = screen.getByRole('button', { name: /add/i });

    fireEvent.change(input, { target: { value: 'Test todo' } });
    fireEvent.change(select, { target: { value: 'high' } });
    fireEvent.click(addButton);

    expect(onAdd).toHaveBeenCalledTimes(1);
    expect(onAdd).toHaveBeenCalledWith('Test todo', 'high');
    expect(input).toHaveFocus();
  });
});
