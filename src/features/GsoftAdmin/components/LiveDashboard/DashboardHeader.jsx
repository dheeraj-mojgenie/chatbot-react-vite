/* eslint-disable implicit-arrow-linebreak */
import React, { useState, useEffect } from 'react';
import Selectbox from '../Common/Selectbox';

const DATE_RANGE_OPTIONS = [
  { id: 1, label: 'Today' },
  { id: 2, label: 'Yesterday' },
  { id: 3, label: 'This Week' },
  { id: 4, label: 'Last Week' },
  { id: 5, label: 'This Month' },
  { id: 6, label: 'Last Month' },
  { id: 7, label: 'Custom' },
];

function DashboardHeader({ dashboardFilter, onDashboardFilterChange, onDashboardRefresh }) {
  const getTodayDate = () => new Date().toISOString().split('T')[0];
  const [dateRange, setDateRange] = useState({
    from: getTodayDate(),
    to: getTodayDate(),
  });

  const getDefaultOption = () =>
    DATE_RANGE_OPTIONS?.find((option) => option.label === 'Today') || DATE_RANGE_OPTIONS[0];

  const [selectedOption, setSelectedOption] = useState(
    DATE_RANGE_OPTIONS?.find((option) => option.label === (dashboardFilter?.label || 'Today')) ||
      getDefaultOption()
  );

  const calculateDateRange = (value) => {
    const today = new Date();
    let fromDate = new Date();
    let toDate = new Date();
    switch (value) {
      case 'Today':
        break;
      case 'Yesterday':
        fromDate.setDate(today.getDate() - 1);
        toDate.setDate(today.getDate() - 1);
        break;
      case 'This Week':
        fromDate.setDate(today.getDate() - today.getDay());
        break;
      case 'Last Week':
        fromDate.setDate(today.getDate() - today.getDay() - 7);
        toDate.setDate(today.getDate() - today.getDay() - 1);
        break;
      case 'This Month':
        fromDate.setDate(1);
        break;
      case 'Last Month':
        fromDate = new Date(today.getFullYear(), today.getMonth() - 1, 1);
        toDate = new Date(today.getFullYear(), today.getMonth(), 0);
        break;
      case 'Custom':
        return null;
      default:
        break;
    }
    return {
      from: fromDate.toISOString().split('T')[0],
      to: toDate.toISOString().split('T')[0],
    };
  };

  const handleSelectChange = (selectedOpt) => {
    setSelectedOption(selectedOpt);
    if (selectedOpt.label === 'Custom') {
      if (onDashboardFilterChange) {
        const customFilterOption = {
          ...selectedOpt,
          fromDate: dateRange.from,
          toDate: dateRange.to,
        };
        onDashboardFilterChange(customFilterOption);
      }
      return;
    }

    const newDateRange = calculateDateRange(selectedOpt.label);
    if (newDateRange) {
      setDateRange(newDateRange);

      if (onDashboardFilterChange) {
        onDashboardFilterChange({
          ...selectedOpt,
          fromDate: newDateRange.from,
          toDate: newDateRange.to,
        });
      }
    }
  };

  const handleDateChange = (type, event) => {
    const newDateRange = {
      ...dateRange,
      [type]: event.target.value,
    };

    setDateRange(newDateRange);
    const customOption = DATE_RANGE_OPTIONS?.find((option) => option.label === 'Custom');
    if (selectedOption.label !== 'Custom' && customOption) {
      setSelectedOption(customOption);
    }

    if (newDateRange.from && newDateRange.to) {
      if (onDashboardFilterChange && customOption) {
        onDashboardFilterChange({
          ...customOption,
          fromDate: newDateRange.from,
          toDate: newDateRange.to,
        });
      }
    }
  };

  const handleRefresh = () => {
    const todayDate = getTodayDate();
    const defaultDateRange = {
      from: todayDate,
      to: todayDate,
    };
    const defaultOption = getDefaultOption();
    setDateRange(defaultDateRange);
    setSelectedOption(defaultOption);

    if (onDashboardFilterChange) {
      onDashboardFilterChange({
        ...defaultOption,
        fromDate: defaultDateRange.from,
        toDate: defaultDateRange.to,
      });
    }

    if (onDashboardRefresh) {
      onDashboardRefresh();
    }
  };

  useEffect(() => {
    if (dashboardFilter) {
      if (
        dashboardFilter.label === 'Custom' &&
        dashboardFilter.fromDate &&
        dashboardFilter.toDate
      ) {
        setDateRange({
          from: dashboardFilter.fromDate,
          to: dashboardFilter.toDate,
        });
        const customOption = DATE_RANGE_OPTIONS?.find((option) => option.label === 'Custom');
        if (customOption) {
          setSelectedOption(customOption);
        }
      } else if (dashboardFilter.label?.startsWith('Custom (')) {
        const dateMatch = dashboardFilter.label.match(/Custom \((.+) to (.+)\)/);
        if (dateMatch && dateMatch.length === 3) {
          setDateRange({
            from: dateMatch[1],
            to: dateMatch[2],
          });
          const customOption = DATE_RANGE_OPTIONS?.find((option) => option.label === 'Custom');
          if (customOption) {
            setSelectedOption(customOption);
          }
        }
      } else {
        const matchingOption = DATE_RANGE_OPTIONS?.find(
          (option) => option.label === dashboardFilter.label
        );
        if (matchingOption && matchingOption.label !== selectedOption.label) {
          setSelectedOption(matchingOption);
          const newDateRange = calculateDateRange(matchingOption.label);
          if (newDateRange) {
            setDateRange(newDateRange);
          }
        }
      }
    }
  }, [dashboardFilter, DATE_RANGE_OPTIONS]);

  return (
    <div className="col-lg-12">
      <div className="d-flex flex-column flex-lg-row mb-3 justify-content-between flex-wrap">
        <div className="d-flex align-items-center gap-1">
          <h4 className="m-0 fw-500 fs-14px text-primary">Live Dashboard</h4>
        </div>

        <div className="d-flex flex-column flex-md-row gap-3 mt-3 mt-lg-0">
          <div className="d-flex gap-2 custom-mob">
            <div>
              <button
                type="button"
                className="filter__collapse__button"
                data-bs-toggle="tooltip"
                data-bs-title="Refresh"
                onClick={handleRefresh}
              >
                <img src="/gsoft-admin-invoice-and-payment/refresh.svg" alt="Refresh" />
              </button>
            </div>

            <div className="custom-mob">
              <Selectbox
                options={DATE_RANGE_OPTIONS}
                selected={selectedOption}
                onSelect={handleSelectChange}
              />
            </div>
          </div>

          <div className="d-flex flex-column flex-md-row gap-2 align-items-md-center">
            <div>Date From</div>
            <div>
              <input
                type="date"
                className="form-control bg-white"
                value={dateRange.from}
                onChange={(e) => handleDateChange('from', e)}
              />
            </div>
          </div>

          <div className="d-flex flex-column flex-md-row gap-2 align-items-md-center">
            <div>To</div>
            <div>
              <input
                type="date"
                className="form-control bg-white"
                value={dateRange.to}
                onChange={(e) => handleDateChange('to', e)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardHeader;
