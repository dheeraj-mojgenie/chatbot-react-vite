import React from 'react';

function ProgressBar({ height, percent }) {
  return (
    <div className="progress" style={{ height }}>
      <div
        className="progress-bar bg-blue-active rounded-pill"
        role="progressbar"
        aria-label="Example 20px high"
        style={{ width: `${percent}%` }}
        aria-valuenow={percent}
        aria-valuemin="0"
        aria-valuemax="100"
      />
    </div>
  );
}

export default ProgressBar;
