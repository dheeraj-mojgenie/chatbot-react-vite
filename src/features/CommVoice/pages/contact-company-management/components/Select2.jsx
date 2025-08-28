import React from 'react';
import Multiselect from 'multiselect-react-dropdown';

function Select2() {
  return (
    <Multiselect
      className="basic-multi-select"
      isObject={false}
      onKeyPressFn={() => {}}
      onRemove={() => {}}
      onSearch={() => {}}
      onSelect={() => {}}
      customCloseIcon
      showCheckbox
      options={['Firstweek', 'New']}
      style={{
        chips: {
          background: '#D1E2FF',
          borderRadius: '5px',
          color: '#333',
          marginBottom: '0px',
        },
        multiselectContainer: {
          color: 'black',
        },
        searchBox: {
          border: '1px solid #b2bcc8',
          borderRadius: '5px',
        },
      }}
    />
  );
}
export default Select2;
