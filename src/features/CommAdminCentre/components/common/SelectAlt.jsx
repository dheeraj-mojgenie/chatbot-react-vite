/* eslint-disable implicit-arrow-linebreak */
import React from 'react';
import ReactSelect from 'react-select';

function SelectAlt({ options, onChange, name, value }) {
  function handleChange(selectedOption) {
    onChange(selectedOption);
  }

  return (
    <ReactSelect
      options={options}
      name={name}
      classNames={{
        control: () =>
          'd-flex flex-nowrap justify-content-between border border-gray-400 bg-white px-2 py-0 h-38px',
        valueContainer: () => 'd-flex align-items-center p-0',
        menuList: () => 'py-0',
        input: () => 'max-w-0px',
      }}
      onChange={(selectedOption) => handleChange(selectedOption)}
      value={value}
    />
  );
}

export default SelectAlt;
