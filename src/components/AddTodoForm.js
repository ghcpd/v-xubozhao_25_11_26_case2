import React, { useState, useRef } from 'react';
import './AddTodoForm.css';

const AddTodoForm = ({ onAdd, inputRef }) => {
  const innerRef = useRef(null);
  const [input, setInput] = useState('');
  const [priority, setPriority] = useState('medium');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onAdd(input, priority);
      setInput('');
      setPriority('medium');
      const refToFocus = inputRef || innerRef;
      if (refToFocus && refToFocus.current) {
        refToFocus.current.focus();
      }
    }
  };

  return (
    <form className="add-todo-form" onSubmit={handleSubmit}>
      <label htmlFor="todo-text" className="sr-only">Add todo</label>
      <input
        type="text"
        id="todo-text"
        ref={inputRef || innerRef}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a new todo..."
        className="add-todo-input"
      />
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="add-todo-priority"
        aria-label="Priority"
      >
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <button type="submit" className="add-todo-button">
        Add
      </button>
    </form>
  );
};

export default AddTodoForm;

