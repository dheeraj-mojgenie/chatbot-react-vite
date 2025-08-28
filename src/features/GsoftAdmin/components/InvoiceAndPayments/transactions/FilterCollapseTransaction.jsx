import React, { useState, useEffect } from 'react';
import Selectbox from '../../Common/Selectbox';
import '../../../../../styles/scss/pages/gsoft-admin-invoice-and-payment/filter-collapse-content.scss';

// Helper function to get current month date range
const getCurrentMonthDateRange = () => {
  const now = new Date();
  const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const lastDayOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  // Format dates as YYYY-MM-DD
  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  return {
    startDate: formatDate(firstDayOfMonth),
    endDate: formatDate(lastDayOfMonth),
  };
};

const INVOICE_TYPE = [
  { id: 0, label: 'All Types', value: '' },
  { id: 1, label: 'Invoice', value: 'invoice' },
  { id: 2, label: 'Payment', value: 'payment' },
  { id: 3, label: 'Credit Note', value: 'credit-note' },
];

const INVOICE_STATUS = [
  { id: 0, label: 'All Status', value: '' },
  { id: 1, label: 'Status1', value: 'status1' },
  { id: 2, label: 'Status2', value: 'status2' },
];

const INVOICE_AUTO = [
  { id: 0, label: 'Both', value: '' },
  { id: 1, label: 'Yes', value: 'yes' },
  { id: 2, label: 'No', value: 'no' },
];

const INVOICE_CUSTOMER = [
  { id: 0, label: 'All Customer', value: '' },
  { id: 1, label: 'Premium', value: 'premium' },
  { id: 2, label: 'Regular', value: 'regular' },
  { id: 3, label: 'New', value: 'new' },
];

function FilterCollapseTransaction({
  type,
  show,
  onClose,
  setFilterUpdates,
  resetFilterToCurrentMonth,
}) {
  const currentMonthRange = getCurrentMonthDateRange();

  const DEFAULT_FILTERS = {
    startDate: currentMonthRange.startDate,
    endDate: currentMonthRange.endDate,
    ...(type === 'transactions' ? { type: INVOICE_TYPE[0] } : {}),
    ...(type === 'transactions' ? { status: INVOICE_STATUS[0] } : {}),
    ...(type === 'advanced-ledger' ? { auto: INVOICE_AUTO[0] } : {}),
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

  const handleStatusChange = (item) => {
    setFilters((prev) => ({ ...prev, status: item }));
  };
  // const handleAutoChange = (item) => {
  //   setFilters((prev) => ({ ...prev, auto: item }));
  // };

  const handleCustomerChange = (item) => {
    setFilters((prev) => ({ ...prev, customer: item }));
  };

  const applyFilters = () => {
    setFilterUpdates({
      startDate: filters.startDate,
      endDate: filters.endDate,
      ...(type === 'transactions' ? { type: filters.type?.value } : {}),
      ...(type === 'transactions' ? { status: filters.status?.value } : {}),
      ...(type === 'advanced-ledger' ? { auto: filters.auto?.value } : {}),
      customer: filters.customer?.value,
    });
    onClose();
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setFilterUpdates({
      ...DEFAULT_FILTERS,
      ...(type === 'transactions' ? { type: INVOICE_TYPE[0]?.value } : {}),
      ...(type === 'transactions' ? { status: INVOICE_STATUS[0]?.value } : {}),
      ...(type === 'advanced-ledger' ? { auto: INVOICE_AUTO[0]?.value } : {}),
      customer: INVOICE_CUSTOMER[0]?.value,
    });
  };

  const resetToCurrentMonth = () => {
    const monthRange = getCurrentMonthDateRange();
    const updatedFilters = {
      ...filters,
      startDate: monthRange.startDate,
      endDate: monthRange.endDate,
    };
    setFilters(updatedFilters);
    setFilterUpdates({
      ...updatedFilters,
      ...(type === 'transactions' ? { type: updatedFilters.type?.value } : {}),
      ...(type === 'transactions' ? { status: updatedFilters.status?.value } : {}),
      ...(type === 'advanced-ledger' ? { auto: updatedFilters.auto?.value } : {}),
      customer: updatedFilters.customer?.value,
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
          <div
            className={`d-flex flex-lg-row flex-column align-items-lg-center gap-3 ${
              type === 'advanced-ledger' ? 'gap-lg-5' : ''
            }`}
          >
            {type === 'transactions' && (
              <>
                <div>
                  <Selectbox
                    options={INVOICE_TYPE}
                    selected={filters?.type}
                    onSelect={handleTypeChange}
                  />
                </div>
                <div>
                  <Selectbox
                    options={INVOICE_STATUS}
                    selected={filters?.status}
                    onSelect={handleStatusChange}
                  />
                </div>
              </>
            )}

            {/* {type === 'advanced-ledger' && (
              <div className="d-flex align-items-center gap-3 filter-date position-relative">
                <div>Auto Generate:</div>
                <div>
                  <Selectbox
                    options={INVOICE_AUTO}
                    selected={filters?.auto}
                    onSelect={handleAutoChange}
                  />
                </div>
              </div>
            )} */}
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
          <button
            type="button"
            className="button__black"
            // data-bs-toggle="collapse"
            // data-bs-target={`#${id}`}
            onClick={applyFilters}
          >
            Apply
          </button>
          <button type="button" className="button__white" onClick={resetToCurrentMonth}>
            Current Month
          </button>
          <button type="button" className="button__white" onClick={resetFilters}>
            Reset
          </button>
          <button
            type="button"
            className="button__white"
            // data-bs-toggle="collapse"
            // data-bs-target={`#${id}`}
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default FilterCollapseTransaction;
