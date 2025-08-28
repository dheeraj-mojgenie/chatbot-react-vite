import React, { useEffect, useState } from 'react';

function FilterDropdown({
  children,
  onApplyFilter,
  onClearFilter,
  onCloseFilter,
  isActiveFilter = false,
}) {
  const [isFilterApplied, setIsFilterApplied] = useState(false);
  // const [showDropDown, setShowDropDown] = useState(false);

  useEffect(() => {
    if (!isFilterApplied) {
      onCloseFilter();
    }
  }, [isFilterApplied]);

  useEffect(() => {
    if (isActiveFilter) {
      setIsFilterApplied(true);
    } else {
      setIsFilterApplied(false);
    }
  }, [isActiveFilter]);

  return (
    <div>
      <div className={`filter-wrap  ${isFilterApplied ? 'd-none' : ''}`}>
        <a
          href="#/"
          className="filter-btn p-10px fw-medium rounded-3 border role-selection"
          id="roleSelection"
          data-bs-toggle="dropdown"
          onClick={(e) => {
            e.preventDefault();
            // e.stopPropagation();
            // setShowDropDown(!showDropDown);
          }}
        >
          {/* <span className="filter-text">Filter</span> */}
          <img
            src="/assets/black-filter.svg"
            alt=""
            //  className="ps-0 ps-lg-3 ps-sm-3 ps-xl-3"
          />
        </a>
        <ul
          className="dropdown-menu p-4"
          style={{ width: '215px' }}
          onClick={(e) => {
            e.stopPropagation();
          }}
          // className="p-4 shadow-lg"
          // style={{
          //   display: showDropDown ? 'block' : 'none',
          //   width: '215px',
          //   backgroundColor: 'white',
          //   border: 'none',
          //   borderRadius: '6px',
          //   position: 'absolute',
          //   zIndex: '999',
          //   marginTop: '12px',
          //   marginLeft: window.innerWidth <= 768 ? '-180px' : '-5px',
          // }}
        >
          <div className="d-flex flex-column">{children}</div>
          <div className="d-flex flex-column mt-3">
            <div className="setting-buttons d-flex align-items-center mt-2">
              <button
                id="applyBtn"
                type="button"
                className="btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px"
                onClick={() => {
                  setIsFilterApplied(true);
                  onApplyFilter();
                }}
              >
                Apply
              </button>
              <a
                href="#/"
                type="button"
                id="roleCancel"
                className="d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px ms-3"
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  onClearFilter();
                }}
              >
                Clear
              </a>
            </div>
          </div>
        </ul>
      </div>
      <div id="selectedRole" className={`${isFilterApplied ? '' : 'd-none'}`}>
        <a
          href="#/"
          className="p-10px rounded text-blue-active border border-blue-active position-relative"
          onClick={(e) => {
            e.preventDefault();
            setIsFilterApplied(false);
          }}
        >
          <span className="position-absolute top-0 start-100 translate-middle p-5px bg-blue-active border border-light rounded-circle">
            <span className="visually-hidden">New alerts</span>
          </span>
          <img src="/assets/close-blue.svg" alt="" />
        </a>
      </div>
    </div>
  );
}

export default FilterDropdown;
