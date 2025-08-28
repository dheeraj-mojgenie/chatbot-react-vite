import React from 'react';

function SmsTemplate({ title, children }) {
  return (
    <div
      className="template-box border-transparent d-flex bg-white shadow-6 rounded p-4 gap-3 mt-3"
      role="button"
    >
      <div className="d-flex flex-column">
        <div className="fw-medium text-primary">{title}</div>
        <div>
          <div className="text-secondary mt-2 ">{children}</div>
        </div>
      </div>
    </div>
  );
}

export default SmsTemplate;
