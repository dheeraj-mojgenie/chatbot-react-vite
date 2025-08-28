import React from 'react';

function TextArea({ label, placeholder, rowCount }) {
  return (
    <div className="form-group mt-3">
      <label className="text-primary mb-1">{label}</label>
      <textarea className="form-control bg-white" rows={rowCount} placeholder={placeholder} />
    </div>
  );
}

export default TextArea;
