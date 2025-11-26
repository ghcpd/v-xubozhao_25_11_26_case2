import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TodoItem from '../components/TodoItem';

const sampleTodo = {
  id: 1,
  text: 'Sample todo',
  completed: false,
  createdAt: new Date().toISOString(),
  priority: 'low'
};

describe('TodoItem', () => {
  test('renders todo text, priority badge and created date', () => {
    const onToggle = jest.fn();
    const onDelete = jest.fn();
    const onUpdate = jest.fn();

    render(<TodoItem todo={sampleTodo} onToggle={onToggle} onDelete={onDelete} onUpdate={onUpdate} />);

    expect(screen.getByText('Sample todo')).toBeInTheDocument();
    expect(screen.getByText(/LOW/i)).toBeInTheDocument();
    expect(screen.getByRole('checkbox')).toBeInTheDocument();
  });

  test('toggles checkbox', () => {
    const onToggle = jest.fn();
    render(<TodoItem todo={sampleTodo} onToggle={onToggle} onDelete={() => {}} onUpdate={() => {}} />);

    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    expect(onToggle).toHaveBeenCalledWith(1);
  });

  test('cancels edit on blur when empty', () => {
    const onUpdate = jest.fn();
    render(<TodoItem todo={sampleTodo} onToggle={() => {}} onDelete={() => {}} onUpdate={onUpdate} />);

    const text = screen.getByText('Sample todo');
    fireEvent.doubleClick(text);

    const input = screen.getByDisplayValue('Sample todo');
    fireEvent.change(input, { target: { value: '' } });
    fireEvent.blur(input);
    expect(onUpdate).not.toHaveBeenCalled();
  });

  
  test('saves edit on Enter', async () => {
    const onUpdate = jest.fn();
    render(<TodoItem todo={sampleTodo} onToggle={() => {}} onDelete={() => {}} onUpdate={onUpdate} />);

    const text = screen.getByText('Sample todo');
    fireEvent.doubleClick(text);
    const input = await screen.findByDisplayValue('Sample todo');
    fireEvent.change(input, { target: { value: 'Updated' } });
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });
    expect(onUpdate).toHaveBeenCalledWith(1, 'Updated');
  });

  test('cancels edit on Escape', async () => {
    const onUpdate = jest.fn();
    render(<TodoItem todo={sampleTodo} onToggle={() => {}} onDelete={() => {}} onUpdate={onUpdate} />);
    const text = screen.getByText('Sample todo');
    fireEvent.doubleClick(text);
    const input = await screen.findByRole('textbox');
    fireEvent.change(input, { target: { value: 'ShouldNotSave' } });
    fireEvent.keyDown(input, { key: 'Escape', code: 'Escape' });
    expect(onUpdate).not.toHaveBeenCalled();
  });
});
