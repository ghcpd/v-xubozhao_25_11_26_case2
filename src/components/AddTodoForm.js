import React, { useState } from 'react';
import './AddTodoForm.css';

const AddTodoForm = ({ onAdd }) => {
  const [input, setInput] = useState('');
  const [priority, setPriority] = useState('medium');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (trimmed) {
      onAdd(trimmed, priority);
      setInput('');
      setPriority('medium');
    }
  };

  return (
    <form className="add-todo-form" onSubmit={handleSubmit}>
      <label htmlFor="todo-input" className="sr-only">Add todo</label>
      <input
        id="todo-input"
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a new todo..."
        className="add-todo-input"
        autoComplete="off"
        aria-label="Add a new todo"
        data-testid="add-todo-input"
      />
      <label htmlFor="priority-select" className="sr-only">Priority</label>
      <select
        id="priority-select"
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="add-todo-priority"
        aria-label="Select priority"
        data-testid="priority-select"
      >
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
      <button type="submit" className="add-todo-button" disabled={!input.trim()} data-testid="add-todo-button">
        Add
      </button>
    </form>
  );
};

export default AddTodoForm;

