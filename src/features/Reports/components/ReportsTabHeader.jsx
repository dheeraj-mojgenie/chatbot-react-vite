/* eslint-disable no-nested-ternary */
/* eslint-disable indent */
import React from 'react';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';

function ReportsTabHeader({
  label = '',
  searchTerm = '',
  handleSearch,
  pageType,
  activeTab,
  setActiveTab,
}) {
  return (
    <div className="analytics__main__header__wrap d-flex align-items-center justify-content-between mb-3">
      <div
        onClick={() => {
          setActiveTab({ ...activeTab, active: false });
        }}
      >
        <h4 className="fs-14px fw-500 m-0">
          <img
            className="analytics__content__back__arrow me-3 d-lg-none cursor-pointer"
            src="/analytics__images/back__arrow.svg"
            alt=""
          />
          {pageType === '#sms-reports'
            ? 'SMS Reports'
            : pageType === '#favourite-reports'
            ? 'Favorite Reports'
            : pageType === '#documentation'
            ? 'Documentation'
            : 'Call Reports'}
          {label ? '-' : ''}
          <span className="text-secondary fw-normal">{label}</span>
        </h4>
      </div>
      <div className="analytics__main__header__input__wrap" style={{ marginTop: '1rem' }}>
        <div className="analytics__main__header__search__input" style={{ marginTop: 0 }}>
          <SearchWithBorder
            placeholderText="Search"
            onChange={(e) => {
              handleSearch(e.target.value);
            }}
            searchTerm={searchTerm}
            clearBtn={() => {
              handleSearch('');
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default ReportsTabHeader;
