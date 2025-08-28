/* eslint-disable max-len */
import React from 'react';
import BasicFilterSelect from '../BasicFilterSelect';
import RangeFilter from '../RangeFilter';

function FilterSection({ isFilterApplied, handleUpdateFilter, updateDateRange }) {
  return (
    <ul className={`custom__accordian ${isFilterApplied.isEditing ? 'd-none' : ''}`}>
      <li className="custom__accordian__item w-100 page__filter__accodian">
        <div
          className="custom__accodian__header px-4 py-3 d-flex align-items-center justify-content-between cursor-pointer w-100"
          onClick={() => {
            handleUpdateFilter('page-filters');
          }}
        >
          <div className="d-flex align-items-center gap-2 pe-none">
            <span className="fs-13px fw-500">Page Filters</span>
            <img className="green__tick" src="/analytics__images/green-tick.svg" alt="" />
          </div>
          <div className="pe-none">
            <img
              className={isFilterApplied.pageFilters.isApplied ? 'd-none' : ''}
              src="/analytics__images/plus__icon.svg"
              alt=""
            />
            <img
              className={isFilterApplied.pageFilters.isApplied ? '' : 'd-none'}
              src="/analytics__images/accordian__minus.svg"
              alt=""
            />
          </div>
        </div>
        <div
          className={`custom__accodian__content px-4 py-3 pt-0 ${
            isFilterApplied.pageFilters.isApplied ? '' : 'd-none'
          }`}
        >
          <div className="d-flex align-items-center justify-content-between basic__advanced__dropdown_wrap d-none">
            <div>
              <div className="dropdown basic__advanced__dropdown mb-1">
                <div
                  className="basic__advanced__dropdown__trigger py-1 px-2 ps-0 d-inline-flex align-items-center gap-2 text-primary cursor-pointer"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <span className="fs-13px">Basic filter</span>
                  <img src="/analytics__images/arrow__down.svg" alt="" />
                </div>
                <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                  <li>
                    <span className="dropdown-item cursor-pointer">Basic filter</span>
                  </li>
                  <li>
                    <span className="dropdown-item cursor-pointer">Advanced filter</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="d-flex align-items-center gap-2 edit-group-advanced-filter d-none">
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
                <span>filter groups</span>
              </div>
            </div>
          </div>
          <div className="basic__filter__wrap">
            <div className="non__edit_filter d-flex">
              <div className="pe-none" style={{ flexBasis: 'calc(100% - 15px)' }}>
                <BasicFilterSelect />
              </div>
            </div>
            <div className="edit_filter d-flex d-none">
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
          </div>
          <div className="advanced__filter__wrap d-none">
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
          <div className="date__range__wrap d-none">
            <p className="fs-13px mt-3 mb-2">Date range</p>
            <div className="d-inline-flex gap-2 align-items-center mt-2 cursor-pointer date__range__button">
              <img src="/analytics__images/blue__add__icon.svg" alt="" />
              <span className="fs-12px color-blue-active">Date range</span>
            </div>
            <div className="date__range__filter d-flex d-none">
              <div className="" style={{ flexBasis: 'calc(100% - 35px)' }}>
                <RangeFilter updateDateRange={updateDateRange} />
              </div>
              <div
                className="d-flex align-items-center justify-content-end cursor-pointer"
                style={{ flexBasis: '35px' }}
              >
                <img src="/analytics__images/minus__circle__red.svg" alt="" />
              </div>
            </div>
          </div>
        </div>
      </li>
      <li className="custom__accordian__item report__filter__accodian">
        <div
          className="custom__accodian__header px-4 py-3 d-flex align-items-center justify-content-between cursor-pointer"
          onClick={() => {
            handleUpdateFilter('report-filters');
          }}
        >
          <div className="d-flex align-items-center gap-2 pe-none">
            <span className="fs-13px fw-500">Report Filters</span>
            <img className="green__tick" src="/analytics__images/green-tick.svg" alt="" />
          </div>
          <div className="pe-none">
            <img
              className={isFilterApplied.reportFilters.isApplied ? 'd-none' : ''}
              src="/analytics__images/plus__icon.svg"
              alt=""
            />
            <img
              className={isFilterApplied.reportFilters.isApplied ? '' : 'd-none'}
              src="/analytics__images/accordian__minus.svg"
              alt=""
            />
          </div>
        </div>
        <div
          className={`custom__accodian__content px-4 py-3 pt-0 ${
            isFilterApplied.reportFilters.isApplied ? '' : 'd-none'
          }`}
        >
          <div className="d-flex">
            <div className="pe-none" style={{ flexBasis: 'calc(100% - 15px)' }}>
              <BasicFilterSelect name="main__dropdown__two" />
            </div>
          </div>
        </div>
      </li>
      <li className="custom__accordian__item card__filter__accodian">
        <div
          className="custom__accodian__header px-4 py-3 d-flex align-items-center justify-content-between cursor-pointer"
          onClick={() => {
            handleUpdateFilter('card-filters');
          }}
        >
          <div className="d-flex align-items-center gap-2 pe-none">
            <span className="fs-13px fw-500">Card Filters</span>
            <img className="green__tick" src="/analytics__images/green-tick.svg" alt="" />
          </div>
          <img
            className={isFilterApplied.cardFilters.isApplied ? 'd-none' : ''}
            src="/analytics__images/plus__icon.svg"
            alt=""
          />
          <img
            className={isFilterApplied.cardFilters.isApplied ? '' : 'd-none'}
            src="/analytics__images/accordian__minus.svg"
            alt=""
          />
        </div>
        <div
          className={`custom__accodian__content px-4 py-3 pt-0 ${
            isFilterApplied.cardFilters.isApplied ? '' : 'd-none'
          }`}
        >
          <div className="d-flex">
            <div className="pe-none" style={{ flexBasis: 'calc(100% - 35px)' }}>
              <BasicFilterSelect className="main__dropdown__two" />
            </div>
          </div>
        </div>
      </li>
    </ul>
  );
}

export default FilterSection;
