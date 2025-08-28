/* eslint-disable no-unused-vars */
import React, { useEffect, useState, useRef } from 'react';
import '../../../styles/scss/components/selectbox.scss';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';

function SelectboxTopbar({ options, label, disabled, id, style2, search, placeholder, exClass }) {
  const [option, setOption] = useState(options);
  const [open, setOpen] = useState(false);
  const [firstOption, setFirstOption] = useState(option[0]);

  const SelectboxBorder = {
    border: '1px solid #afb5bf',
    height: '38px',
  };

  const SelectboxBorder2 = {
    border: '1px solid #829bcf',
    height: '35px',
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

  const menuRef = useRef();

  const dropdownHandler = () => {
    setOpen(!open);
  };

  const optionChangeHandler = (e) => {
    setOpen(!open);
    setFirstOption(e.target.innerText);
  };

  useEffect(() => {
    const handler = (e) => {
      // Ensure menuRef.current is not null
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
      // Clean up event listeners when component unmounts
      document.removeEventListener('mousedown', handler);
      document.removeEventListener('keydown', escapePress);
    };
  }, []);

  return (
    <div>
      {label ? <label className="mb-1 text-primary fs-13px">{label}</label> : ''}
      <div
        className={`selectbox-selected-div rounded position-relative cursor-pointer bg-white ${
          disabled === 'true' ? 'disabled-style' : ''
        }`}
        id={id && id}
        style={style2 === 'true' ? SelectboxBorder2 : SelectboxBorder}
        ref={menuRef}
      >
        <p
          className="defaultText m-0 d-flex align-items-center select-start-padding fs-12px fs-md-13px text-primary"
          onClick={dropdownHandler}
          style={{ height: '100%', width: '100%', paddingRight: '30px' }}
        >
          {firstOption}
        </p>
        <img
          className="selectbox-arrow"
          src="/assets/CaretDown.svg"
          alt=""
          style={selectboxImage}
        />
        {open ? (
          <div className="select-dropdown-top">
            {search ? (
              <div
                className="p-3 bg-white shadow-6 rounded-top position-relative"
                style={{ zIndex: '2' }}
              >
                <SearchWithBorder placeholderText={placeholder} />
              </div>
            ) : (
              ''
            )}
            <ul
              className="bg-white rounded-2 shadow-2 scroll-custom p-1 selectbox-option-wrap"
              id={id}
              style={search ? dropdownPositionOne : dropdownPosition}
            >
              {option.map((item, index) => (
                <li
                  key={index}
                  onClick={optionChangeHandler}
                  className={`cursor-pointer bg-titan-water-hover color-blue-active-hover rounded ${
                    (exClass || 'asd', index === 1 ? 'active' : '')
                  }`}
                  style={{ padding: '10px', marginBottom: '2px' }}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ) : (
          ''
        )}
      </div>
    </div>
  );
}

export default SelectboxTopbar;
