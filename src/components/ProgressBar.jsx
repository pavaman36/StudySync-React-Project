import React from 'react';
import './ProgressBar.css';

/**
 * Reusable Progress Bar component
 * @param {number} value - The current progress value (0 to max)
 * @param {number} max - The maximum possible progress value
 * @param {string} color - primary, secondary, success, warning, danger
 * @param {boolean} showLabel - Displays numeric percentage string
 */
export default function ProgressBar({
  value = 0,
  max = 100,
  color = 'primary',
  showLabel = false,
  height = '8px',
  className = ''
}) {
  const percentage = Math.min(100, Math.max(0, Math.round((value / max) * 100))) || 0;

  return (
    <div className={`progress-container ${className}`}>
      <div className="progress-track" style={{ height }}>
        <div 
          className={`progress-fill progress-fill-${color}`} 
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showLabel && (
        <span className="progress-label">{percentage}%</span>
      )}
    </div>
  );
}
