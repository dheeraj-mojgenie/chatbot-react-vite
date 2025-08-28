/* eslint-disable prefer-destructuring */
/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable no-shadow */
import React, { useEffect, useRef, useState } from 'react';
import SearchWithBorder from '../../../../common/components/common/SearchWithBorder';
import '../../../../styles/css/selectbox.css';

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
  selected = null, // Can be ID or full item object
  isError = false,
  minWidth = '130px',
  zIndex = 100,
  name,
}) {
  const [open, setOpen] = useState(false);
  const [internalSelected, setInternalSelected] = useState(null);
  const componentRef = useRef(null);

  // Helper to find item by ID
  const findItemById = (id) =>
    options.find(
      (option) => option.id === id || (option.attributes && option.attributes.id === id)
    );

  // Get display text for an item
  const getDisplayText = (item) => {
    if (!item) return placeholder;
    return item?.attributes?.name || item?.label || placeholder;
  };

  // Initialize and sync with selected prop
  useEffect(() => {
    let selectedItem = null;

    if (selected !== null) {
      if (typeof selected === 'object') {
        selectedItem = selected;
      } else {
        // Selected is an ID, find corresponding item
        selectedItem = findItemById(selected);
      }
    } else if (placeholder === '' && options.length > 0 && !internalSelected) {
      // Default to first option if no selection and no placeholder
      selectedItem = options[0];
      if (onSelect) {
        onSelect(options[0].id); // Pass only ID to parent
      }
    }

    if (selectedItem) {
      setInternalSelected(selectedItem);
    }
  }, [selected, options, placeholder, onSelect]);

  // Calculate the current display value
  const currentDisplayValue = internalSelected ? getDisplayText(internalSelected) : placeholder;

  // Style definitions
  const SelectboxBorder = {
    border: `1px solid ${isError ? 'red' : '#afb5bf'}`,
    height: '38px',
    minWidth,
  };

  const SelectboxBorder2 = {
    border: `1px solid ${isError ? 'red' : '#829bcf'}`,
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

    setInternalSelected(item);

    // Only pass the ID to parent
    if (onSelect) {
      onSelect(item.id);
    }
    setOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (componentRef.current && !componentRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener('mousedown', handleOutsideClick);
    }

    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [open]);

  // Close dropdown on Escape key
  useEffect(() => {
    const handleEscapeKey = (e) => {
      if (e.key === 'Escape') {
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
      {label && <label className="mb-1 text-primary fs-13px">{label}</label>}
      <div
        className={`selectbox-selected-div rounded position-relative cursor-pointer bg-white ${
          disabled ? 'disabled-style' : ''
        }`}
        id={id}
        style={style2 === 'true' ? SelectboxBorder2 : SelectboxBorder}
        name={name}
      >
        <p
          className="defaultText m-0 px-2 d-flex align-items-center select-start-padding fs-12px fs-md-13px text-primary"
          onClick={dropdownHandler}
          style={{ height: '100%', width: '100%', paddingRight: '30px' }}
        >
          {currentDisplayValue}
        </p>
        <img
          className="selectbox-arrow"
          src="/assets/call-flows-hours/CaretDown.svg"
          alt="dropdown indicator"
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
                const isSelected =
                  internalSelected &&
                  item &&
                  (internalSelected.id === item.id ||
                    (internalSelected.attributes && internalSelected.attributes.id === item.id));
                const displayText = getDisplayText(item);

                return (
                  <li
                    key={`${item.id}-${index}`}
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
                    {displayText}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
      {isError && (
        <p className="text-danger fs-12px mt-1">{isError || 'Please select a valid option'}</p>
      )}
    </div>
  );
}

export default Selectbox;
