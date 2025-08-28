import React from 'react';

function Select({ label, id, value }) {
  return (
    <div className="form-group mt-3">
      <label className="text-primary mb-1" htmlFor={id}>
        {label}
      </label>
      <select className="form-control  form-select bg-white" id={id}>
        <option>{value}</option>
        <option>{value}</option>
        <option>{value}</option>
        <option>{value}</option>
      </select>
    </div>
  );
}

export default Select;
