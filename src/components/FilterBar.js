import React from 'react';
import './FilterBar.css';

const FilterBar = ({ currentFilter, onFilterChange, searchTerm = '', onSearchChange = () => {} }) => {
  const filters = [
    { id: 'all', label: 'All' },
    { id: 'active', label: 'Active' },
    { id: 'completed', label: 'Completed' }
  ];

  return (
    <div className="filter-bar" role="group" aria-label="Filter todos">
      <div className="filter-controls">
        {filters.map(filter => (
          <button
            key={filter.id}
            type="button"
            onClick={() => onFilterChange(filter.id)}
            className={`filter-button ${currentFilter === filter.id ? 'active' : ''}`}
            aria-pressed={currentFilter === filter.id}
            data-testid={`filter-${filter.id}`}
          >
            {filter.label}
          </button>
        ))}
      </div>
      <label htmlFor="todo-search" className="sr-only">Search todos</label>
      <input
        id="todo-search"
        type="search"
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search..."
        className="filter-search"
        aria-label="Search todos"
        data-testid="todo-search-input"
      />
    </div>
  );
};

export default FilterBar;

