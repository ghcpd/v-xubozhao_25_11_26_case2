import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TodoItem from './TodoItem';

describe('TodoItem Component', () => {
  const mockTodo = {
    id: 1,
    text: 'Test todo',
    completed: false,
    createdAt: new Date().toISOString(),
    priority: 'medium'
  };

  test('renders todo text and checkbox', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    expect(screen.getByText('Test todo')).toBeInTheDocument();
    expect(screen.getByRole('checkbox')).toBeInTheDocument();
  });

  test('renders edit and delete buttons', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    expect(screen.getByRole('button', { name: /Edit "Test todo"/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Delete "Test todo"/i })).toBeInTheDocument();
  });

  test('calls onToggle when checkbox is clicked', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    
    expect(mockOnToggle).toHaveBeenCalledWith(1);
  });

  test('enters edit mode when text is double-clicked', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const text = screen.getByText('Test todo');
    fireEvent.doubleClick(text);
    
    const input = screen.getByRole('textbox');
    expect(input).toBeInTheDocument();
    expect(input).toHaveValue('Test todo');
  });

  test('saves changes when edit input is blurred', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const text = screen.getByText('Test todo');
    fireEvent.doubleClick(text);
    
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'Updated todo' } });
    fireEvent.blur(input);
    
    expect(mockOnUpdate).toHaveBeenCalledWith(1, 'Updated todo');
  });

  test('saves changes when Enter is pressed in edit mode', async () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const text = screen.getByText('Test todo');
    fireEvent.doubleClick(text);
    
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: 'Updated todo' } });
    await userEvent.keyboard('{Enter}');
    
    expect(mockOnUpdate).toHaveBeenCalledWith(1, 'Updated todo');
  });

  test('cancels edit mode when Escape is pressed', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const text = screen.getByText('Test todo');
    fireEvent.doubleClick(text);
    
    const input = screen.getByRole('textbox');
    fireEvent.keyDown(input, { key: 'Escape' });
    
    expect(screen.getByText('Test todo')).toBeInTheDocument();
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
  });

  test('shows error when trying to save empty text', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const text = screen.getByText('Test todo');
    fireEvent.doubleClick(text);
    
    const input = screen.getByRole('textbox');
    fireEvent.change(input, { target: { value: '' } });
    fireEvent.blur(input);
    
    expect(screen.getByText('Todo text cannot be empty.')).toBeInTheDocument();
  });

  test('shows error when text exceeds character limit', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const text = screen.getByText('Test todo');
    fireEvent.doubleClick(text);
    
    const input = screen.getByRole('textbox');
    const longText = 'a'.repeat(256);
    fireEvent.change(input, { target: { value: longText } });
    fireEvent.blur(input);
    
    expect(screen.getByText('Todo text must be less than 255 characters.')).toBeInTheDocument();
  });

  test('does not update if text is the same', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const text = screen.getByText('Test todo');
    fireEvent.doubleClick(text);
    
    const input = screen.getByRole('textbox');
    fireEvent.blur(input);
    
    expect(mockOnUpdate).not.toHaveBeenCalled();
  });

  test('calls onDelete with confirmation', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    window.confirm = jest.fn(() => true);
    
    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const deleteButton = screen.getByRole('button', { name: /Delete "Test todo"/i });
    fireEvent.click(deleteButton);
    
    expect(window.confirm).toHaveBeenCalled();
    expect(mockOnDelete).toHaveBeenCalledWith(1);
  });

  test('does not call onDelete when confirmation is denied', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    window.confirm = jest.fn(() => false);
    
    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const deleteButton = screen.getByRole('button', { name: /Delete "Test todo"/i });
    fireEvent.click(deleteButton);
    
    expect(mockOnDelete).not.toHaveBeenCalled();
  });

  test('renders completed state styling', () => {
    const completedTodo = { ...mockTodo, completed: true };
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    const { container } = render(
      <TodoItem
        todo={completedTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const todoItem = container.querySelector('.todo-item');
    expect(todoItem).toHaveClass('completed');
  });

  test('has proper accessibility attributes', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toHaveAttribute('aria-label', 'Mark "Test todo" as complete');
  });
});
