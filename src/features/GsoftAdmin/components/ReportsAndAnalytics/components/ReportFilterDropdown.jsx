import React, { useState, useRef, useEffect } from 'react';

function ReportFilterDropdown({
  options = [],
  selected = null,
  onSelect,
  placeholder = '-select-',
  disabled = false,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const getSelectedLabel = () => {
    if (!selected) return placeholder;
    const selectedOption = options.find((option) => option.value === selected);
    return selectedOption ? selectedOption.label : placeholder;
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleOptionSelect = (value) => {
    if (onSelect) {
      onSelect(value);
    }
    setIsOpen(false);
  };

  const toggleDropdown = () => {
    if (!disabled) {
      setIsOpen(!isOpen);
    }
  };

  return (
    <div className="dropdown report-filter-dropdown" ref={dropdownRef}>
      <button
        className={`btn fs-13px fw-normal text-primary ${disabled ? 'disabled' : ''}`}
        type="button"
        onClick={toggleDropdown}
        aria-expanded={isOpen}
        disabled={disabled}
        style={{
          minWidth: '90px',
          textAlign: 'left',
          backgroundColor: 'white',
          border: '1px solid #ced4da',
        }}
      >
        {getSelectedLabel()}
      </button>
      {isOpen && options.length > 0 && (
        <ul
          className="dropdown-menu p-2 show"
          style={{
            position: 'absolute',
            inset: '0px auto auto 0px',
            transform: 'translate(0px, 40px)',
          }}
        >
          <li>
            <a
              className="dropdown-item px-2 py-1 fs-13px"
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                handleOptionSelect(null);
              }}
            >
              {placeholder}
            </a>
          </li>
          {options.map((option) => (
            <li key={option.id}>
              <a
                className={`dropdown-item px-2 py-1 fs-13px ${
                  selected === option.value ? 'active' : ''
                }`}
                href="#/"
                onClick={(e) => {
                  e.preventDefault();
                  handleOptionSelect(option.value);
                }}
              >
                {option.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ReportFilterDropdown;
