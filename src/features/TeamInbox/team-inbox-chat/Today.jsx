import React from 'react';

function Today({ show = false }) {
  if (show) {
    return (
      <div className="time-break position-relative my-4">
        <span
          className="bg-white-lilac
        text-secondary fs-12px position-absolute px-3"
        >
          Today
        </span>
      </div>
    );
  }
  return null;
}

export default Today;
