import React from 'react';
import './StatsPanel.css';

const StatsPanel = ({ stats }) => {
  const completionPct = stats.total === 0 ? 0 : Math.round((stats.completed / stats.total) * 100);
  const priorities = ['high', 'medium', 'low'];

  return (
    <div className="stats-panel" aria-live="polite">
      <div className="stats-summary">
        <div className="stat-item">
          <span className="stat-label">Total</span>
          <span className="stat-value" data-testid="stats-total">{stats.total}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Active</span>
          <span className="stat-value" data-testid="stats-active">{stats.active}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Completed</span>
          <span className="stat-value" data-testid="stats-completed">{stats.completed}</span>
        </div>
      </div>

      <div className="progress" role="progressbar" aria-valuenow={completionPct} aria-valuemin="0" aria-valuemax="100" aria-label="Completion progress" data-testid="stats-progress">
        <div className="progress-bar" style={{ width: `${completionPct}%` }}>
          <span className="progress-label" data-testid="stats-progress-label">{completionPct}%</span>
        </div>
      </div>

      <div className="priority-pills" aria-label="Todos by priority">
        {priorities.map((p) => (
          <span key={p} className={`priority-pill priority-${p}`}>
            {p.charAt(0).toUpperCase() + p.slice(1)}: {stats.byPriority[p] || 0}
          </span>
        ))}
      </div>
    </div>
  );
};

export default StatsPanel;

