import React from 'react';

function ViewFull({ id, text, moreText }) {
  return (
    <div>
      <input type="checkbox" className="read-full-state" id={id} />

      <p className="read-full-wrap text-primary fw-normal mb-0">
        {text} <span className="read-full-target">{moreText}</span>
      </p>

      <label htmlFor={id} className="read-full-trigger">
        {' '}
      </label>
    </div>
  );
}

export default ViewFull;
