import React from 'react';
import BasicFilterSelect from '../BasicFilterSelect';

function AdvanceFilter({ show }) {
  if (show) {
    return (
      <div className="advanced__filter__wrap ">
        <div className="advanced__filter__wrap__inner p-3 pt-2 rounded">
          <div className="d-flex align-items-center gap-2 mb-1">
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
                    <span className="dropdown-item cursor-pointer">All</span>
                  </li>
                </ul>
              </div>
            </div>
            <div>
              <span>filter</span>
            </div>
          </div>
          <div className="edit_filter d-flex">
            <div className="" style={{ flexBasis: 'calc(100% - 35px)' }}>
              <BasicFilterSelect name="main__dropdown__two" />
            </div>
            <div
              className="d-flex align-items-center justify-content-end cursor-pointer"
              style={{ flexBasis: '35px' }}
            >
              <img src="/analytics__images/minus__circle__red.svg" alt="" />
            </div>
          </div>
          <div className="edit_filter d-flex mt-2">
            <div className="" style={{ flexBasis: 'calc(100% - 35px)' }}>
              <BasicFilterSelect name="main__dropdown__two" />
            </div>
            <div
              className="d-flex align-items-center justify-content-end cursor-pointer"
              style={{ flexBasis: '35px' }}
            >
              <img src="/analytics__images/minus__circle__red.svg" alt="" />
            </div>
          </div>
          <div className="d-inline-flex gap-2 align-items-center mt-2 cursor-pointer">
            <img src="/analytics__images/blue__add__icon.svg" alt="" />
            <span className="fs-12px color-blue-active">Filter</span>
          </div>
        </div>
        <div className="d-flex justify-content-center p-3">
          <span className="px-3 py-2 bg-alice-blue rounded">AND</span>
        </div>
        <div className="advanced__filter__wrap__inner p-3 rounded">
          <div className="edit_filter d-flex">
            <div className="" style={{ flexBasis: 'calc(100% - 35px)' }}>
              <BasicFilterSelect name="main__dropdown__two" />
            </div>
            <div
              className="d-flex align-items-center justify-content-end cursor-pointer"
              style={{ flexBasis: '35px' }}
            >
              <img src="/analytics__images/minus__circle__red.svg" alt="" />
            </div>
          </div>
          <div className="d-inline-flex gap-2 align-items-center mt-2 cursor-pointer">
            <img src="/analytics__images/blue__add__icon.svg" alt="" />
            <span className="fs-12px color-blue-active">Filter</span>
          </div>
        </div>
        <div className="d-flex justify-content-center p-3">
          <span className="px-3 py-2 bg-alice-blue rounded">AND</span>
        </div>
        <div className="advanced__filter__wrap__inner p-3 rounded">
          <div className="edit_filter d-flex">
            <div className="" style={{ flexBasis: 'calc(100% - 35px)' }}>
              <BasicFilterSelect name="main__dropdown__two" />
            </div>
            <div
              className="d-flex align-items-center justify-content-end cursor-pointer"
              style={{ flexBasis: '35px' }}
            >
              <img src="/analytics__images/minus__circle__red.svg" alt="" />
            </div>
          </div>
          <div className="d-inline-flex gap-2 align-items-center mt-2 cursor-pointer">
            <img src="/analytics__images/blue__add__icon.svg" alt="" />
            <span className="fs-12px color-blue-active">Filter</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
}

export default AdvanceFilter;
