import React from 'react';
import './TodoList.css';
import TodoItem from './TodoItem';

const TodoList = ({ todos, onToggle, onDelete, onUpdate, filter }) => {
  if (todos.length === 0) {
    let emptyMessage = 'No todos found.';
    let emptySubtext = 'Add one to get started!';
    
    if (filter === 'active') {
      emptyMessage = 'No active todos!';
      emptySubtext = 'Great job! Mark some completed todos as incomplete to show them here.';
    } else if (filter === 'completed') {
      emptyMessage = 'No completed todos yet.';
      emptySubtext = 'Complete some todos to see them here.';
    }
    
    return (
      <div className="todo-list-empty">
        <p className="empty-message">{emptyMessage}</p>
        <p className="empty-subtext">{emptySubtext}</p>
      </div>
    );
  }

  return (
    <div className="todo-list" role="list">
      {todos.map(todo => (
        <div key={todo.id} role="listitem">
          <TodoItem
            todo={todo}
            onToggle={onToggle}
            onDelete={onDelete}
            onUpdate={onUpdate}
          />
        </div>
      ))}
    </div>
  );
};

export default TodoList;

