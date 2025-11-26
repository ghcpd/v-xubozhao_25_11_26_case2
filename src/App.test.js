import React from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('App integration', () => {
  beforeEach(() => {
    // clear localStorage before each test
    window.localStorage.clear();
  });

  it('adds, toggles, filters, and clears completed todos', () => {
    render(<App />);

    const input = screen.getByLabelText(/todo input/i);
    const addButton = screen.getByRole('button', { name: /add todo/i });

    // Add two todos
    fireEvent.change(input, { target: { value: 'Task 1' } });
    fireEvent.click(addButton);

    fireEvent.change(input, { target: { value: 'Task 2' } });
    fireEvent.click(addButton);

    // Both todos should be present
    expect(screen.getByText('Task 1')).toBeInTheDocument();
    expect(screen.getByText('Task 2')).toBeInTheDocument();

    // Mark Task 1 as completed
    const task1Checkbox = screen.getByLabelText(/Toggle todo Task 1/i);
    fireEvent.click(task1Checkbox);

    // Filtering - show only completed
    const filterBar = screen.getByRole('tablist', { name: /filter todos/i });
    const completedFilter = within(filterBar).getByRole('button', { name: /completed/i });
    fireEvent.click(completedFilter);

    expect(screen.queryByText('Task 2')).toBeNull();
    expect(screen.getByText('Task 1')).toBeInTheDocument();

    // Clear completed
    const clearButton = screen.getByText(/Clear Completed/i);
    fireEvent.click(clearButton);

    // Completed should be removed
    expect(screen.queryByText('Task 1')).toBeNull();
  });

  it('edits and deletes todo in an end-to-end flow', async () => {
    const user = userEvent.setup();
    render(<App />);

    const input = screen.getByLabelText(/todo input/i);
    const addButton = screen.getByRole('button', { name: /add todo/i });
    
    await user.type(input, 'Original Task');
    await user.click(addButton);

    const todoText = screen.getByText('Original Task');
    // Edit: double click to edit
    await user.dblClick(todoText);
    const editInput = screen.getByLabelText(/edit todo/i);
    await user.clear(editInput);
    await user.type(editInput, 'Edited Task');
    await user.keyboard('{Enter}');

    expect(screen.getByText('Edited Task')).toBeInTheDocument();

    // Delete
    const deleteBtn = screen.getByRole('button', { name: /Delete Edited Task/i });
    await user.click(deleteBtn);

    expect(screen.queryByText('Edited Task')).toBeNull();
  });
});
