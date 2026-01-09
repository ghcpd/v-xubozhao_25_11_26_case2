import React from 'react';
import './TodoList.css';
import TodoItem from './TodoItem';

const TodoList = ({ todos, onToggle, onDelete, onUpdate }) => {
  if (todos.length === 0) {
    return (
      <div className="todo-list-empty" role="status">
        <div className="empty-icon" aria-hidden="true">📝</div>
        <h3>No todos yet!</h3>
        <p>Start by adding your first task above.</p>
        <p className="empty-hint">Stay organized and productive 🚀</p>
      </div>
    );
  }

  return (
    <div 
      className="todo-list" 
      role="list"
      aria-label={`Todo list with ${todos.length} ${todos.length === 1 ? 'item' : 'items'}`}
    >
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
};

export default TodoList;

