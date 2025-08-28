import React, { useEffect, useRef, useState } from 'react';

function SelectboxNew({
  options = [],
  isError = false,
  placeholder = 'Select',
  value = null,
  onClick,
  label,
  disabled = false,
  minWidth = '130px',
  zIndex = 100,
}) {
  const [open, setOpen] = useState(false);
  const [displayValue, setDisplayValue] = useState(placeholder);
  const [selectedItem, setSelectedItem] = useState(null);
  const componentRef = useRef(null);

  // Find the selected option based on the value
  useEffect(() => {
    const selected = options.find((option) => option.id === value);
    if (selected) {
      setSelectedItem(selected);
      setDisplayValue(selected.label);
    } else {
      setDisplayValue(placeholder);
      setSelectedItem(null);
    }
  }, [value, options, placeholder]);

  const selectboxBorder = {
    border: `1px solid ${isError ? 'red' : '#afb5bf'}`,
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

  const toggleDropdown = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    if (!disabled) {
      setOpen((prevOpen) => !prevOpen);
    }
  };

  const handleOptionSelect = (item, e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    setDisplayValue(item.label);
    setSelectedItem(item);

    if (onClick) {
      onClick(item);
    }

    setOpen(false);
  };

  // Handle clicking outside to close dropdown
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

  // Handle escape key press to close dropdown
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
      {label && <label className="mb-1 text-primary fs-13px">{label}</label>}
      <div
        className={`selectbox-selected-div rounded position-relative cursor-pointer bg-white ${
          disabled ? 'disabled-style' : ''
        }`}
        style={selectboxBorder}
      >
        <p
          className="defaultText m-0 px-2 d-flex align-items-center select-start-padding fs-12px fs-md-13px text-primary"
          onClick={toggleDropdown}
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
            <ul
              className="bg-white rounded-2 shadow scroll-custom p-2"
              style={dropdownPosition}
              onClick={(e) => e.stopPropagation()}
            >
              {options.map((item, index) => {
                const isSelected = selectedItem && item && selectedItem.id === item.id;

                return (
                  <li
                    key={index}
                    onClick={(e) => handleOptionSelect(item, e)}
                    className={`cursor-pointer bg-titan-water-hover color-blue-active-hover rounded ${
                      isSelected ? 'bg-titan-water color-blue-active' : ''
                    }`}
                    style={{
                      padding: '6px 10px',
                    }}
                  >
                    {item.label}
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

export default SelectboxNew;
