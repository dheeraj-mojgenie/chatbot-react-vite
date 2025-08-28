/* eslint-disable func-names */
/* eslint-disable react/no-this-in-sfc */
import React, { useEffect } from 'react';
import { BasicFilterSelect } from './PageFilter';
import { RangeFilter } from './RangeFilter';
import '../../../../../styles/scss/pages/analytics-dashboard/filter-sidebar.scss';
import Selectbox from '../../Common/Selectbox';

function AnalyticsFilter({ updateDateRange }) {
  useEffect(() => {
    const editButton = document.querySelector('.filter__edit_button');
    const greenTick = document.querySelector('.green__tick');
    const analyticsDropdown = document.querySelector('.analytics__filter__dropdown');
    const filterCancelButton = document.querySelector('.filter__cancel__button');
    const nonEditFilter = document.querySelectorAll('.non__edit_filter');
    const editFilter = document.querySelectorAll('.edit_filter');
    const dateRange = document.querySelector('.date__range__wrap');
    const filterFinalButtons = document.querySelector('.filter__final__buttons');
    const basicAdvancedFilterWrap = document.querySelector('.basic__advanced__dropdown_wrap');
    const dateRangeButton = document.querySelector('.date__range__button');
    const dateRangeFilter = document.querySelector('.date__range__filter');

    editButton.addEventListener('click', function () {
      this.classList.add('d-none');
      greenTick.classList.add('d-none');
      nonEditFilter.forEach((item) => {
        item.classList.add('d-none');
      });
      editFilter.forEach((item) => {
        item.classList.remove('d-none');
      });
      filterFinalButtons.classList.remove('d-none');
      basicAdvancedFilterWrap.classList.remove('d-none');
      dateRange.classList.remove('d-none');
      analyticsDropdown.classList.remove('d-none');
    });

    filterCancelButton.addEventListener('click', function () {
      this.classList.remove('d-none');
      greenTick.classList.remove('d-none');
      nonEditFilter.forEach((item) => {
        item.classList.remove('d-none');
      });
      editFilter.forEach((item) => {
        item.classList.add('d-none');
      });
      filterFinalButtons.classList.add('d-none');
      basicAdvancedFilterWrap.classList.add('d-none');
      dateRange.classList.add('d-none');
      analyticsDropdown.classList.add('d-none');
      editButton.classList.remove('d-none');
    });

    dateRangeButton.addEventListener('click', function () {
      this.classList.add('d-none');
      dateRangeFilter.classList.remove('d-none');
    });
  });
  return (
    <div id="analytic-filter-section" className="col-lg-4 d-none">
      <div className="ps-0 analytic__filter__outer">
        <div className="d-flex align-items-center justify-content-between px-3 py-3 filter__edit__header">
          <div className="d-flex align-items-center gap-3">
            <h4 className="fs-14px fw-500 m-0 filter__name__change d-flex align-items-center gap-2">
              <span>Report Filters</span>
              <img
                className="green__tick"
                style={{ width: '16px' }}
                src="/analytics__images/green__tick.svg"
                alt=""
              />
            </h4>
          </div>
          <div className="d-flex gap-4 align-items-center">
            <span className="btn filter__edit_button fs-13px">Edit</span>
            <div className="analytics__filter__dropdown d-none">
              <Selectbox options={['All Pages', 'Page 1', 'Page 2', 'Page 3']} />
            </div>
            <img
              className="cursor-pointer analytic__close"
              id="closeFilter"
              src="/analytics__images/close__icon.svg"
              alt=""
            />
          </div>
        </div>
        <ul className="custom__accordian">
          <li className="custom__accordian__item w-100 page__filter__accodian pt-3">
            <div className="custom__accodian__content px-3 py-3 pt-0">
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
                  {/* <div style={{flexBasis:'50px'}}></div> */}
                </div>
                <div className="edit_filter d-flex d-none">
                  <div className="" style={{ flexBasis: 'calc(100% - 35px)' }}>
                    <BasicFilterSelect name="main__dropdown__two" />
                  </div>
                  <div
                    className="d-flex align-items-center justify-content-end cursor-pointer"
                    style={{ flexBasis: '35px' }}
                  >
                    <img
                      src="/analytics__images/minus__circle__red.svg"
                      className="remove__btn"
                      alt=""
                    />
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
                      <img
                        src="/analytics__images/minus__circle__red.svg"
                        className="remove__btn"
                        alt=""
                      />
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
                      <img
                        src="/analytics__images/minus__circle__red.svg"
                        className="remove__btn"
                        alt=""
                      />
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
                      <img
                        src="/analytics__images/minus__circle__red.svg"
                        className="remove__btn"
                        alt=""
                      />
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
                      <img
                        src="/analytics__images/minus__circle__red.svg"
                        className="remove__btn"
                        alt=""
                      />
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
                    <img
                      src="/analytics__images/minus__circle__red.svg"
                      className="remove__btn"
                      alt=""
                    />
                  </div>
                </div>
              </div>
            </div>
          </li>
        </ul>
        <div className="d-flex align-items-center gap-3 px-3 py-3 filter__final__buttons d-none">
          <button
            type="button"
            className="btn bg-black fw-normal fs-13px text-white px-3"
            id="filter__submit__button"
          >
            Save
          </button>
          <button
            type="button"
            className="d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-normal border-gray-blue px-3 filter__cancel__button fs-13px"
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsFilter;
