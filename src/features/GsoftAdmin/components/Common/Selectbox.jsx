import React, { useEffect, useRef, useState } from 'react';
import SearchWithBorder from '../../../../common/components/common/SearchWithBorder';

function Selectbox({
  options = [],
  label,
  disabled,
  id,
  style2,
  search,
  placeholder = '',
  classs,
  onSelect,
  disableIds = [],
  selected = [],
  isError = false,
  minWidth = '130px',
  zIndex = 100,
}) {
  const [open, setOpen] = useState(false);
  const [displayValue, setDisplayValue] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const componentRef = useRef(null);

  const SelectboxBorder = {
    border: `1px solid ${isError ? 'red' : ' #afb5bf'} `,
    height: '38px',
    minWidth,
  };

  const SelectboxBorder2 = {
    border: `1px solid ${isError ? 'red' : ' #829bcf'} `,
    height: '38px',
    minWidth,
  };

  const selectboxImage = {
    position: 'absolute',
    top: '50%',
    right: '5px',
    transform: 'translateY(-50%)',
    pointerEvents: 'none',
  };

  const dropdownPosition = {
    position: 'absolute',
    top: 'calc(100% + 1px)',
    width: '100%',
    left: '0',
    zIndex,
    maxHeight: '200px',
    backgroundColor: 'white',
  };

  const dropdownPositionOne = {
    position: 'absolute',
    top: 'calc(100% + 1px)',
    width: '100%',
    left: '0',
    zIndex,
    maxHeight: '200px',
    marginTop: '52px',
    backgroundColor: 'white',
  };

  // Helper function to find the selected item from options
  const findSelectedItem = (selectedValue) => {
    if (!selectedValue || !options.length) return null;

    // If selectedValue is already an object with id and label
    if (typeof selectedValue === 'object' && selectedValue.id && selectedValue.label) {
      return selectedValue;
    }

    // If selectedValue is a string, find matching item in options
    if (typeof selectedValue === 'string') {
      // First try to match by value property
      const foundByValue = options.find((option) => option.value === selectedValue);
      if (foundByValue) return foundByValue;

      // Then try to match by label property
      const foundByLabel = options.find((option) => option.label === selectedValue);
      if (foundByLabel) return foundByLabel;

      // Finally try to match by id (if id is string)
      const foundById = options.find((option) => String(option.id) === selectedValue);
      if (foundById) return foundById;
    }

    // If selectedValue is a number, try to match by id
    if (typeof selectedValue === 'number') {
      const foundById = options.find((option) => option.id === selectedValue);
      if (foundById) return foundById;
    }

    return null;
  };

  // Initialize selected item and display value
  useEffect(() => {
    const foundItem = findSelectedItem(selected);

    if (foundItem) {
      setSelectedItem(foundItem);
      setDisplayValue(foundItem.label);
    } else if (placeholder === '' && options && options.length > 0) {
      // If no placeholder and no selected item, select first option
      const firstOption = options[0];
      setDisplayValue(firstOption?.label);
      setSelectedItem(firstOption);
      if (onSelect) {
        onSelect(firstOption);
      }
    } else {
      // Show placeholder if no selection
      setDisplayValue(placeholder);
      setSelectedItem(null);
    }
  }, [selected, options, placeholder]);

  const dropdownHandler = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    if (disabled !== 'true') {
      setOpen((prevOpen) => !prevOpen);
    }
  };

  const optionChangeHandler = (item, isDisabled, e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    if (isDisabled) return;

    setDisplayValue(item.label);
    setSelectedItem(item);

    if (onSelect) onSelect(item);
    setOpen(false);
  };

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (componentRef.current && !componentRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    if (open) {
      const timer = setTimeout(() => {
        document.addEventListener('mousedown', handleOutsideClick);
      }, 10);
      return () => {
        clearTimeout(timer);
        document.removeEventListener('mousedown', handleOutsideClick);
      };
    }

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [open]);

  useEffect(() => {
    const handleEscapeKey = (e) => {
      if (e.key === 'Escape' || e.keyCode === 27) {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscapeKey);

    return () => {
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, []);

  return (
    <div className="position-relative" ref={componentRef}>
      {label ? <label className="mb-1 text-primary fs-13px">{label}</label> : ''}
      <div
        className={`selectbox-selected-div rounded position-relative cursor-pointer bg-white ${
          disabled === 'true' ? 'disabled-style' : ''
        }`}
        id={id && id}
        style={style2 === 'true' ? SelectboxBorder2 : SelectboxBorder}
      >
        <p
          className="defaultText m-0 px-2 d-flex align-items-center select-start-padding fs-12px fs-md-13px text-primary"
          onClick={dropdownHandler}
          style={{ height: '100%', width: '100%', paddingRight: '30px !important' }}
        >
          {displayValue}
        </p>
        <img
          className="selectbox-arrow"
          src="/assets/call-flows-hours/CaretDown.svg"
          alt=""
          style={selectboxImage}
        />

        {open && (
          <div className="selectbox-options-container">
            {search && (
              <div className="p-3 bg-white">
                <SearchWithBorder
                  placeholderText={placeholder}
                  onChange={() => {}}
                  clearBtn={() => {}}
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
            )}
            <ul
              className="bg-white rounded-2 shadow scroll-custom p-2"
              id={id}
              style={search ? dropdownPositionOne : dropdownPosition}
              onClick={(e) => e.stopPropagation()}
            >
              {options.map((item, index) => {
                const isDisabled = disableIds.includes(item?.id);
                const isSelected = selectedItem && item && selectedItem.id === item.id;

                return (
                  <li
                    key={index}
                    onClick={(e) => optionChangeHandler(item, isDisabled, e)}
                    className={`cursor-pointer bg-titan-water-hover color-blue-active-hover rounded ${
                      classs || ''
                    } ${isDisabled ? 'disabled-option' : ''} ${
                      isSelected ? 'bg-titan-water color-blue-active' : ''
                    }`}
                    style={{
                      padding: '6px 10px',
                      color: isDisabled ? '#b5b5b5' : 'inherit',
                      pointerEvents: isDisabled ? 'none' : 'auto',
                    }}
                  >
                    {item?.label || item}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default Selectbox;
