import React from 'react';
import BasicFilterSelect from '../BasicFilterSelect';

function BasicFilter({ show = false, setFilterType }) {
  if (show) {
    return (
      <div className="basic__filter__wrap">
        <div className="edit_filter d-flex">
          <div className="" style={{ flexBasis: 'calc(100% - 35px)' }}>
            <BasicFilterSelect name="" setFilterType={setFilterType} />
          </div>
          {/* <div
            className="d-flex align-items-center justify-content-end cursor-pointer"
            style={{ flexBasis: '35px' }}
          >
            <img src="/analytics__images/minus__circle__red.svg" alt="" />
          </div> */}
        </div>
      </div>
    );
  }
  return null;
}

export default BasicFilter;
