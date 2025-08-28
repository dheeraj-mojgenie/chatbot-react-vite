import React, { useEffect, useState } from 'react';
import Selectbox from '../../Common/Selectbox';
import ReportFilterDropdown from '../components/ReportFilterDropdown';

function ChartFilterCanvas({ show, onClose, onSubmit, isLoading }) {
  const [filtersBy, setFiltersBy] = useState([{ id: 1, type: null, operator: null, value: '' }]);
  const [period, setPeriod] = useState({
    id: 3,
    label: 'This Week',

    value: 'this week',
  });
  const [startDate, setStartDate] = useState('2024-5-29');
  const [endDate, setEndDate] = useState('2024-5-29');
  const [timezone, setTimezone] = useState({
    id: 1,
    label: 'UTC+05:30 - Indian Standard Time',
    value: 'UTC+05:30',
  });
  const [orderBy, setOrderBy] = useState({
    id: 1,
    label: 'Days',
    value: 'days',
  });
  const [datesDisabled, setDatesDisabled] = useState(true);

  const getOperatorOptions = (type) => {
    const standardOperators = [
      { id: 1, label: 'equals', value: 'equals' },
      { id: 2, label: 'not equal', value: 'not equal' },
      { id: 3, label: 'greater than', value: 'greater than' },
      { id: 4, label: 'greater than or equal', value: 'greater than or equal' },
      { id: 5, label: 'less than', value: 'less than' },
      { id: 6, label: 'less than or equal', value: 'less than or equal' },
    ];

    const asrOperators = [
      { id: 1, label: 'ASR', value: 'ASR' },
      { id: 2, label: 'not ASR', value: 'not ASR' },
    ];

    const acdOperators = [
      { id: 1, label: 'ACD', value: 'ACD' },
      { id: 2, label: 'not ACD', value: 'not ACD' },
    ];

    if (!type) return [];
    switch (type) {
      case 'ASR':
        return asrOperators;
      case 'ACD':
        return acdOperators;
      default:
        return standardOperators;
    }
  };

  const getValuePlaceholder = (type) => {
    if (!type) return '00';
    switch (type) {
      case 'ASR':
        return '%';
      case 'ACD':
      case 'Avg.Response':
        return 'sec';
      default:
        return '00';
    }
  };

  useEffect(() => {
    const today = new Date();
    const formatDate = (date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    };

    const firstDayOfWeek = new Date(today);
    firstDayOfWeek.setDate(today.getDate() - today.getDay());

    const initialStartDate = formatDate(firstDayOfWeek);
    const initialEndDate = formatDate(today);

    setStartDate(initialStartDate);
    setEndDate(initialEndDate);

    // Only submit initial filter data once all state is updated
    const initialFilterData = {
      period,
      startDate: initialStartDate,
      endDate: initialEndDate,
      timezone,
      orderBy,
      filtersBy,
    };

    // Use setTimeout to ensure all state is updated before submitting
    setTimeout(() => onSubmit(initialFilterData), 0);
  }, []);

  // Create a new filter with a unique ID to avoid conflicts
  const addFilterby = () => {
    const newId = Math.max(...filtersBy.map((filter) => filter.id), 0) + 1;
    setFiltersBy([...filtersBy, { id: newId, type: null, operator: null, value: '' }]);
  };

  // Fixed the removeFilterby function to ensure proper filter removal
  const removeFilterby = (id) => {
    if (filtersBy.length > 1) {
      const updatedFilters = filtersBy.filter((filter) => filter.id !== id);
      setFiltersBy(updatedFilters);
    }
  };

  const updateFilterby = (index, field, value) => {
    // Create a deep copy of the filters array to avoid state mutation issues
    const updatedFilters = JSON.parse(JSON.stringify(filtersBy));

    if (index >= 0 && index < updatedFilters.length) {
      if (field === 'type') {
        updatedFilters[index] = {
          ...updatedFilters[index],
          [field]: value,
          operator: null,
          value: '',
        };
      } else {
        updatedFilters[index] = { ...updatedFilters[index], [field]: value };
      }
      setFiltersBy(updatedFilters);
    }
  };

  const getDateForPeriod = (selectedPeriod) => {
    const today = new Date();
    let startDateValue = new Date(today);
    let endDateValue = new Date(today);

    switch (selectedPeriod) {
      case 'today':
        startDateValue = new Date();
        endDateValue = new Date();
        break;
      case 'yesterday':
        startDateValue.setDate(today.getDate() - 1);
        endDateValue.setDate(today.getDate() - 1);
        break;
      case 'this week':
        startDateValue.setDate(today.getDate() - today.getDay());
        break;
      case 'last week':
        startDateValue.setDate(today.getDate() - today.getDay() - 7);
        endDateValue.setDate(today.getDate() - today.getDay() - 1);
        break;
      case 'this month':
        startDateValue.setDate(1);
        break;
      case 'last month':
        startDateValue.setMonth(today.getMonth() - 1);
        startDateValue.setDate(1);
        endDateValue = new Date(today.getFullYear(), today.getMonth(), 0);
        break;
      case 'this year':
        startDateValue = new Date(today.getFullYear(), 0, 1);
        break;
      case 'last year':
        startDateValue = new Date(today.getFullYear() - 1, 0, 1);
        endDateValue = new Date(today.getFullYear() - 1, 11, 31);
        break;
      case 'custom':
        return { startDate, endDate };
      default:
        break;
    }

    const formatDate = (date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    };

    return {
      startDate: formatDate(startDateValue),
      endDate: formatDate(endDateValue),
    };
  };

  const handlePeriodChange = (selectedPeriod) => {
    setPeriod(selectedPeriod);
    const isCustom = selectedPeriod?.value === 'custom';
    setDatesDisabled(!isCustom);
    if (!isCustom) {
      const newDates = getDateForPeriod(selectedPeriod?.value);
      setStartDate(newDates.startDate);
      setEndDate(newDates.endDate);
    }
  };

  const handleDateChange = (e, isStartDate) => {
    const newDate = e.target.value;
    if (isStartDate) {
      setStartDate(newDate);
    } else {
      setEndDate(newDate);
    }
  };

  const prepareFilterData = () => {
    const periodDates = datesDisabled ? getDateForPeriod(period.value) : { startDate, endDate };
    // Filter out incomplete filters
    const activeFiltersby = filtersBy.filter((f) => f.type && f.operator && f.value);

    return {
      filters: activeFiltersby,
      period,
      startDate: periodDates.startDate,
      endDate: periodDates.endDate,
      timezone,
      orderBy,
    };
  };

  const handleApply = () => {
    const filterData = prepareFilterData();
    onSubmit(filterData);
    onClose();
  };

  return (
    <>
      <div
        className={`offcanvas offcanvas-end ${show ? 'show' : 'hiding'}`}
        style={{ maxWidth: '500px', width: '100%', backgroundColor: 'white' }}
      >
        <div className="offcanvas-header ps-4" style={{ borderBottom: '1px solid #3F3F3F47' }}>
          <h5 className="offcanvas-title" id="offcanvasRightLabel">
            Filter
          </h5>
          <button type="button" className="btn-close" onClick={onClose} />
        </div>
        <div className="offcanvas-body p-4">
          <div className="d-flex align-items-center justify-content-between mb-2">
            <p className="fs-13px m-0 text-primary">Filter by</p>
            <button
              type="button"
              className="d-flex align-items-center gap-1 color-blue-active fs-13px border-0 p-0 m-0 bg-transparent"
              onClick={(e) => {
                e.preventDefault();
                addFilterby();
              }}
            >
              <img src="/gsoft-admin-invoice-and-payment/add-icon-blue.svg" alt="" />
              <span>Add</span>
            </button>
          </div>

          {filtersBy?.map((filter, index) => (
            <div
              key={filter.id}
              className="d-flex gap-2 flex-wrap p-1 border rounded mb-3 position-relative"
            >
              <ReportFilterDropdown
                options={[
                  { id: 1, label: 'total calls', value: 'total calls' },
                  { id: 2, label: 'success calls', value: 'success calls' },
                  { id: 3, label: 'busy calls', value: 'busy calls' },
                  { id: 4, label: 'no answer', value: 'no answer' },
                  { id: 5, label: 'ACD', value: 'ACD' },
                  { id: 6, label: 'ASR', value: 'ASR' },
                  { id: 7, label: 'Avg.Response', value: 'Avg.Response' },
                ]}
                selected={filter.type}
                onSelect={(value) => updateFilterby(index, 'type', value)}
                placeholder="-select-"
              />

              <ReportFilterDropdown
                options={getOperatorOptions(filter.type)}
                selected={filter.operator}
                onSelect={(value) => updateFilterby(index, 'operator', value)}
                placeholder="-select-"
                disabled={!filter.type}
              />

              <input
                type="text"
                className="form-control bg-white"
                value={filter.value}
                onChange={(e) => updateFilterby(index, 'value', e.target.value)}
                style={{ width: '75px', height: '26px' }}
                placeholder={getValuePlaceholder(filter.type)}
                disabled={!filter.type || !filter.operator}
              />

              {filtersBy.length > 1 && (
                <button
                  type="button"
                  className="position-absolute top-0 end-0 btn btn-sm text-danger border-0 bg-transparent"
                  style={{ fontSize: '18px', lineHeight: '1' }}
                  onClick={() => removeFilterby(filter.id)}
                >
                  ×
                </button>
              )}
            </div>
          ))}

          <label htmlFor="periodSelect" className="fs-13px mb-2">
            Period
          </label>

          <div className="mb-4">
            <div style={{ width: '100%' }}>
              <Selectbox
                options={[
                  { id: 1, label: 'Today', value: 'today' },
                  { id: 2, label: 'Yesterday', value: 'yesterday' },
                  { id: 3, label: 'This Week', value: 'this week' },
                  { id: 4, label: 'Last Week', value: 'last week' },
                  { id: 5, label: 'This Month', value: 'this month' },
                  { id: 6, label: 'Last Month', value: 'last month' },
                  { id: 7, label: 'This Year', value: 'this year' },
                  { id: 8, label: 'Last Year', value: 'last year' },
                  { id: 9, label: 'Custom', value: 'custom' },
                ]}
                selected={period}
                onSelect={handlePeriodChange}
              />
            </div>
          </div>

          <div className="mb-4">
            <div style={{ width: '100%' }}>
              <div className="row">
                <div className="col-lg-6">
                  <label htmlFor="startDate" className="fs-13px mb-2">
                    Start Date
                  </label>
                  <input
                    type="date"
                    id="startDate"
                    className={`form-control ${!datesDisabled && 'bg-white'}`}
                    value={startDate}
                    onChange={(e) => handleDateChange(e, true)}
                    disabled={datesDisabled}
                  />
                </div>
                <div className="col-lg-6">
                  <label htmlFor="endDate" className="fs-13px mb-2">
                    End Date
                  </label>
                  <input
                    type="date"
                    id="endDate"
                    className={`form-control ${!datesDisabled && 'bg-white'}`}
                    value={endDate}
                    onChange={(e) => handleDateChange(e, false)}
                    disabled={datesDisabled}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="mb-4">
            <div style={{ width: '100%' }}>
              <Selectbox
                options={[
                  { id: 1, label: 'UTC+05:30 - Indian Standard Time', value: 'UTC+05:30' },
                  { id: 2, label: 'UTC+00:00 - Greenwich Mean Time', value: 'UTC+00:00' },
                  { id: 3, label: 'UTC-05:00 - Eastern Standard Time', value: 'UTC-05:00' },
                ]}
                label="Timezone"
                selected={timezone}
                onSelect={setTimezone}
              />
            </div>
          </div>
          <div className="mb-4">
            <div style={{ width: '100%' }}>
              <Selectbox
                options={[
                  { id: 1, label: 'Days', value: 'days' },
                  { id: 2, label: 'Hours', value: 'hours' },
                  { id: 3, label: 'Months', value: 'months' },
                ]}
                label="Order By"
                selected={orderBy}
                onSelect={setOrderBy}
              />
            </div>
          </div>

          <div className="d-flex gap-3">
            <button
              type="button"
              className="button__black"
              onClick={handleApply}
              disabled={isLoading}
            >
              {isLoading ? 'Applying...' : 'Apply'}
            </button>
            <button type="button" className="button__white" onClick={onClose}>
              Cancel
            </button>
          </div>
        </div>
      </div>
      {show && <div className="modal-backdrop show" onClick={onClose} style={{ zIndex: 999 }} />}
    </>
  );
}

export default ChartFilterCanvas;
