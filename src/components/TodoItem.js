import React, { useState, useEffect } from 'react';
import './TodoItem.css';

const TodoItem = ({ todo, onToggle, onDelete, onUpdate, onPriorityChange }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [editPriority, setEditPriority] = useState(todo.priority || 'medium');

  useEffect(() => {
    if (isEditing) return;
    const currentPriority = todo.priority || 'medium';
    setEditText((prev) => (prev === todo.text ? prev : todo.text));
    setEditPriority((prev) => (prev === currentPriority ? prev : currentPriority));
  }, [todo.text, todo.priority, isEditing]);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = (e) => {
    if (e) e.preventDefault();
    const trimmed = editText.trim();
    if (!trimmed) {
      handleCancel();
      return;
    }
    if (trimmed !== todo.text) {
      onUpdate(todo.id, trimmed);
    }
    if (editPriority !== todo.priority) {
      onPriorityChange?.(todo.id, editPriority);
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`} data-testid="todo-item">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="todo-checkbox"
        aria-label={`Mark ${todo.text} as ${todo.completed ? 'active' : 'completed'}`}
      />

      {isEditing ? (
        <form className="todo-edit-form" onSubmit={handleSave}>
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyPress}
            className="todo-edit-input"
            autoFocus
          />
          <select
            value={editPriority}
            onChange={(e) => setEditPriority(e.target.value)}
            className="todo-edit-priority"
            aria-label="Change priority"
          >
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <div className="todo-edit-actions">
            <button type="submit" className="todo-action-btn save-btn">Save</button>
            <button type="button" onClick={handleCancel} className="todo-action-btn cancel-btn">Cancel</button>
          </div>
        </form>
      ) : (
        <div
          className="todo-content"
          onDoubleClick={handleEdit}
          tabIndex={0}
          role="button"
          aria-label={`Edit ${todo.text}`}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleEdit();
            }
          }}
        >
          <span className="todo-text" data-testid="todo-text">{todo.text}</span>
          <span className={`todo-priority-badge priority-${todo.priority || 'medium'}`} data-testid="todo-priority-badge">
            {todo.priority || 'medium'}
          </span>
        </div>
      )}

      <div className="todo-actions">
        {!isEditing && (
          <>
            <button
              onClick={handleEdit}
              className="todo-action-btn edit-btn"
              title="Edit todo"
            >
              ✏️
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="todo-action-btn delete-btn"
              title="Delete todo"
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

