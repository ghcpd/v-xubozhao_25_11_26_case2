import React from 'react';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import App from '../App';

describe('App integration', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('adds, completes, filters, and clears todos', async () => {
    render(<App />);

    const input = screen.getByPlaceholderText('Add a new todo...');
    const addBtn = screen.getByRole('button', { name: /add/i });
    const select = screen.getByLabelText('Priority');

    // Add two todos
    fireEvent.change(input, { target: { value: 'Todo 1' } });
    fireEvent.change(select, { target: { value: 'low' } });
    fireEvent.click(addBtn);

    fireEvent.change(input, { target: { value: 'Todo 2' } });
    fireEvent.change(select, { target: { value: 'high' } });
    fireEvent.click(addBtn);

    expect(screen.getByText('Todo 1')).toBeInTheDocument();
    expect(screen.getByText('Todo 2')).toBeInTheDocument();

    // Complete Todo 1
    const checkboxes = screen.getAllByRole('checkbox');
    fireEvent.click(checkboxes[0]);

    // Filter completed (choose filter button specifically vs Clear Completed)
    const filterBar = screen.getByRole('group', { name: /todo-filters/i });
    const completedBtn = within(filterBar).getByRole('button', { name: /completed/i });
    fireEvent.click(completedBtn);
    await waitFor(() => expect(screen.getByText('Todo 1')).toBeInTheDocument());
    expect(screen.queryByText('Todo 2')).not.toBeInTheDocument();

    // Clear completed
    const clearBtn = screen.getByRole('button', { name: /Clear Completed/i });
    fireEvent.click(clearBtn);
    await waitFor(() => expect(screen.queryByText('Todo 1')).not.toBeInTheDocument());
  });
});
