import React from 'react';
import './LoadingSpinner.css';

export default function LoadingSpinner({ full = false, size = 48 }) {
  return (
    <div className={`spinner-wrap ${full ? 'spinner-wrap--full' : ''}`}>
      <svg
        className="spinner"
        viewBox="0 0 50 50"
        style={{ width: size, height: size }}
        aria-label="Loading"
      >
        <circle
          className="spinner__track"
          cx="25" cy="25" r="20"
          fill="none" strokeWidth="4"
        />
        <circle
          className="spinner__path"
          cx="25" cy="25" r="20"
          fill="none" strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
      <span className="spinner-label">Loading…</span>
    </div>
  );
}
