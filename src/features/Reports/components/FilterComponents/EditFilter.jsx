import React, { useState } from 'react';
import BasicFilter from './BasicFilter';
import FilterTypes from './FilterTypes';
import FilterOptions from './FilterOptions';
import AdvanceFilter from './AdvanceFilter';
import DateRange from './DateRange';

function EditFilter({ show = false, handleUpdateFilter, setfilterStore }) {
  const [filterType, setFilterType] = useState({
    type: 'basic-filter',
    label: 'Basic filter',
    basicFilter: { type1: '' },
  });

  if (show) {
    return (
      <ul className="custom__accordian">
        <li className="custom__accordian__item w-100 page__filter__accodian">
          <div
            className="custom__accodian__header px-4 py-3 d-flex align-items-center justify-content-between cursor-pointer w-100"
            onClick={() => {
              handleUpdateFilter('page-filters-edit');
            }}
          >
            <div className="d-flex align-items-center gap-2 pe-none">
              <span className="fs-13px fw-500">Page Filters</span>
              <img className="green__tick" src="/analytics__images/green-tick.svg" alt="" />
            </div>
          </div>
          <div className="custom__accodian__content px-4 py-3 pt-0">
            <div className="d-flex align-items-center justify-content-between basic__advanced__dropdown_wrap ">
              <FilterTypes filterType={filterType} setFilterType={setFilterType} />
              <FilterOptions />
            </div>

            <BasicFilter show={filterType.type === 'basic-filter'} />
            <AdvanceFilter show={filterType.type === 'advanced-filter'} />
            <DateRange setfilterStore={setfilterStore} />
          </div>
        </li>
      </ul>
    );
  }
  return null;
}

export default EditFilter;
