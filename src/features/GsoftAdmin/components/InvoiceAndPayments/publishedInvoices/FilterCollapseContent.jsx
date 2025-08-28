import React, { useState } from 'react';
import Selectbox from '../../Common/Selectbox';
import '../../../../../styles/scss/pages/gsoft-admin-invoice-and-payment/filter-collapse-content.scss';

const INVOICE_TYPE = [
  { id: 0, label: 'All Types', value: '' },
  { id: 1, label: 'Invoice', value: 'invoice' },
  { id: 2, label: 'Payment', value: 'payment' },
  { id: 3, label: 'Credit Note', value: 'credit-note' },
];

const INVOICE_MODE = [
  { id: 0, label: 'All Modes', value: '' },
  { id: 1, label: 'Online', value: 'online' },
  { id: 2, label: 'Offline', value: 'offline' },
  { id: 3, label: 'Cash', value: 'cash' },
  { id: 4, label: 'Bank Transfer', value: 'bank-transfer' },
];

const INVOICE_CUSTOMER = [
  { id: 0, label: 'All Customer', value: '' },
  { id: 1, label: 'Premium', value: 'premium' },
  { id: 2, label: 'Regular', value: 'regular' },
  { id: 3, label: 'New', value: 'new' },
];

function FilterCollapseContent({ type, show, onClose, setFilterUpdates }) {
  const DEFAULT_FILTERS = {
    startDate: '',
    endDate: '',
    type: INVOICE_TYPE[0],
    ...(type === 'published-invoice' ? { mode: INVOICE_MODE[0] } : {}),
    customer: INVOICE_CUSTOMER[0],
  };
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

  const handleModeChange = (item) => {
    setFilters((prev) => ({ ...prev, mode: item }));
  };

  const handleCustomerChange = (item) => {
    setFilters((prev) => ({ ...prev, customer: item }));
  };

  const applyFilters = () => {
    setFilterUpdates({
      startDate: filters.startDate,
      endDate: filters.endDate,
      type: filters.type?.value,
      customer: filters.customer?.value,
      ...(type === 'published-invoice' ? { mode: filters.mode?.value } : {}),
    });
    onClose();
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setFilterUpdates({
      ...DEFAULT_FILTERS,
      type: INVOICE_TYPE[0]?.value,
      customer: INVOICE_CUSTOMER[0]?.value,
      ...(type === 'published-invoice' ? { mode: INVOICE_MODE[0]?.value } : {}),
    });
  };

  return (
    <div className={`collapse mb-3 shadow-1 border rounded-2 p-2 ps-3 ${show ? 'show' : ''}`}>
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
                />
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
                />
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
            {type === 'published-invoice' && (
              <div>
                <Selectbox
                  options={INVOICE_MODE}
                  selected={filters?.mode}
                  onSelect={handleModeChange}
                />
              </div>
            )}
            <div>
              <Selectbox
                options={INVOICE_CUSTOMER}
                selected={filters?.customer}
                onSelect={handleCustomerChange}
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

export default FilterCollapseContent;
