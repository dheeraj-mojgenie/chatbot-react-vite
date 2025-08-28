import React from 'react';

function SelectRight({
  label, id, value, commonId, name, onChange, style, options
}) {
  return (
    <div className="form-group mt-3" id={commonId}>
      <label className="text-primary mb-1" htmlFor={id}>
        {label}
      </label>
      <select
        className="form-control  form-select bg-white"
        id={id}
        name={name}
        onChange={onChange}
        style={style}
        value={value}
      >
        <option>{value}</option>
        {
                    options?.map((e, index) => (<option key={index}>{e?.value}</option>))
                }
      </select>
    </div>
  );
}

export default SelectRight;
