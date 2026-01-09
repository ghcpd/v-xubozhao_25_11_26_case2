import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import TodoList from './TodoList';

describe('TodoList Component', () => {
  const mockTodos = [
    {
      id: 1,
      text: 'First todo',
      completed: false,
      createdAt: new Date().toISOString(),
      priority: 'medium'
    },
    {
      id: 2,
      text: 'Second todo',
      completed: true,
      createdAt: new Date().toISOString(),
      priority: 'high'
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
      />
    );
    
    expect(screen.getByText('No todos yet!')).toBeInTheDocument();
    expect(screen.getByText('Start by adding your first task above.')).toBeInTheDocument();
  });

  test('renders list of todos', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TodoList
        todos={mockTodos}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    expect(screen.getByText('First todo')).toBeInTheDocument();
    expect(screen.getByText('Second todo')).toBeInTheDocument();
  });

  test('renders correct number of todos', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TodoList
        todos={mockTodos}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const list = screen.getByRole('list');
    expect(list).toHaveAttribute('aria-label', 'Todo list with 2 items');
  });

  test('renders single item with correct aria label', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TodoList
        todos={[mockTodos[0]]}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const list = screen.getByRole('list');
    expect(list).toHaveAttribute('aria-label', 'Todo list with 1 item');
  });

  test('passes correct props to TodoItem components', () => {
    const mockOnToggle = jest.fn();
    const mockOnDelete = jest.fn();
    const mockOnUpdate = jest.fn();
    
    render(
      <TodoList
        todos={mockTodos}
        onToggle={mockOnToggle}
        onDelete={mockOnDelete}
        onUpdate={mockOnUpdate}
      />
    );
    
    const checkboxes = screen.getAllByRole('checkbox');
    expect(checkboxes).toHaveLength(2);
  });
});
