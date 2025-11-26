import React from 'react';
import './StatsPanel.css';

const StatsPanel = ({ stats }) => {
  const completionRate = stats.total > 0 
    ? Math.round((stats.completed / stats.total) * 100) 
    : 0;

  return (
    <div className="stats-panel" role="region" aria-label="Todo statistics">
      <div className="stat-item">
        <span className="stat-icon" aria-hidden="true">📊</span>
        <div className="stat-content">
          <span className="stat-label">Total</span>
          <span className="stat-value" aria-label={`${stats.total} total todos`}>
            {stats.total}
          </span>
        </div>
      </div>
      <div className="stat-item">
        <span className="stat-icon" aria-hidden="true">⏳</span>
        <div className="stat-content">
          <span className="stat-label">Active</span>
          <span className="stat-value active" aria-label={`${stats.active} active todos`}>
            {stats.active}
          </span>
        </div>
      </div>
      <div className="stat-item">
        <span className="stat-icon" aria-hidden="true">✅</span>
        <div className="stat-content">
          <span className="stat-label">Completed</span>
          <span className="stat-value completed" aria-label={`${stats.completed} completed todos`}>
            {stats.completed}
          </span>
        </div>
      </div>
      {stats.total > 0 && (
        <div className="stat-item completion-rate">
          <span className="stat-icon" aria-hidden="true">🎯</span>
          <div className="stat-content">
            <span className="stat-label">Progress</span>
            <div className="progress-container">
              <div 
                className="progress-bar" 
                style={{ width: `${completionRate}%` }}
                role="progressbar"
                aria-valuenow={completionRate}
                aria-valuemin="0"
                aria-valuemax="100"
                aria-label={`${completionRate}% completed`}
              >
                <span className="progress-text">{completionRate}%</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StatsPanel;

