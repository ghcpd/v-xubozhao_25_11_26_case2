import React from 'react';
import { render, screen } from '@testing-library/react';
import TodoList from './TodoList';

describe('TodoList Component', () => {
  const mockTodos = [
    {
      id: 1,
      text: 'Test todo 1',
      completed: false,
      createdAt: new Date().toISOString(),
      priority: 'medium'
    },
    {
      id: 2,
      text: 'Test todo 2',
      completed: true,
      createdAt: new Date().toISOString(),
      priority: 'medium'
    }
  ];

  test('renders empty state when no todos', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TodoList
        todos={[]}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
        filter="all"
      />
    );
    
    expect(screen.getByText('No todos found.')).toBeInTheDocument();
    expect(screen.getByText('Add one to get started!')).toBeInTheDocument();
  });

  test('shows custom empty message for active filter', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TodoList
        todos={[]}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
        filter="active"
      />
    );
    
    expect(screen.getByText('No active todos!')).toBeInTheDocument();
    expect(screen.getByText('Great job! Mark some completed todos as incomplete to show them here.')).toBeInTheDocument();
  });

  test('shows custom empty message for completed filter', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TodoList
        todos={[]}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
        filter="completed"
      />
    );
    
    expect(screen.getByText('No completed todos yet.')).toBeInTheDocument();
    expect(screen.getByText('Complete some todos to see them here.')).toBeInTheDocument();
  });

  test('renders todos when provided', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TodoList
        todos={mockTodos}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
        filter="all"
      />
    );
    
    expect(screen.getByText('Test todo 1')).toBeInTheDocument();
    expect(screen.getByText('Test todo 2')).toBeInTheDocument();
  });

  test('renders list with proper accessibility role', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TodoList
        todos={mockTodos}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
        filter="all"
      />
    );
    
    const list = screen.getByRole('list');
    expect(list).toBeInTheDocument();
    
    const listItems = screen.getAllByRole('listitem');
    expect(listItems.length).toBe(2);
  });

  test('renders correct number of TodoItems', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    const { container } = render(
      <TodoList
        todos={mockTodos}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
        filter="all"
      />
    );
    
    const todoItems = container.querySelectorAll('.todo-item');
    expect(todoItems.length).toBe(2);
  });

  test('passes props correctly to TodoItem components', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TodoList
        todos={mockTodos}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
        filter="all"
      />
    );
    
    const checkbox = screen.getAllByRole('checkbox')[0];
    checkbox.click();
    
    expect(mockOnToggle).toHaveBeenCalledWith(1);
  });
});
