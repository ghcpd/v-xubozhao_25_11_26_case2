import React, { useState, useRef, useEffect } from 'react';
import './TodoItem.css';

const TodoItem = ({ todo, onToggle, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [error, setError] = useState('');
  const editInputRef = useRef(null);

  useEffect(() => {
    if (isEditing && editInputRef.current) {
      editInputRef.current.focus();
      editInputRef.current.select();
    }
  }, [isEditing]);

  const handleEdit = () => {
    setIsEditing(true);
    setError('');
  };

  const handleSave = () => {
    const trimmed = editText.trim();
    
    if (!trimmed) {
      setError('Todo cannot be empty');
      return;
    }
    
    if (trimmed.length < 3) {
      setError('Todo must be at least 3 characters');
      return;
    }
    
    onUpdate(todo.id, trimmed);
    setIsEditing(false);
    setError('');
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
    setError('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <div 
      className={`todo-item ${todo.completed ? 'completed' : ''} ${isEditing ? 'editing' : ''}`}
      role="listitem"
    >
      <label className="checkbox-wrapper">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="todo-checkbox"
          aria-label={`Mark "${todo.text}" as ${todo.completed ? 'incomplete' : 'complete'}`}
        />
        <span className="checkbox-custom" aria-hidden="true"></span>
      </label>
      
      {isEditing ? (
        <div className="edit-wrapper">
          <input
            ref={editInputRef}
            type="text"
            value={editText}
            onChange={(e) => {
              setEditText(e.target.value);
              if (error) setError('');
            }}
            onBlur={handleSave}
            onKeyDown={handleKeyPress}
            className={`todo-edit-input ${error ? 'error' : ''}`}
            aria-label="Edit todo text"
            aria-invalid={!!error}
            maxLength={200}
          />
          {error && (
            <span className="edit-error" role="alert">{error}</span>
          )}
        </div>
      ) : (
        <span
          className="todo-text"
          onDoubleClick={handleEdit}
          role="button"
          tabIndex={0}
          onKeyPress={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleEdit();
            }
          }}
          aria-label={`Todo: ${todo.text}. Double click or press Enter to edit`}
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
              aria-label={`Edit todo: ${todo.text}`}
              title="Edit todo"
            >
              <span aria-hidden="true">✏️</span>
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="todo-action-btn delete-btn"
              aria-label={`Delete todo: ${todo.text}`}
              title="Delete todo"
            >
              <span aria-hidden="true">🗑️</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TodoItem;

