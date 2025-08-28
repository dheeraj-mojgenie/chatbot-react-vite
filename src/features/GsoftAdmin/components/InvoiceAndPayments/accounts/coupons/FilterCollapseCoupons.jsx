import React, { useState, useCallback, useMemo } from 'react';
import '../../../../../../styles/scss/pages/gsoft-admin-invoice-and-payment/filter-collapse-content.scss';
import Selectbox from '../../../Common/Selectbox';

function FilterCollapseCoupons({ id, setActiveFilter }) {
  const [selectedFilter, setSelectedFilter] = useState({
    startDate: '',
    endDate: '',
    status: '',
  });
  const statusOptions = useMemo(
    () => [
      { id: 0, label: 'All Status', value: '' },
      { id: 1, label: 'Enabled', value: 1 },
      { id: 2, label: 'Disabled', value: 0 },
    ],
    []
  );
  const handleFilterChange = useCallback((field, value) => {
    setSelectedFilter((prev) => ({
      ...prev,
      [field]: value,
    }));
  }, []);

  const handleStatusChange = useCallback(
    (item) => {
      handleFilterChange('status', item);
    },
    [handleFilterChange]
  );

  const handleApplyFilter = useCallback(() => {
    if (selectedFilter.startDate && selectedFilter.endDate) {
      if (new Date(selectedFilter.startDate) > new Date(selectedFilter.endDate)) {
        alert('Start date cannot be later than end date');
        return;
      }
    }
    setActiveFilter(selectedFilter);
  }, [selectedFilter, setActiveFilter]);

  const handleClearFilter = useCallback(() => {
    const clearedFilter = {
      startDate: '',
      endDate: '',
      status: '',
    };
    setSelectedFilter(clearedFilter);
    setActiveFilter(clearedFilter);
  }, [setActiveFilter]);

  return (
    <div className="collapse mb-3 shadow-1 border rounded-2 p-2 px-3" id={id}>
      <div className="d-flex align-items-lg-center gap-3 justify-content-between flex-lg-row flex-column">
        <div className="d-flex align-items-lg-center gap-lg-5 gap-3 flex-lg-row flex-column flex-wrap">
          <div className="d-flex align-items-lg-center gap-3 fs-13px flex-lg-row flex-column filter-date position-relative">
            <div className="d-flex align-items-lg-center gap-3 flex-lg-row flex-column">
              <div>Start Date:</div>
              <div>
                <input
                  type="date"
                  className="form-control bg-white"
                  placeholder="10/10/2024"
                  value={selectedFilter.startDate}
                  onChange={(e) => handleFilterChange('startDate', e.target.value)}
                />
              </div>
            </div>
            <div className="d-flex align-items-lg-center gap-3 flex-lg-row flex-column">
              <div>End Date:</div>
              <div>
                <input
                  type="date"
                  className="form-control bg-white"
                  placeholder="10/10/2024"
                  value={selectedFilter.endDate}
                  onChange={(e) => handleFilterChange('endDate', e.target.value)}
                  min={selectedFilter.startDate || undefined}
                />
              </div>
            </div>
          </div>
          <div className="d-flex flex-lg-row flex-column align-items-lg-center gap-3">
            <div>
              <Selectbox
                options={statusOptions}
                selected={selectedFilter.status}
                onSelect={handleStatusChange}
              />
            </div>
          </div>
        </div>
        <div className="d-flex align-items-center gap-3">
          <button
            type="button"
            className="button__black"
            onClick={handleApplyFilter}
            data-bs-toggle="collapse"
            data-bs-target={`#${id}`}
          >
            Apply
          </button>
          <button
            type="button"
            className="button__white"
            onClick={handleClearFilter}
            data-bs-toggle="collapse"
            data-bs-target={`#${id}`}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default FilterCollapseCoupons;
