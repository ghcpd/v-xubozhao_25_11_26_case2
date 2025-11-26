import React, { useState } from 'react';
import './AddTodoForm.css';

const AddTodoForm = ({ onAdd }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onAdd(input.trim());
      setInput('');
    }
  };

  const isEmpty = input.trim().length === 0;

  return (
    <form className="add-todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a new todo..."
        aria-label="New todo text"
        className="add-todo-input"
      />
      <button type="submit" className="add-todo-button" disabled={isEmpty} aria-disabled={isEmpty}>
        Add
      </button>
    </form>
  );
};

export default AddTodoForm;

