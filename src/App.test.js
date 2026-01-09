import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

// Mock localStorage
const localStorageMock = (() => {
  let store = {};
  return {
    getItem: (key) => store[key] || null,
    setItem: (key, value) => {
      store[key] = value.toString();
    },
    clear: () => {
      store = {};
    },
    removeItem: (key) => {
      delete store[key];
    }
  };
})();

global.localStorage = localStorageMock;

describe('App Component', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('renders app header and title', () => {
    render(<App />);
    expect(screen.getByText('Todo Application')).toBeInTheDocument();
    expect(screen.getByText('Manage your tasks efficiently')).toBeInTheDocument();
  });

  test('renders empty state initially', () => {
    render(<App />);
    expect(screen.getByText('No todos yet!')).toBeInTheDocument();
  });

  test('adds a new todo', () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Add a new todo...');
    const addButton = screen.getByRole('button', { name: /add todo/i });

    fireEvent.change(input, { target: { value: 'Test todo' } });
    fireEvent.click(addButton);

    expect(screen.getByText('Test todo')).toBeInTheDocument();
    expect(input.value).toBe('');
  });

  test('validates minimum todo length', () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Add a new todo...');
    const addButton = screen.getByRole('button', { name: /add todo/i });

    fireEvent.change(input, { target: { value: 'Ab' } });
    fireEvent.click(addButton);

    expect(screen.getByText('Todo must be at least 3 characters')).toBeInTheDocument();
  });

  test('prevents empty todo submission', () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Add a new todo...');

    fireEvent.change(input, { target: { value: '   ' } });
    fireEvent.submit(input.closest('form'));

    expect(screen.getByText('Please enter a todo item')).toBeInTheDocument();
  });

  test('toggles todo completion', () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Add a new todo...');
    
    fireEvent.change(input, { target: { value: 'Complete me' } });
    fireEvent.submit(input.closest('form'));

    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);

    const todoItem = checkbox.closest('.todo-item');
    expect(todoItem).toHaveClass('completed');
  });

  test('deletes a todo', () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Add a new todo...');
    
    fireEvent.change(input, { target: { value: 'Delete me' } });
    fireEvent.submit(input.closest('form'));

    const deleteButton = screen.getByRole('button', { name: /delete todo: delete me/i });
    fireEvent.click(deleteButton);

    expect(screen.queryByText('Delete me')).not.toBeInTheDocument();
  });

  test('edits a todo', async () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Add a new todo...');
    
    fireEvent.change(input, { target: { value: 'Original text' } });
    fireEvent.submit(input.closest('form'));

    const editButton = screen.getByRole('button', { name: /edit todo: original text/i });
    fireEvent.click(editButton);

    const editInput = screen.getByDisplayValue('Original text');
    fireEvent.change(editInput, { target: { value: 'Updated text' } });
    fireEvent.keyDown(editInput, { key: 'Enter' });

    await waitFor(() => {
      expect(screen.getByText('Updated text')).toBeInTheDocument();
    });
  });

  test('filters todos correctly', () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Add a new todo...');
    
    // Add active todo
    fireEvent.change(input, { target: { value: 'Active task' } });
    fireEvent.submit(input.closest('form'));
    
    // Add and complete another todo
    fireEvent.change(input, { target: { value: 'Completed task' } });
    fireEvent.submit(input.closest('form'));
    
    const checkboxes = screen.getAllByRole('checkbox');
    fireEvent.click(checkboxes[1]);

    // Filter to active
    const activeButton = screen.getByRole('button', { name: /show active todos/i });
    fireEvent.click(activeButton);
    
    expect(screen.getByText('Active task')).toBeInTheDocument();
    expect(screen.queryByText('Completed task')).not.toBeInTheDocument();

    // Filter to completed
    const completedButton = screen.getByRole('button', { name: /show completed todos/i });
    fireEvent.click(completedButton);
    
    expect(screen.queryByText('Active task')).not.toBeInTheDocument();
    expect(screen.getByText('Completed task')).toBeInTheDocument();
  });

  test('clears completed todos', () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Add a new todo...');
    
    fireEvent.change(input, { target: { value: 'Task 1' } });
    fireEvent.submit(input.closest('form'));
    
    fireEvent.change(input, { target: { value: 'Task 2' } });
    fireEvent.submit(input.closest('form'));

    const checkboxes = screen.getAllByRole('checkbox');
    fireEvent.click(checkboxes[0]);

    const clearButton = screen.getByRole('button', { name: /clear .* completed/i });
    fireEvent.click(clearButton);

    expect(screen.queryByText('Task 1')).not.toBeInTheDocument();
    expect(screen.getByText('Task 2')).toBeInTheDocument();
  });

  test('displays correct statistics', () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Add a new todo...');
    
    fireEvent.change(input, { target: { value: 'Task 1' } });
    fireEvent.submit(input.closest('form'));
    
    fireEvent.change(input, { target: { value: 'Task 2' } });
    fireEvent.submit(input.closest('form'));

    expect(screen.getByLabelText('2 total todos')).toBeInTheDocument();
    expect(screen.getByLabelText('2 active todos')).toBeInTheDocument();
    expect(screen.getByLabelText('0 completed todos')).toBeInTheDocument();

    const checkbox = screen.getAllByRole('checkbox')[0];
    fireEvent.click(checkbox);

    expect(screen.getByLabelText('1 active todos')).toBeInTheDocument();
    expect(screen.getByLabelText('1 completed todos')).toBeInTheDocument();
  });

  test('persists todos to localStorage', () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Add a new todo...');
    
    fireEvent.change(input, { target: { value: 'Persistent task' } });
    fireEvent.submit(input.closest('form'));

    const savedData = JSON.parse(localStorage.getItem('todos'));
    expect(savedData).toHaveLength(1);
    expect(savedData[0].text).toBe('Persistent task');
  });

  test('loads todos from localStorage', () => {
    const mockTodos = [
      { id: 1, text: 'Loaded task', completed: false, createdAt: new Date().toISOString(), priority: 'medium' }
    ];
    localStorage.setItem('todos', JSON.stringify(mockTodos));

    render(<App />);
    
    expect(screen.getByText('Loaded task')).toBeInTheDocument();
  });

  test('shows progress bar when todos exist', () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Add a new todo...');
    
    fireEvent.change(input, { target: { value: 'Task 1' } });
    fireEvent.submit(input.closest('form'));

    expect(screen.getByRole('progressbar')).toBeInTheDocument();
  });

  test('disables add button when input is empty', () => {
    render(<App />);
    const addButton = screen.getByRole('button', { name: /add todo/i });
    
    expect(addButton).toBeDisabled();
    
    const input = screen.getByPlaceholderText('Add a new todo...');
    fireEvent.change(input, { target: { value: 'Test' } });
    
    expect(addButton).not.toBeDisabled();
  });

  test('shows character counter', () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Add a new todo...');
    
    fireEvent.change(input, { target: { value: 'Test' } });
    
    expect(screen.getByText('196')).toBeInTheDocument(); // 200 - 4 characters
  });

  test('respects maximum character length', () => {
    render(<App />);
    const input = screen.getByPlaceholderText('Add a new todo...');
    
    // Input has maxLength attribute
    expect(input).toHaveAttribute('maxLength', '200');
  });
});
