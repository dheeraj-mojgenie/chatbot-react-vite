import React from 'react';

function ReadMoreLess({ text, moreText, id }) {
  return (
    <div>
      <input type="checkbox" className="read-more-state" id={id} />

      <p className="read-more-wrap text-primary fw-normal mb-0">
        {text} <span className="read-more-target">{moreText}</span>
      </p>

      <label htmlFor={id} className="read-more-trigger" />
    </div>
  );
}

export default ReadMoreLess;
