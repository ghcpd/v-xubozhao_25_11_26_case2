import React, { useState } from 'react';
import './TodoItem.css';

const TodoItem = ({ todo, onToggle, onDelete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    if (editText.trim()) {
      onUpdate(todo.id, editText.trim());
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  const formatDate = (iso) => {
    try {
      const d = new Date(iso);
      return d.toLocaleString();
    } catch (e) {
      return '';
    }
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="todo-checkbox"
      />
      
      {isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={() => {
            if (editText.trim()) {
              handleSave();
            } else {
              handleCancel();
            }
          }}
          onKeyDown={handleKeyPress}
          className="todo-edit-input"
          autoFocus
        />
      ) : (
        <div
          className="todo-text-wrapper"
          onDoubleClick={handleEdit}
        >
          <span className="todo-text">{todo.text}</span>
          <div className="todo-meta">
            <span className={`priority-badge ${todo.priority || 'medium'}`}>{(todo.priority || 'medium').toUpperCase()}</span>
            <span className="todo-created">{formatDate(todo.createdAt)}</span>
          </div>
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

const areEqual = (prevProps, nextProps) => {
  const a = prevProps.todo;
  const b = nextProps.todo;
  return (
    a.id === b.id &&
    a.text === b.text &&
    a.completed === b.completed &&
    a.priority === b.priority &&
    a.createdAt === b.createdAt
  );
};

export default React.memo(TodoItem, areEqual);

