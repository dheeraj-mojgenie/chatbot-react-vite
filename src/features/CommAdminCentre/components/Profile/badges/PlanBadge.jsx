import React from 'react';

function PlanBadge({ plan }) {
  return (
    <div className="d-flex justify-content-between justify-content-md-start bg-indigo-100 rounded gap-5 px-13px py-2">
      <p className="fs-13px text-primary mb-0">
        Plan: <span className="fw-medium text-blue-ylmn">{plan}</span>
      </p>
      <a className="text-decoration-none text-blue-active fs-13px fw-medium" href="/">
        Change plan
      </a>
    </div>
  );
}

export default PlanBadge;
