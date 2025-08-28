import React, { useState } from 'react';
import { dateRangeOptions } from '../data';
import OnDateRange from './FilterComponents/OnDateRange';
import SinceDateRange from './FilterComponents/SinceDateRange';
import InTheLastDateRange from './FilterComponents/InTheLastDateRange';
import InTheNextDateRange from './FilterComponents/InTheNextDateRange';
import BetweenDateRange from './FilterComponents/BetweenDateRange';
import '../../../styles/scss/pages/analytics-dashboard/page-filter.scss';

function RangeFilter({ setfilterStore }) {
  const [selectedDateRangeType, setSelectedDateRangeType] = useState({});

  return (
    <div className="basic__filter__select form-control bg-white px-2 d-flex align-items-center gap-2 flex-wrap position-relative">
      <div className="dropdown range__first__dropdown">
        <div
          className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <span className="fs-13px">{selectedDateRangeType?.label || 'Select'}</span>
          <img src="/analytics__images/arrow__down.svg" alt="" />
        </div>
        <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
          {dateRangeOptions.map((e) => (
            <li key={e.id}>
              <span
                className="dropdown-item"
                onClick={() => {
                  setSelectedDateRangeType(e);
                }}
              >
                {e.label}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {selectedDateRangeType.type === 'on' && <OnDateRange setfilterStore={setfilterStore} />}
      {selectedDateRangeType.type === 'since' && <SinceDateRange />}
      {selectedDateRangeType.type === 'in-the-last' && <InTheLastDateRange />}
      {selectedDateRangeType.type === 'in-the-next' && <InTheNextDateRange />}
      {selectedDateRangeType.type === 'between' && <BetweenDateRange />}
    </div>
  );
}

export default RangeFilter;
