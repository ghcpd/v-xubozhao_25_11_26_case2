import React from 'react';
import './TodoList.css';
import TodoItem from './TodoItem';

const TodoList = ({ todos, onToggle, onDelete, onUpdate, onPriorityChange }) => {
  if (todos.length === 0) {
    return (
      <div className="todo-list-empty">
        <p>No todos found. Add one to get started!</p>
      </div>
    );
  }

  return (
    <div className="todo-list">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onUpdate={onUpdate}
          onPriorityChange={onPriorityChange}
        />
      ))}
    </div>
  );
};

export default TodoList;

