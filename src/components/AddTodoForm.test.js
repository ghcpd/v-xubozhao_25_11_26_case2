import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import AddTodoForm from './AddTodoForm';

describe('AddTodoForm Component', () => {
  test('renders input and button', () => {
    const mockOnAdd = jest.fn();
    render(<AddTodoForm onAdd={mockOnAdd} />);
    
    expect(screen.getByPlaceholderText('Add a new todo...')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /add todo/i })).toBeInTheDocument();
  });

  test('calls onAdd with input value', () => {
    const mockOnAdd = jest.fn();
    render(<AddTodoForm onAdd={mockOnAdd} />);
    
    const input = screen.getByPlaceholderText('Add a new todo...');
    const button = screen.getByRole('button', { name: /add todo/i });
    
    fireEvent.change(input, { target: { value: 'New task' } });
    fireEvent.click(button);
    
    expect(mockOnAdd).toHaveBeenCalledWith('New task');
    expect(input.value).toBe('');
  });

  test('shows error for empty input', () => {
    const mockOnAdd = jest.fn();
    render(<AddTodoForm onAdd={mockOnAdd} />);
    
    const input = screen.getByPlaceholderText('Add a new todo...');
    const form = input.closest('form');
    
    // Try to submit with spaces only
    fireEvent.change(input, { target: { value: '   ' } });
    fireEvent.submit(form);
    
    expect(screen.getByText('Please enter a todo item')).toBeInTheDocument();
    expect(mockOnAdd).not.toHaveBeenCalled();
  });

  test('shows error for input less than 3 characters', () => {
    const mockOnAdd = jest.fn();
    render(<AddTodoForm onAdd={mockOnAdd} />);
    
    const input = screen.getByPlaceholderText('Add a new todo...');
    const button = screen.getByRole('button', { name: /add todo/i });
    
    fireEvent.change(input, { target: { value: 'Ab' } });
    fireEvent.click(button);
    
    expect(screen.getByText('Todo must be at least 3 characters')).toBeInTheDocument();
  });

  test('displays character counter', () => {
    const mockOnAdd = jest.fn();
    render(<AddTodoForm onAdd={mockOnAdd} />);
    
    expect(screen.getByText('200')).toBeInTheDocument();
    
    const input = screen.getByPlaceholderText('Add a new todo...');
    fireEvent.change(input, { target: { value: 'Test' } });
    
    expect(screen.getByText('196')).toBeInTheDocument();
  });

  test('disables button when input is empty', () => {
    const mockOnAdd = jest.fn();
    render(<AddTodoForm onAdd={mockOnAdd} />);
    
    const button = screen.getByRole('button', { name: /add todo/i });
    expect(button).toBeDisabled();
  });

  test('enables button when input has valid text', () => {
    const mockOnAdd = jest.fn();
    render(<AddTodoForm onAdd={mockOnAdd} />);
    
    const input = screen.getByPlaceholderText('Add a new todo...');
    const button = screen.getByRole('button', { name: /add todo/i });
    
    fireEvent.change(input, { target: { value: 'Valid input' } });
    expect(button).not.toBeDisabled();
  });

  test('clears error when user starts typing', () => {
    const mockOnAdd = jest.fn();
    render(<AddTodoForm onAdd={mockOnAdd} />);
    
    const input = screen.getByPlaceholderText('Add a new todo...');
    const form = input.closest('form');
    
    // Submit empty to trigger error
    fireEvent.change(input, { target: { value: '  ' } });
    fireEvent.submit(form);
    expect(screen.getByText('Please enter a todo item')).toBeInTheDocument();
    
    // Typing clears the error
    fireEvent.change(input, { target: { value: 'T' } });
    expect(screen.queryByText('Please enter a todo item')).not.toBeInTheDocument();
  });

  test('respects maxLength attribute', () => {
    const mockOnAdd = jest.fn();
    render(<AddTodoForm onAdd={mockOnAdd} />);
    
    const input = screen.getByPlaceholderText('Add a new todo...');
    expect(input).toHaveAttribute('maxLength', '200');
  });
});
