import React from 'react';

function InputForm({
  label,
  id,
  type,
  name,
  disabled,
  placeholder,
  defaultValue,
  value,
  onInput,
  onChange,
}) {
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
        defaultValue={defaultValue}
        value={value}
        onInput={onInput}
        onChange={onChange}
      />
    </div>
  );
}

export default InputForm;
