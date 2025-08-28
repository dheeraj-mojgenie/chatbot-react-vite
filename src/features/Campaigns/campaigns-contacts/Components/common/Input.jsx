import React from 'react';

function Input({ id, onChange, style, label, name, type, disabled, placeholder, value, onInput }) {
  return (
    <div className="form-group w-100">
      <label className="text-primary mb-1" htmlFor={id}>
        {label}
      </label>
      <input
        name={name}
        type={type}
        className={`form-control clear-input ${disabled === true ? 'bg-white-azure' : 'bg-white'}`}
        id={id}
        placeholder={placeholder}
        disabled={disabled}
        defaultValue={value}
        onInput={onInput}
        onChange={onChange}
        style={style}
      />
    </div>
  );
}

export default Input;
