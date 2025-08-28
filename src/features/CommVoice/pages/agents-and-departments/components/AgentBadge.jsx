import React from 'react';

function AgentBadge({ title, bgColor, color, caseType, size, medium }) {
  return (
    <span>
      <a
        href="#/"
        data-bs-toggle="tooltip"
        data-bs-title={title}
        className={`bg-${bgColor} rounded text-${color} text-${caseType}  fs-${size} fw-${medium} my-0 px-2 py-1 d-inline-flex`}
      >
        {title}
      </a>
    </span>
  );
}

export default AgentBadge;
