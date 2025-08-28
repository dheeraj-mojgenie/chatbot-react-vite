import React, { useState } from 'react';
import '../../../../../styles/scss/pages/gsoft-admin-invoice-and-payment/filter-collapse-content.scss';
import Selectbox from '../../Common/Selectbox';

const INVOICE_TYPE = [
  { id: 0, label: 'All Admins', value: '' },
  { id: 1, label: 'All Admins2', value: 'all-admins2' },
  { id: 2, label: 'All Admins3', value: 'all-admins3' },
];

const DEFAULT_FILTERS = {
  startDate: '',
  endDate: '',
  type: INVOICE_TYPE[0],
};

function FilterCollapseContentAudit({ show, onClose, setFilterUpdates }) {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const handleStartDateChange = (e) => {
    setFilters((prev) => ({ ...prev, startDate: e.target.value }));
  };

  const handleEndDateChange = (e) => {
    setFilters((prev) => ({ ...prev, endDate: e.target.value }));
  };

  const handleTypeChange = (item) => {
    setFilters((prev) => ({ ...prev, type: item }));
  };

  const applyFilters = () => {
    setFilterUpdates({
      startDate: filters.startDate,
      endDate: filters.endDate,
      type: filters.type?.value,
    });
    onClose();
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setFilterUpdates({
      ...DEFAULT_FILTERS,
      type: INVOICE_TYPE[0]?.value,
    });
  };

  return (
    <div className={`collapse mb-3 shadow-1 border rounded-2 px-3 py-2 ${show ? 'show' : ''}`}>
      <div className="d-flex align-items-lg-center gap-3 justify-content-between flex-lg-row flex-column">
        <div className="d-flex align-items-lg-center gap-lg-5 gap-3 flex-lg-row flex-column flex-wrap">
          <div className="d-flex align-items-lg-center gap-3 fs-13px flex-lg-row flex-column filter-date position-relative">
            <div className="d-flex align-items-lg-center gap-3 flex-lg-row flex-column">
              <div>Date Range:</div>
              <div>
                <input
                  type="date"
                  className="form-control bg-white"
                  value={filters?.startDate}
                  onChange={handleStartDateChange}
                />{' '}
              </div>
            </div>
            <div className="d-flex align-items-lg-center gap-3 flex-lg-row flex-column">
              <div>To</div>
              <div>
                <input
                  type="date"
                  className="form-control bg-white"
                  value={filters?.endDate}
                  onChange={handleEndDateChange}
                />{' '}
              </div>
            </div>
          </div>
          <div className="d-flex flex-lg-row flex-column align-items-lg-center gap-3">
            <div>
              <Selectbox
                options={INVOICE_TYPE}
                selected={filters?.type}
                onSelect={handleTypeChange}
              />
            </div>
          </div>
        </div>
        <div className="d-flex align-items-center gap-3">
          <button type="button" className="button__black" onClick={applyFilters}>
            Apply
          </button>
          <button type="button" className="button__white" onClick={resetFilters}>
            Reset
          </button>
          <button type="button" className="button__white" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default FilterCollapseContentAudit;
