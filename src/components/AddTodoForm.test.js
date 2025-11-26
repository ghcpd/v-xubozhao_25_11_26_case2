import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import AddTodoForm from './AddTodoForm';

describe('AddTodoForm Component', () => {
  test('renders input and add button', () => {
    const mockOnAdd = jest.fn();
    render(<AddTodoForm onAdd={mockOnAdd} error={null} />);
    
    expect(screen.getByPlaceholderText('Add a new todo...')).toBeInTheDocument();
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  test('displays character count', async () => {
    const mockOnAdd = jest.fn();
    render(<AddTodoForm onAdd={mockOnAdd} error={null} />);
    
    const input = screen.getByPlaceholderText('Add a new todo...');
    await userEvent.type(input, 'Test');
    
    expect(screen.getByText('4/255')).toBeInTheDocument();
  });

  test('shows near-limit warning at 200+ characters', async () => {
    const mockOnAdd = jest.fn();
    render(<AddTodoForm onAdd={mockOnAdd} error={null} />);
    
    const input = screen.getByPlaceholderText('Add a new todo...');
    const longText = 'a'.repeat(205);
    await userEvent.type(input, longText);
    
    const counter = screen.getByText('205/255');
    expect(counter).toHaveClass('near-limit');
  });

  test('limits input to 255 characters', async () => {
    const mockOnAdd = jest.fn();
    render(<AddTodoForm onAdd={mockOnAdd} error={null} />);
    
    const input = screen.getByPlaceholderText('Add a new todo...');
    const longText = 'a'.repeat(300);
    await userEvent.type(input, longText);
    
    expect(input.value.length).toBeLessThanOrEqual(255);
  });

  test('calls onAdd with input value on submit', async () => {
    const mockOnAdd = jest.fn();
    render(<AddTodoForm onAdd={mockOnAdd} error={null} />);
    
    const input = screen.getByPlaceholderText('Add a new todo...');
    
    await userEvent.type(input, 'Test todo');
    const button = screen.getByRole('button', { name: /Add todo/i });
    fireEvent.click(button);
    
    expect(mockOnAdd).toHaveBeenCalledWith('Test todo');
  });

  test('clears input after submission', async () => {
    const mockOnAdd = jest.fn();
    render(<AddTodoForm onAdd={mockOnAdd} error={null} />);
    
    const input = screen.getByPlaceholderText('Add a new todo...');
    
    await userEvent.type(input, 'Test todo');
    const button = screen.getByRole('button', { name: /Add todo/i });
    fireEvent.click(button);
    
    expect(input.value).toBe('');
  });

  test('button is disabled when input is empty', () => {
    const mockOnAdd = jest.fn();
    render(<AddTodoForm onAdd={mockOnAdd} error={null} />);
    
    const button = screen.getByRole('button', { name: /Enter text to add todo/i });
    expect(button).toBeDisabled();
  });

  test('button is enabled when input has text', async () => {
    const mockOnAdd = jest.fn();
    render(<AddTodoForm onAdd={mockOnAdd} error={null} />);
    
    const input = screen.getByPlaceholderText('Add a new todo...');
    await userEvent.type(input, 'Test');
    
    const button = screen.getByRole('button', { name: /Add todo/i });
    expect(button).not.toBeDisabled();
  });

  test('displays error message when error prop is provided', () => {
    const mockOnAdd = jest.fn();
    const error = 'Test error message';
    render(<AddTodoForm onAdd={mockOnAdd} error={error} />);
    
    expect(screen.getByText('Test error message')).toBeInTheDocument();
  });

  test('input has error class when error exists', () => {
    const mockOnAdd = jest.fn();
    const error = 'Test error';
    render(<AddTodoForm onAdd={mockOnAdd} error={error} />);
    
    const input = screen.getByPlaceholderText('Add a new todo...');
    expect(input).toHaveClass('input-error');
  });

  test('input does not have error class when no error', () => {
    const mockOnAdd = jest.fn();
    render(<AddTodoForm onAdd={mockOnAdd} error={null} />);
    
    const input = screen.getByPlaceholderText('Add a new todo...');
    expect(input).not.toHaveClass('input-error');
  });

  test('has proper accessibility attributes', () => {
    const mockOnAdd = jest.fn();
    const error = 'Test error';
    render(<AddTodoForm onAdd={mockOnAdd} error={error} />);
    
    const input = screen.getByPlaceholderText('Add a new todo...');
    expect(input).toHaveAttribute('aria-label', 'Add new todo');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAttribute('aria-describedby', 'form-error');
  });

  test('submits on Enter key', async () => {
    const mockOnAdd = jest.fn();
    render(<AddTodoForm onAdd={mockOnAdd} error={null} />);
    
    const input = screen.getByPlaceholderText('Add a new todo...');
    await userEvent.type(input, 'Test todo');
    await userEvent.keyboard('{Enter}');
    
    expect(mockOnAdd).toHaveBeenCalledWith('Test todo');
  });
});
