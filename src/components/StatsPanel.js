import React from 'react';
import './StatsPanel.css';

const StatsPanel = ({ stats }) => {
  return (
    <div className="stats-panel" role="region" aria-label="Statistics">
      <div className="stat-item">
        <span className="stat-label">Total:</span>
        <span className="stat-value" aria-label={`Total todos: ${stats.total}`}>{stats.total}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Active:</span>
        <span className="stat-value" aria-label={`Active todos: ${stats.active}`}>{stats.active}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Completed:</span>
        <span className="stat-value" aria-label={`Completed todos: ${stats.completed}`}>{stats.completed}</span>
      </div>
    </div>
  );
};

export default StatsPanel;

