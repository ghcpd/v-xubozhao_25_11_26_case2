import React, { useState } from 'react';
import './AddTodoForm.css';

const AddTodoForm = ({ onAdd }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onAdd(input);
      setInput('');
    }
  };

  return (
    <form className="add-todo-form" onSubmit={handleSubmit} aria-label="Add todo form">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a new todo..."
        className="add-todo-input"
        aria-label="Todo input"
      />
      <button
        type="submit"
        className="add-todo-button"
        disabled={!input.trim()}
        aria-disabled={!input.trim()}
        aria-label="Add todo"
      >
        Add
      </button>
    </form>
  );
};

export default AddTodoForm;

