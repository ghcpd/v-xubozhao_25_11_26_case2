import React, { useState } from 'react';
import './AddTodoForm.css';

const AddTodoForm = ({ onAdd }) => {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const maxLength = 200;

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (!input.trim()) {
      setError('Please enter a todo item');
      return;
    }
    
    if (input.trim().length < 3) {
      setError('Todo must be at least 3 characters');
      return;
    }
    
    if (input.length > maxLength) {
      setError(`Todo must be less than ${maxLength} characters`);
      return;
    }
    
    onAdd(input);
    setInput('');
    setError('');
  };

  const handleInputChange = (e) => {
    setInput(e.target.value);
    if (error) setError('');
  };

  const remainingChars = maxLength - input.length;
  const isNearLimit = remainingChars < 20;

  return (
    <div className="add-todo-wrapper">
      <form className="add-todo-form" onSubmit={handleSubmit}>
        <div className="input-wrapper">
          <input
            type="text"
            value={input}
            onChange={handleInputChange}
            placeholder="Add a new todo..."
            className={`add-todo-input ${error ? 'error' : ''}`}
            maxLength={maxLength}
            aria-label="New todo item"
            aria-invalid={!!error}
            aria-describedby={error ? 'todo-error' : 'char-count'}
          />
          <span 
            id="char-count" 
            className={`char-count ${isNearLimit ? 'warning' : ''}`}
            aria-live="polite"
          >
            {remainingChars}
          </span>
        </div>
        <button 
          type="submit" 
          className="add-todo-button"
          disabled={!input.trim() || input.length > maxLength}
          aria-label="Add todo"
        >
          Add
        </button>
      </form>
      {error && (
        <div id="todo-error" className="error-message" role="alert">
          {error}
        </div>
      )}
    </div>
  );
};

export default AddTodoForm;

