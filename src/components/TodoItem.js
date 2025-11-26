import React, { useState } from 'react';
import './TodoItem.css';

const TodoItem = ({ todo, onToggle, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [editError, setEditError] = useState(null);

  const handleEdit = () => {
    setIsEditing(true);
    setEditError(null);
  };

  const handleSave = () => {
    setEditError(null);
    if (!editText || !editText.trim()) {
      setEditError('Todo text cannot be empty.');
      return;
    }
    if (editText.trim().length > 255) {
      setEditError('Todo text must be less than 255 characters.');
      return;
    }
    if (editText.trim() !== todo.text) {
      onUpdate(todo.id, editText.trim());
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setEditError(null);
    setIsEditing(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      onDelete(todo.id);
    }
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="todo-checkbox"
        aria-label={`Mark "${todo.text}" as ${todo.completed ? 'incomplete' : 'complete'}`}
      />
      
      {isEditing ? (
        <div className="todo-edit-container">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyPress}
            className={`todo-edit-input ${editError ? 'input-error' : ''}`}
            autoFocus
            aria-label="Edit todo text"
            aria-describedby={editError ? 'edit-error' : undefined}
          />
          {editError && (
            <div id="edit-error" className="edit-error" role="alert">
              {editError}
            </div>
          )}
        </div>
      ) : (
        <span
          className="todo-text"
          onDoubleClick={handleEdit}
          title="Double-click to edit"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleEdit();
            }
          }}
        >
          {todo.text}
        </span>
      )}
      
      <div className="todo-actions">
        {!isEditing && (
          <>
            <button
              onClick={handleEdit}
              className="todo-action-btn edit-btn"
              title="Edit todo"
              aria-label={`Edit "${todo.text}"`}
            >
              ✏️
            </button>
            <button
              onClick={handleDelete}
              className="todo-action-btn delete-btn"
              title="Delete todo"
              aria-label={`Delete "${todo.text}"`}
            >
              🗑️
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TodoItem;

