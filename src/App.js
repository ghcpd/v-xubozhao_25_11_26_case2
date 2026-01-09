import React, { useState, useEffect } from 'react';
import './App.css';
import TodoList from './components/TodoList';
import AddTodoForm from './components/AddTodoForm';
import FilterBar from './components/FilterBar';
import StatsPanel from './components/StatsPanel';

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    if (text.trim()) {
      const newTodo = {
        id: Date.now(),
        text: text.trim(),
        completed: false,
        createdAt: new Date().toISOString(),
        priority: 'medium'
      };
      setTodos([...todos, newTodo]);
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const updateTodoText = (id, newText) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const stats = {
    total: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Todo Application</h1>
        <p>Manage your tasks efficiently</p>
      </header>
      
      <main className="app-container">
        <StatsPanel stats={stats} />
        
        <AddTodoForm onAdd={addTodo} />
        
        <FilterBar 
          currentFilter={filter} 
          onFilterChange={setFilter} 
        />
        
        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onUpdate={updateTodoText}
        />
        
        {stats.completed > 0 && (
          <button 
            onClick={clearCompleted} 
            className="clear-button"
            aria-label={`Clear ${stats.completed} completed ${stats.completed === 1 ? 'todo' : 'todos'}`}
          >
            <span aria-hidden="true">🗑️</span> Clear Completed ({stats.completed})
          </button>
        )}
      </main>
    </div>
  );
}

export default App;

