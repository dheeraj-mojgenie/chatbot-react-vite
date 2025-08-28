import React from 'react';
import '../../../../styles/css/checkbox.css';

function CheckboxButton({ id, title, onChange, checked, isInvalid }) {
  return (
    <div className={`check-box ${isInvalid && 'check-box-error'}`}>
      <input
        className="clear-check "
        type="checkbox"
        id={id}
        onChange={onChange}
        checked={checked}
      />
      <label className="text-primary mb-0 " htmlFor={id}>
        {title}
      </label>
    </div>
  );
}

export default CheckboxButton;
