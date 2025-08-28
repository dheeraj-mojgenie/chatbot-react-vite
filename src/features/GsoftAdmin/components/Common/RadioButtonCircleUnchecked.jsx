import React from 'react';

function RadioButtonCircleUnchecked({ id, classs, name, checked, fontWeight, title, onChange }) {
  return (
    <div className="">
      <input
        id={id}
        className={`gs-radio ${classs || ''}`}
        name={name}
        type="radio"
        checked={checked}
        onChange={onChange}
      />
      <label htmlFor={id} className={`radio-tick-label text-primary ${fontWeight}`}>
        {title}
      </label>
    </div>
  );
}

export default RadioButtonCircleUnchecked;
