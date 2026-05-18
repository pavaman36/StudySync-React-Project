import React from 'react';
import './Button.css';

/**
 * Reusable Button component
 * @param {string} variant - primary, secondary, success, danger, warning, outline, ghost
 * @param {string} size - sm, md, lg
 * @param {boolean} disabled - standard disabled state
 * @param {boolean} loading - displays a loading spinner instead of standard children
 * @param {function} onClick - standard event click handler
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  onClick,
  type = 'button',
  className = '',
  ...props
}) {
  return (
    <button
      type={type}
      className={`btn btn-${variant} btn-${size} ${loading ? 'btn-loading' : ''} ${className}`}
      disabled={disabled || loading}
      onClick={onClick}
      {...props}
    >
      {loading && <span className="btn-spinner" />}
      <span className="btn-content">{children}</span>
    </button>
  );
}
