// src/components/DashboardStats.jsx
import "../styles/dashboard.css";

export default function DashboardStats({ total, completed, streak }) {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <span className="stat-label">Today</span>
        <div className="stat-value">
          {completed} <span className="stat-total">/ {total}</span>
        </div>
        <div className="stat-bar">
          <div className="stat-bar-fill" style={{ width: `${percentage}%` }} />
        </div>
      </div>

      <div className="stat-card highlight">
        <span className="stat-label">Best Streak</span>
        <div className="stat-value">🔥 {streak}</div>
        <span className="stat-hint">days in a row</span>
      </div>
    </div>
  );
}