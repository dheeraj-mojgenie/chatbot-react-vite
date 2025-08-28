import React, { useState, useRef, useEffect } from 'react';
// import SearchWithBorder from '../../../../common/components/common/SearchWithBorder';

function SelectboxUpdated({
  label,
  options,
  isError,
  initialValue = 'select',
  onChange,
  nameAttribute = 'name',
  name = '',
  selected,
}) {
  const [isDropDownOpen, setIsDropDownOpen] = useState(false);

  const selectboxRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectboxRef?.current && !selectboxRef?.current.contains(event?.target)) {
        setIsDropDownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [selectboxRef]);

  const handleSelect = (contact, event) => {
    event.stopPropagation();
    setIsDropDownOpen(false);
    onChange(contact);
  };

  const handleToggleDropDown = () => {
    setIsDropDownOpen((prev) => !prev);
  };

  return (
    <div ref={selectboxRef}>
      {label && <label className="mb-1 text-primary fs-13px">{label}</label>}
      <div
        className="selectbox-selected-div rounded position-relative cursor-pointer bg-white "
        style={{ height: '38px', border: isError ? '1px solid red' : '1px solid #afb5bf' }}
        onClick={handleToggleDropDown}
      >
        <p
          className="defaultText m-0 px-2 d-flex align-items-center ps-3"
          style={{ height: '100%', width: '100%' }}
        >
          {options?.length === 0 ? 'No options available' : selected || initialValue}
        </p>
        <img
          className="selectbox-arrow"
          src="/assets/call-flows-hours/CaretDown.svg"
          alt=""
          style={{
            position: 'absolute',
            top: '50%',
            right: '10px',
            transform: 'translateY(-50%)',
            pointerEvents: 'none',
          }}
        />

        {isDropDownOpen && options?.length !== 0 && (
          <ul
            className="bg-white rounded-2 shadow scroll-custom p-2"
            style={{
              position: 'absolute',
              top: 'calc(100% + 1px)',
              width: '100%',
              left: '0',
              zIndex: '2',
              maxHeight: '200px',
              // inset: '0px auto auto 0px',
              // margin: ' 0px',
              // transform: 'translate3d(0px, 40px, 0px)',
            }}
          >
            {/* <div className="p-3">
              <SearchWithBorder placeholderText="hjkjh" />
            </div> */}

            {options?.map((contact, index) => (
              <li
                key={index}
                name={name}
                onClick={(event) => handleSelect(contact, event)}
                className={`cursor-pointer rounded ${
                  contact?.id === selected ||
                  contact?.attributes?.[nameAttribute] === selected ||
                  contact === selected
                    ? 'bg-titan-water color-blue-active-hover'
                    : 'bg-titan-water-hover'
                }`}
                style={{ padding: '10px' }}
              >
                {contact?.attributes?.[nameAttribute] || contact}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default SelectboxUpdated;
