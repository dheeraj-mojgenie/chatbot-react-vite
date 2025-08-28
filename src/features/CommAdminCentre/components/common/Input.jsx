import React from 'react';

function Input({ id, label, type, placeholder, disabled, value, onInput }) {
  return (
    <div className="form-group w-100 mt-3">
      <label className="text-primary mb-1" htmlFor={id}>
        {`${label}`}
      </label>
      <input
        type={type}
        className={`form-control ${disabled === true ? 'bg-white-azure' : 'bg-white'}`}
        id={id}
        placeholder={placeholder}
        disabled={disabled}
        defaultValue={value}
        onInput={onInput}
      />
    </div>
  );
}

export default Input;
