import React from 'react';

function FilterTypes({ filterType, setFilterType }) {
  return (
    <div>
      <div className="dropdown basic__advanced__dropdown mb-1">
        <div
          className="basic__advanced__dropdown__trigger py-1 px-2 ps-0 d-inline-flex align-items-center gap-2 text-primary cursor-pointer"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <span className="fs-13px">{filterType.label}</span>
          <img src="/analytics__images/arrow__down.svg" alt="" />
        </div>
        <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
          <li
            onClick={() => {
              setFilterType({ type: 'basic-filter', label: 'Basic filter' });
            }}
          >
            <span className="dropdown-item cursor-pointer">Basic filter</span>
          </li>
          <li
            onClick={() => {
              setFilterType({ type: 'advanced-filter', label: 'Advanced filter' });
            }}
          >
            <span className="dropdown-item cursor-pointer">Advanced filter</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default FilterTypes;
