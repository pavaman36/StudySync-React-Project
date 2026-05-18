import React from 'react';
import './Spinner.css';

/**
 * Reusable Spinner component
 * @param {string} size - sm, md, lg
 * @param {string} color - primary, secondary, light
 */
export default function Spinner({ size = 'md', color = 'primary' }) {
  return (
    <div className="spinner-wrapper">
      <div className={`spinner spinner-${size} spinner-${color}`} />
    </div>
  );
}
