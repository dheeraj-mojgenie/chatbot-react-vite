/* eslint-disable react/jsx-no-bind */
import React from 'react';
import Multiselect from 'multiselect-react-dropdown';

function Select2({ show, options, selectedOptions, onSelect, onRemove, hasError, style }) {
  if (!show) {
    return <div />;
  }

  // Convert department objects to display names for the multiselect
  const displayOptions = options?.map((dept) => dept.attributes?.name || dept.name || dept) || [];

  // Convert selected department IDs back to display names
  const selectedDisplayValues =
    selectedOptions?.map((selectedId) => {
      const department = options?.find((dept) => dept.id === selectedId);
      return department?.attributes?.name || department?.name || selectedId;
    }) || [];

  return (
    <Multiselect
      className="basic-multi-select"
      isObject={false}
      onKeyPressFn={function noRefCheck() {}}
      onRemove={(selectedDisplayNames) => {
        // Convert display names back to department IDs
        const departmentIds =
          selectedDisplayNames?.map((displayName) => {
            const department = options?.find(
              (dept) => (dept.attributes?.name || dept.name || dept) === displayName
            );
            return department?.id || displayName;
          }) || [];
        onRemove(departmentIds);
      }}
      onSearch={function noRefCheck() {}}
      onSelect={(selectedDisplayNames) => {
        // Convert display names back to department IDs
        const departmentIds =
          selectedDisplayNames?.map((displayName) => {
            const department = options?.find(
              (dept) => (dept.attributes?.name || dept.name || dept) === displayName
            );
            return department?.id || displayName;
          }) || [];
        onSelect(departmentIds);
      }}
      customCloseIcon
      showCheckbox
      selectedValues={selectedDisplayValues}
      options={displayOptions}
      style={{
        chips: {
          background: '#DFE4F6',
          borderRadius: '5px',
          color: '#333',
          marginBottom: '0px',
        },
        multiselectContainer: {
          color: 'black',
          borderColor: 'transparent',
          borderRadius: '5px',
          ...style,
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
