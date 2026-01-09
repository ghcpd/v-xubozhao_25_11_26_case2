import React from 'react';
import './FilterBar.css';

const FilterBar = ({ currentFilter, onFilterChange }) => {
  const filters = [
    { id: 'all', label: 'All', icon: '📋' },
    { id: 'active', label: 'Active', icon: '⏳' },
    { id: 'completed', label: 'Completed', icon: '✅' }
  ];

  return (
    <div 
      className="filter-bar" 
      role="group" 
      aria-label="Filter todos by status"
    >
      {filters.map(filter => (
        <button
          key={filter.id}
          onClick={() => onFilterChange(filter.id)}
          className={`filter-button ${currentFilter === filter.id ? 'active' : ''}`}
          aria-pressed={currentFilter === filter.id}
          aria-label={`Show ${filter.label.toLowerCase()} todos`}
        >
          <span className="filter-icon" aria-hidden="true">{filter.icon}</span>
          <span className="filter-label">{filter.label}</span>
        </button>
      ))}
    </div>
  );
};

export default FilterBar;

