import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TodoItem from '../TodoItem';

const sample = { id: 1, text: 'Sample task', completed: false };

describe('TodoItem', () => {
  test('toggle checkbox calls onToggle', () => {
    const onToggle = jest.fn();
    render(<TodoItem todo={sample} onToggle={onToggle} onDelete={() => {}} onUpdate={() => {}} />);

    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    expect(onToggle).toHaveBeenCalledTimes(1);
  });

  test('entering edit mode and saving updates value, clearing and blurring cancels', () => {
    const onUpdate = jest.fn();
    const onDelete = jest.fn();
    const { rerender } = render(<TodoItem todo={{ ...sample }} onToggle={() => {}} onDelete={onDelete} onUpdate={onUpdate} />);

    // open editor
    const editBtn = screen.getByRole('button', { name: /edit sample task/i });
    fireEvent.click(editBtn);

    const input = screen.getByDisplayValue(/sample task/i);
    // save by Enter (trimmed)
    fireEvent.change(input, { target: { value: '  updated  ' } });
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

    expect(onUpdate).toHaveBeenCalledWith(1, 'updated');

    // re-open and clear -> blur -> should cancel and restore previous text
    // simulate parent updating the todo prop after onUpdate
    rerender(<TodoItem todo={{ ...sample, text: 'updated' }} onToggle={() => {}} onDelete={onDelete} onUpdate={onUpdate} />);
    fireEvent.click(screen.getByRole('button', { name: /edit updated/i }));
    const input2 = screen.getByDisplayValue(/updated/i);
    fireEvent.change(input2, { target: { value: '' } });
    fireEvent.blur(input2);

    // after cancel, the text should exist as a non-input element
    expect(screen.getByText(/updated|Sample task/i)).toBeInTheDocument();
  });
});
