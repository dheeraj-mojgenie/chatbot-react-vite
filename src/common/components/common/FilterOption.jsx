import React, { useEffect, useRef, useState } from 'react';
import SearchWithBorder from './SearchWithBorder';
import '../../../styles/scss/components/selectbox.scss';

function FilterOption({
  children,
  label,
  selectedOptionName,
  search = false,
  searchTerm = '',
  setSearchTerm = () => {},
}) {
  const [showDropDown, setShowDropDown] = useState(false);
  const selectboxRef = useRef(null);

  const handleSearchFilterTerm = (e) => {
    setSearchTerm(e.target.value);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectboxRef.current && !selectboxRef.current.contains(event.target)) {
        setShowDropDown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [selectboxRef]);

  return (
    <div ref={selectboxRef}>
      <label className="mb-1 text-primary fs-13px mt-3">{label}</label>
      <div
        className="selectbox-selected-div rounded position-relative cursor-pointer bg-white "
        style={{ border: '1px solid #afb5bf', height: '38px' }}
        onClick={(e) => {
          e.stopPropagation();
          setShowDropDown(!showDropDown);
        }}
      >
        <p
          className="defaultText m-0 px-2 d-flex align-items-center select-start-padding fs-12px fs-md-13px text-primary"
          style={{ height: '100%', width: '100%', paddingRight: '30px' }}
        >
          {selectedOptionName || '-No options available-'}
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
        {showDropDown && children?.length !== 0 && (
          <div className="select-dropdown-top">
            <ul
              className="bg-white rounded-2 shadow-2 scroll-custom p-1 selectbox-option-wrap"
              style={{
                position: 'absolute',
                top: 'calc(100% + 1px)',
                width: '100%',
                left: '0',
                zIndex: '2',
                maxHeight: '200px',
              }}
            >
              {search && (
                <div
                  className="py-3"
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                  }}
                >
                  <SearchWithBorder
                    placeholderText="search"
                    searchTerm={searchTerm}
                    onChange={handleSearchFilterTerm}
                    clearBtn={() => {
                      setSearchTerm('');
                    }}
                  />
                </div>
              )}
              {children}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default FilterOption;
