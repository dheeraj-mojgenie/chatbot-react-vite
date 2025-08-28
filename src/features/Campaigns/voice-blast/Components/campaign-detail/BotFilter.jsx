import React, { useState, useEffect, useRef } from 'react';
import Selectbox from '../common/Selectbox';

function BotFilter({ filterStatus, setFilterStatus }) {
  const [isFilterActive, setIsFilterActive] = useState(false);
  const [localFilterStatus, setLocalFilterStatus] = useState('');
  const dropdownToggleRef = useRef(null);

  // Check if filter is active based on filterStatus
  useEffect(() => {
    const hasActiveFilter =
      filterStatus?.callStatus &&
      typeof filterStatus.callStatus === 'string' &&
      filterStatus.callStatus !== '';

    setIsFilterActive(hasActiveFilter);
    setLocalFilterStatus(hasActiveFilter ? filterStatus.callStatus : '');
  }, [filterStatus]);

  // Helper function to toggle dropdown
  const toggleDropdown = () => {
    if (dropdownToggleRef.current) {
      dropdownToggleRef.current.click();
    }
  };

  // Handle apply button click
  const handleApply = () => {
    setFilterStatus({ callStatus: localFilterStatus });
    setIsFilterActive(!!localFilterStatus);
    toggleDropdown(); // Close dropdown
  };

  // Handle clear button click within dropdown
  const handleClear = (e) => {
    e.preventDefault();
    setLocalFilterStatus('');
    setFilterStatus({ callStatus: '' });
    setIsFilterActive(false);
    toggleDropdown(); // Close dropdown
  };

  // Handle clear filter from the active filter badge
  const handleClearFilter = (e) => {
    e.preventDefault();
    // Reset filter states
    setLocalFilterStatus('');
    setFilterStatus({ callStatus: '' });
    setIsFilterActive(false);

    // Ensure dropdown opens after clearing filter
    setTimeout(() => {
      if (dropdownToggleRef.current) {
        // Get the current state of dropdown
        const isExpanded = dropdownToggleRef.current.getAttribute('aria-expanded') === 'true';

        // If it's not already open, open it
        if (!isExpanded) {
          toggleDropdown();
        }
      }
    }, 100);
  };

  const callStatusOptions = [
    { id: 1, label: 'Failed', value: 'failed' },
    { id: 2, label: 'Completed', value: 'completed' },
  ];

  return (
    <div className="bot-filter-container">
      <div
        id={isFilterActive ? 'selectedRole' : 'roleSelection'}
        className={isFilterActive ? '' : 'filter-wrap'}
      >
        <a
          href="#/"
          className={
            isFilterActive
              ? 'p-10px rounded text-blue-active border border-blue-active position-relative'
              : 'filter-btn p-10px fw-medium rounded-3 border role-selection'
          }
          data-bs-toggle="dropdown"
          aria-expanded="false"
          data-bs-auto-close="outside"
          style={{ height: '38px', display: 'inline-block' }}
          ref={dropdownToggleRef}
        >
          {isFilterActive ? (
            <>
              <span className="position-absolute top-0 start-100 translate-middle p-5px bg-blue-active border border-light rounded-circle">
                <span className="visually-hidden">Active filter</span>
              </span>
              <img
                id="clearFilter"
                className="ps-0"
                src="/assets/close-blue.svg"
                alt="Clear filter"
                onClick={handleClearFilter}
                style={{ cursor: 'pointer' }}
              />
            </>
          ) : (
            <img className="ps-0" src="/assets/black-filter.svg" alt="Filter" />
          )}
        </a>

        <ul className="dropdown-menu p-4" style={{ width: '215px' }}>
          <div className="d-flex flex-column">
            <div className="mb-3">
              <Selectbox
                label="Call Status"
                options={callStatusOptions}
                onSelect={(item) => setLocalFilterStatus(item?.value || '')}
                selectedValue={localFilterStatus}
              />
            </div>
          </div>
          <div className="d-flex flex-column">
            <div className="d-flex align-items-end mt-2 mb-1">
              <button
                id="applyBtn"
                type="button"
                className="btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px"
                onClick={handleApply}
                disabled={!localFilterStatus}
              >
                Apply
              </button>
              <a
                href="#/"
                type="button"
                id="roleCancel"
                className="d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px ms-3"
                onClick={handleClear}
              >
                Clear
              </a>
            </div>
          </div>
        </ul>
      </div>
    </div>
  );
}

export default BotFilter;
