import React, { useState, useEffect, useMemo } from 'react';
import './App.css';
import TodoList from './components/TodoList';
import AddTodoForm from './components/AddTodoForm';
import FilterBar from './components/FilterBar';
import StatsPanel from './components/StatsPanel';

function App() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    try {
      const savedTodos = localStorage.getItem('todos');
      if (savedTodos) {
        const parsed = JSON.parse(savedTodos);
        if (Array.isArray(parsed)) {
          setTodos(parsed);
        }
      }
    } catch (e) {
      console.warn('Could not parse saved todos', e);
    }
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('todos', JSON.stringify(todos));
    }
  }, [todos]);

  const addTodo = (text, priority = 'medium') => {
    const trimmed = text.trim();
    if (trimmed) {
      const newTodo = {
        id: Date.now(),
        text: trimmed,
        completed: false,
        createdAt: new Date().toISOString(),
        priority
      };
      setTodos((prev) => [...prev, newTodo]);
    }
  };

  const toggleTodo = (id) => {
    setTodos((prev) => prev.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter(todo => todo.id !== id));
  };

  const updateTodoText = (id, newText) => {
    setTodos((prev) => prev.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  const updateTodoPriority = (id, newPriority) => {
    setTodos((prev) => prev.map(todo =>
      todo.id === id ? { ...todo, priority: newPriority } : todo
    ));
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter(todo => !todo.completed));
  };

  const filteredTodos = useMemo(() => {
    const byFilter = todos.filter(todo => {
      if (filter === 'active') return !todo.completed;
      if (filter === 'completed') return todo.completed;
      return true;
    });

    const bySearch = searchTerm
      ? byFilter.filter(todo =>
          todo.text.toLowerCase().includes(searchTerm.trim().toLowerCase())
        )
      : byFilter;

    // sort: active first, then by priority (high->low), then newest first
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    return [...bySearch].sort((a, b) => {
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      const pa = priorityOrder[a.priority] ?? 1;
      const pb = priorityOrder[b.priority] ?? 1;
      if (pa !== pb) return pa - pb;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }, [todos, filter, searchTerm]);

  const stats = useMemo(() => ({
    total: todos.length,
    active: todos.filter(t => !t.completed).length,
    completed: todos.filter(t => t.completed).length,
    byPriority: todos.reduce((acc, todo) => {
      const key = todo.priority || 'unknown';
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {})
  }), [todos]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Todo Application</h1>
        <p>Manage your tasks efficiently</p>
      </header>
      
      <div className="app-container">
        <StatsPanel stats={stats} />
        
        <AddTodoForm onAdd={addTodo} />
        
        <FilterBar
          currentFilter={filter}
          onFilterChange={setFilter}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />
        
        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onUpdate={updateTodoText}
          onPriorityChange={updateTodoPriority}
        />
        
        {stats.completed > 0 && (
          <button onClick={clearCompleted} className="clear-button">
            Clear Completed
          </button>
        )}
      </div>
    </div>
  );
}

export default App;

