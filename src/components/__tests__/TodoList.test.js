import React from 'react';
import { render, screen } from '@testing-library/react';
import TodoList from '../TodoList';

describe('TodoList', () => {
  test('shows empty message when no todos', () => {
    render(<TodoList todos={[]} onToggle={() => {}} onDelete={() => {}} onUpdate={() => {}} />);
    expect(screen.getByText(/no todos found/i)).toBeInTheDocument();
  });

  test('renders todo items when present', () => {
    const todos = [{ id: 1, text: 'task 1', completed: false }];
    render(<TodoList todos={todos} onToggle={() => {}} onDelete={() => {}} onUpdate={() => {}} />);
    expect(screen.getByText(/task 1/i)).toBeInTheDocument();
  });
});
