import React, { useState } from 'react';
import FilterHeader from './FilterComponents/FilterHeader';
import FilterSection from './FilterComponents/FilterSection';
import EditFilter from './FilterComponents/EditFilter';
import '../../../styles/scss/pages/analytics-dashboard/filter-sidebar.scss';
import useStore from '../store';

function AnalyticsFilter({
  isFilterApplied,
  setIsFilterApplied,
  handleCloseFilter,
  handleUpdateFilter,
  handleFilterAction,
}) {
  const { setFilterUpdate } = useStore();
  const [filterStore, setfilterStore] = useState({
    dateRange: '2024-01-01,2025-01-1',
    type: 'This Month',
  });

  const handleOnCancel = () => {
    setIsFilterApplied({
      state: true,
      pageFilters: {
        isApplied: false,
      },
      reportFilters: {
        isApplied: false,
      },
      cardFilters: {
        isApplied: false,
      },
      isEditing: false,
    });
    handleCloseFilter();
  };

  return (
    <div id="analytic-filter-section" className="col-lg-4">
      <div className="ps-0 analytic__filter__outer">
        <FilterHeader
          isFilterApplied={isFilterApplied}
          handleUpdateFilter={handleUpdateFilter}
          handleCloseFilter={handleOnCancel}
        />
        <EditFilter
          show={isFilterApplied.isEditing}
          handleUpdateFilter={handleUpdateFilter}
          setfilterStore={setfilterStore}
        />
        <FilterSection isFilterApplied={isFilterApplied} handleUpdateFilter={handleUpdateFilter} />
        {isFilterApplied.isEditing && (
          <div className="d-flex align-items-center gap-3 px-4 py-4 filter__final__buttons">
            <button
              type="button"
              className="btn bg-black fw-medium fs-14px text-white px-3 py-12px"
              id="filter__submit__button"
              onClick={() => {
                setFilterUpdate(filterStore);
                handleFilterAction();
              }}
            >
              Apply
            </button>
            <button
              type="button"
              className="d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-3 py-12px filter__cancel__button"
              onClick={handleOnCancel}
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default AnalyticsFilter;
