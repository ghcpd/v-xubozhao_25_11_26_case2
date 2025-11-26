import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TodoItem from './TodoItem';

describe('TodoItem', () => {
  const baseTodo = { id: 1, text: 'Do laundry', completed: false };

  it('allows editing and saving via Enter key', () => {
    const onUpdate = jest.fn();
    const onDelete = jest.fn();
    const onToggle = jest.fn();

    render(<TodoItem todo={baseTodo} onToggle={onToggle} onDelete={onDelete} onUpdate={onUpdate} />);

    const textNode = screen.getByText('Do laundry');
    fireEvent.doubleClick(textNode);

    const editInput = screen.getByLabelText(/edit todo/i);
    expect(editInput).toBeInTheDocument();

    fireEvent.change(editInput, { target: { value: 'Do dishes' } });
    fireEvent.keyDown(editInput, { key: 'Enter', code: 'Enter' });

    expect(onUpdate).toHaveBeenCalledWith(1, 'Do dishes');
  });

  it('cancels edit on Escape and reverts to original text', () => {
    const onUpdate = jest.fn();
    const onDelete = jest.fn();
    const onToggle = jest.fn();

    render(<TodoItem todo={baseTodo} onToggle={onToggle} onDelete={onDelete} onUpdate={onUpdate} />);

    const textNode = screen.getByText('Do laundry');
    fireEvent.doubleClick(textNode);

    const editInput = screen.getByLabelText(/edit todo/i);
    fireEvent.change(editInput, { target: { value: '' } });
    fireEvent.keyDown(editInput, { key: 'Escape', code: 'Escape' });

    expect(onUpdate).not.toHaveBeenCalled();
    expect(screen.queryByLabelText(/edit todo/i)).toBeNull();
  });
});
