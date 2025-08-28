import React from 'react';

function RadioCirclewidget({ id, title, name }) {
  return (
    <div className="">
      <input
        id={id}
        className="gs-radio"
        name={name}
        type="radio"
        defaultChecked
      />
      <label
        htmlFor={id}
        className="radio-tick-label text-primary"
      >
        {title}
      </label>
    </div>

  );
}

export default RadioCirclewidget;
