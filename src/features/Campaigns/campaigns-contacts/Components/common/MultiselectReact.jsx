import React, { useRef } from 'react';
import Multiselect from 'multiselect-react-dropdown';

function MultiselectReact({ options, onchange }) {
  const multiselectRef = useRef(null);
  const transformedOptions = options.map((option) => option?.attributes?.name);

  const handleChange = () => {
    if (multiselectRef.current) {
      const selectedItems = multiselectRef.current.getSelectedItems();
      const selectedItemsIds = selectedItems.map((selectedItem) => {
        const matchingOption = options.find(({ attributes }) => attributes.name === selectedItem);
        return matchingOption ? parseInt(matchingOption.id, 10) : null;
      });
      onchange(selectedItemsIds.filter((id) => id !== null));
    }
  };

  return (
    <Multiselect
      ref={multiselectRef}
      className="basic-multi-select"
      isObject={false}
      onSelect={handleChange}
      onRemove={handleChange}
      customCloseIcon
      showCheckbox
      options={transformedOptions}
      displayValue="name"
      // onKeyPressFn={function noRefCheck() {}}
      // onSearch={function noRefCheck() {}}
      style={{
        chips: {
          background: '#D1E2FF',
          borderRadius: '5px',
          color: '#333',
          marginBottom: '5px',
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

export default MultiselectReact;
