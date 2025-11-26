import React, { useState } from 'react';
import './AddTodoForm.css';

const AddTodoForm = ({ onAdd, error }) => {
  const [input, setInput] = useState('');
  const maxLength = 255;
  const charCount = input.length;
  const isNearLimit = charCount > 200;

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(input);
    setInput('');
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    if (value.length <= maxLength) {
      setInput(value);
    }
  };

  return (
    <form className="add-todo-form" onSubmit={handleSubmit}>
      <div className="form-input-wrapper">
        <input
          type="text"
          value={input}
          onChange={handleInputChange}
          placeholder="Add a new todo..."
          className={`add-todo-input ${error ? 'input-error' : ''}`}
          aria-label="Add new todo"
          aria-invalid={!!error}
          aria-describedby={error ? 'form-error' : undefined}
          disabled={false}
        />
        <span className={`char-count ${isNearLimit ? 'near-limit' : ''}`}>
          {charCount}/{maxLength}
        </span>
      </div>
      {error && (
        <div id="form-error" className="form-error" role="alert">
          {error}
        </div>
      )}
      <button 
        type="submit" 
        className="add-todo-button"
        disabled={!input.trim()}
        aria-label={input.trim() ? 'Add todo' : 'Enter text to add todo'}
      >
        Add
      </button>
    </form>
  );
};

export default AddTodoForm;

