import React from 'react';

function CheckboxTickChat({ title, checkid, onChange, ref, name, value }) {
  return (
    <div className="flex-row-reverse justify-content-between">
      <label className="switch">
        <input
          name={name}
          ref={ref}
          type="checkbox"
          id={checkid}
          onChange={(e) => onChange(e)}
          value={value}
        />
        <span className="slider round" />
      </label>
      <span className="fw-normal text-primary check-title">{title}</span>
    </div>
  );
}

export default CheckboxTickChat;
