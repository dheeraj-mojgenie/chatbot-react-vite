import React from 'react';

function FilterOptions() {
  return (
    <div className="d-flex align-items-center gap-2 edit-group-advanced-filter  ">
      <div>
        <span>Apply</span>
      </div>
      <div>
        <div className="dropdown all__dropdown">
          <div
            className="basic__advanced__dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 text-primary cursor-pointer"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            <span className="fs-13px color-blue-active">All</span>
            <img src="/analytics__images/arrow__down.svg" alt="" />
          </div>
          <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
            <li>
              <span className="dropdown-item cursor-pointer">All</span>
            </li>
            <li>
              <span className="dropdown-item cursor-pointer">page1</span>
            </li>
          </ul>
        </div>
      </div>
      <div>
        <span>filter groups</span>
      </div>
    </div>
  );
}

export default FilterOptions;
