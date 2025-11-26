import React from 'react';
import { render, screen, fireEvent, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('App Component', () => {
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
  });

  test('renders the app with header and initial empty state', () => {
    render(<App />);
    
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Todo Application');
    expect(screen.getByText('Manage your tasks efficiently')).toBeInTheDocument();
    expect(screen.getByText('No todos found.')).toBeInTheDocument();
  });

  test('displays stats panel with initial counts', () => {
    render(<App />);
    
    expect(screen.getByText('Total:')).toBeInTheDocument();
    expect(screen.getByText('Active:')).toBeInTheDocument();
    expect(screen.getByText('Completed:')).toBeInTheDocument();
  });

  test('adds a new todo when form is submitted', async () => {
    render(<App />);
    
    const input = screen.getByPlaceholderText('Add a new todo...');
    
    await userEvent.type(input, 'Test todo');
    const button = screen.getByRole('button', { name: /Add todo/i });
    fireEvent.click(button);
    
    expect(screen.getByText('Test todo')).toBeInTheDocument();
    expect(input.value).toBe('');
  });

  test('shows error message when adding empty todo', async () => {
    render(<App />);
    
    const button = screen.getByRole('button', { name: /Enter text to add todo/i });
    fireEvent.click(button);
    
    expect(screen.getByText('Please enter a todo.')).toBeInTheDocument();
  });

  test('shows error when todo exceeds character limit', async () => {
    render(<App />);
    
    const input = screen.getByPlaceholderText('Add a new todo...');
    
    const longText = 'a'.repeat(256);
    await userEvent.type(input, longText.substring(0, 255));
    
    const button = screen.getByRole('button', { name: /Add todo/i });
    fireEvent.click(button);
    
    // After adding a valid todo, try to add an invalid one
    await userEvent.type(input, 'b'.repeat(256));
    fireEvent.click(button);
    
    expect(screen.getByText('Todo text must be less than 255 characters.')).toBeInTheDocument();
  });

  test('toggles todo completion status', async () => {
    render(<App />);
    
    const input = screen.getByPlaceholderText('Add a new todo...');
    const button = screen.getByRole('button', { name: /^Add$/i });
    
    await userEvent.type(input, 'Test todo');
    fireEvent.click(button);
    
    const checkbox = screen.getByRole('checkbox', { name: /Mark "Test todo"/ });
    fireEvent.click(checkbox);
    
    expect(checkbox).toBeChecked();
  });

  test('filters todos correctly', async () => {
    render(<App />);
    
    const input = screen.getByPlaceholderText('Add a new todo...');
    
    // Add two todos
    await userEvent.type(input, 'Todo 1');
    let addButton = screen.getByRole('button', { name: /Add todo/i });
    fireEvent.click(addButton);
    
    await userEvent.type(input, 'Todo 2');
    addButton = screen.getByRole('button', { name: /Add todo/i });
    fireEvent.click(addButton);
    
    // Complete first todo
    const checkboxes = screen.getAllByRole('checkbox');
    fireEvent.click(checkboxes[0]);
    
    // Filter to Active using tab role
    const activeButton = screen.getByRole('tab', { name: /Show active todos/i });
    fireEvent.click(activeButton);
    
    expect(screen.getByText('Todo 2')).toBeInTheDocument();
    expect(screen.queryByText('Todo 1')).not.toBeInTheDocument();
  });

  test('shows clear completed button when there are completed todos', async () => {
    render(<App />);
    
    const input = screen.getByPlaceholderText('Add a new todo...');
    
    await userEvent.type(input, 'Test todo');
    let addButton = screen.getByRole('button', { name: /Add todo/i });
    fireEvent.click(addButton);
    
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    
    expect(screen.getByRole('button', { name: /Clear.*completed todos/ })).toBeInTheDocument();
  });

  test('clears completed todos when button is clicked', async () => {
    render(<App />);
    
    const input = screen.getByPlaceholderText('Add a new todo...');
    
    await userEvent.type(input, 'Todo 1');
    let addButton = screen.getByRole('button', { name: /Add todo/i });
    fireEvent.click(addButton);
    
    await userEvent.type(input, 'Todo 2');
    addButton = screen.getByRole('button', { name: /Add todo/i });
    fireEvent.click(addButton);
    
    const checkboxes = screen.getAllByRole('checkbox');
    fireEvent.click(checkboxes[0]);
    
    const clearButton = screen.getByRole('button', { name: /Clear.*completed todos/ });
    
    window.confirm = jest.fn(() => true);
    fireEvent.click(clearButton);
    
    // After clearing completed, only Todo 2 should remain
    expect(screen.queryByText(/Todo 1/i)).not.toBeInTheDocument();
  });

  test('updates stats when todos are added and completed', async () => {
    render(<App />);
    
    const input = screen.getByPlaceholderText('Add a new todo...');
    
    await userEvent.type(input, 'Test todo');
    const addButton = screen.getByRole('button', { name: /Add todo/i });
    fireEvent.click(addButton);
    
    expect(screen.getByLabelText('Total todos: 1')).toHaveTextContent('1');
    expect(screen.getByLabelText('Active todos: 1')).toHaveTextContent('1');
    
    const checkbox = screen.getByRole('checkbox');
    fireEvent.click(checkbox);
    
    expect(screen.getByLabelText('Completed todos: 1')).toHaveTextContent('1');
  });

  test('loads todos from localStorage on mount', () => {
    const mockTodos = JSON.stringify([
      { id: 1, text: 'Stored todo', completed: false, createdAt: new Date().toISOString(), priority: 'medium' }
    ]);
    
    Storage.prototype.getItem = jest.fn(() => mockTodos);
    
    render(<App />);
    
    expect(Storage.prototype.getItem).toHaveBeenCalledWith('todos');
  });

  test('persists todos to localStorage', async () => {
    const setItemMock = jest.fn();
    global.localStorage = {
      getItem: jest.fn(),
      setItem: setItemMock,
      removeItem: jest.fn(),
      clear: jest.fn(),
    };
    
    render(<App />);
    
    const input = screen.getByPlaceholderText('Add a new todo...');
    
    await userEvent.type(input, 'Test todo');
    const button = screen.getByRole('button', { name: /Add todo/i });
    fireEvent.click(button);
    
    expect(setItemMock).toHaveBeenCalled();
  });
});
