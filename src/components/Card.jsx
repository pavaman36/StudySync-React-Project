import React from 'react';
import './Card.css';

/**
 * Reusable Card component with glassmorphism styles
 * @param {string} title - Optional header title
 * @param {ReactNode} actions - Optional custom actions/buttons placed in the header
 * @param {boolean} hoverable - Adds premium transform animations on mouse hover
 */
export default function Card({
  children,
  title,
  actions,
  hoverable = true,
  className = '',
  ...props
}) {
  return (
    <div 
      className={`glass-panel ${hoverable ? 'glass-panel-hover' : ''} card-container ${className}`}
      {...props}
    >
      {(title || actions) && (
        <div className="card-header">
          {title && <h3 className="card-title">{title}</h3>}
          {actions && <div className="card-actions">{actions}</div>}
        </div>
      )}
      <div className="card-body">
        {children}
      </div>
    </div>
  );
}
