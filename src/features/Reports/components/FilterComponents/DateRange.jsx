import React from 'react';
import RangeFilter from '../RangeFilter';

function DateRange({ setfilterStore }) {
  return (
    <div className="date__range__wrap     ">
      <p className="fs-13px mt-3 mb-2">Date range</p>

      <div className="date__range__filter d-flex     ">
        <div className="" style={{ flexBasis: 'calc(100% - 35px)' }}>
          <RangeFilter setfilterStore={setfilterStore} />
        </div>
      </div>
    </div>
  );
}

export default DateRange;
