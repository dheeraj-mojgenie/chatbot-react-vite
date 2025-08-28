import React from 'react';
//
function Select({ label, id, value, disabled, options = [], onChange, style }) {
  return (
    <div className="form-group mt-3" style={{ maxHeight: '300px' }}>
      <label
        // className={`${value === '' ? 'text-santa-grey' : 'text-primary'} mb-1`} htmlFor={id}
        className={`${value === '' ? 'text-primary' : 'text-primary'} mb-1`}
        htmlFor={id}
      >
        {label}
      </label>
      <select
        // className={`form-control  form-select border border-gray ${
        //   value === '' ? 'bg-cultured-white text-santa-grey' : 'bg-white'
        // }`}
        className={`form-control form-select ${value === '' ? 'bg-white' : 'bg-white'}`}
        id={id}
        disabled={disabled}
        onChange={(event) => {
          onChange(event.target.options[event.target.selectedIndex].text);
        }}
        style={style}
      >
        <option key={0} disabled>
          Select
        </option>
        {options.map((e, index) => (
          <option key={index}>{`(${e.offset}) ${e.timezone}`}</option>
        ))}
      </select>
    </div>
  );
}

export default Select;
