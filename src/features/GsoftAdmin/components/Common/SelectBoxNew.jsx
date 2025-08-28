import React, { useEffect, useRef, useState } from 'react';
import SearchWithBorder from '../../../../common/components/common/SearchWithBorder';

function SelectBoxNew({
  options,
  label,
  disabled,
  id,
  search,
  placeholder,
  classs,
  onSelect,
  disableIds = [],
  selected = options[0],
  className = '',
  formik,
}) {
  const [open, setOpen] = useState(false);
  const [firstOption, setFirstOption] = useState(selected);
  const menuRef = useRef();

  const SelectboxBorder = {
    border: '1px solid #afb5bf',
    height: '38px',
  };

  const SelectboxBorder2 = {
    border: '1px solid red',
    height: '38px',
  };

  const selectboxImage = {
    position: 'absolute',
    top: '50%',
    right: '10px',
    transform: 'translateY(-50%)',
    pointerEvents: 'none',
  };

  const dropdownPosition = {
    position: 'absolute',
    top: 'calc(100% + 1px)',
    width: '100%',
    left: '0',
    zIndex: '2',
    maxHeight: '200px',
  };

  const dropdownPositionOne = {
    position: 'absolute',
    top: 'calc(100% + 1px)',
    width: '100%',
    left: '0',
    zIndex: '2',
    maxHeight: '200px',
    marginTop: '52px',
  };

  const dropdownHandler = () => {
    setOpen(!open);
  };

  const optionChangeHandler = (e, isDisabled) => {
    if (isDisabled) return; // Prevent action if the option is disabled

    const selectedOption = e.target.innerText;
    setFirstOption(selectedOption);
    setOpen(!open);

    // Call the provided onSelect callback with the selected option
    onSelect(selectedOption);
  };

  useEffect(() => {
    const handler = (e) => {
      // Close dropdown when clicking outside of the component
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handler);

    const escapePress = (e) => {
      if (e.keyCode === 27) {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', escapePress);

    return () => {
      document.removeEventListener('mousedown', handler);
      document.removeEventListener('keydown', escapePress);
    };
  }, []);

  return (
    <div>
      {label ? <label className="mb-1 text-primary fs-13px">{label}</label> : ''}
      <div
        className={`selectbox-selected-div rounded position-relative cursor-pointer bg-white ${className} ${
          disabled === 'true' ? 'disabled-style' : ''
        }`}
        id={id && id}
        style={className !== '' ? SelectboxBorder2 : SelectboxBorder}
        ref={menuRef}
      >
        <p
          className="defaultText m-0 px-2 d-flex align-items-center ps-3"
          onClick={dropdownHandler}
          style={{ height: '100%', width: '100%', paddingRight: '30px !important' }}
        >
          {firstOption === '' ? options[0] : firstOption}
        </p>
        <img
          className="selectbox-arrow"
          src="/assets/call-flows-hours/CaretDown.svg"
          alt=""
          style={selectboxImage}
        />
        {open ? (
          <div>
            {search ? (
              <div className="p-3 bg-white">
                <SearchWithBorder
                  placeholderText={placeholder}
                  onChange={() => {}}
                  clearBtn={() => {}}
                />
              </div>
            ) : (
              ''
            )}
            <ul
              className="bg-white rounded-2 shadow scroll-custom p-2"
              id={id}
              style={search ? dropdownPositionOne : dropdownPosition}
            >
              {options.map((item, index) => {
                const isDisabled = disableIds.includes(item);

                return (
                  <li
                    key={index}
                    onClick={(e) => optionChangeHandler(e, isDisabled)}
                    className={`cursor-pointer bg-titan-water-hover color-blue-active-hover rounded ${
                      classs || ''
                    } ${isDisabled ? 'disabled-option' : ''} ${
                      item === (selected || options[0]) && 'bg-titan-water color-blue-active'
                    }`}
                    style={{
                      padding: '10px',
                      color: isDisabled ? '#b5b5b5' : 'inherit',
                      pointerEvents: isDisabled ? 'none' : 'auto',
                    }}
                  >
                    {item}
                  </li>
                );
              })}
            </ul>
          </div>
        ) : (
          ''
        )}
      </div>
      {formik?.touched?.tenant && formik?.errors?.tenant && (
        <div className="invalid-feedback">{formik?.errors?.tenant}</div>
      )}
    </div>
  );
}

export default SelectBoxNew;
