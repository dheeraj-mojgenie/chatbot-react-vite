import React, { useState } from 'react';

function OnDateRange({ setfilterStore = () => {} }) {
  const [selectedOption, setSelectedOption] = useState({
    id: 1,
    type: 'yesterday',
    label: 'Yesterday',
  });

  const optionsList = [
    { id: 1, type: 'yesterday', label: 'Yesterday' },
    { id: 2, type: 'today', label: 'Today' },
    { id: 3, type: 'this-week', label: 'This Week' },
    { id: 4, type: 'last-week', label: 'Last Week' },
    { id: 5, type: 'this-month', label: 'This Month' },
    { id: 6, type: 'last-month', label: 'Last Month' },
    { id: 7, type: 'this-quarter', label: 'This Quarter' },
    { id: 8, type: 'last-quarter', label: 'Last Quarter' },
    { id: 9, type: 'this-year', label: 'This Year' },
    { id: 10, type: 'last-year', label: 'Last Year' },
  ];

  const calculateDateRange = (type) => {
    const today = new Date();
    const formatDate = (date) => date.toISOString().split('T')[0];
    let startDate;
    let endDate;

    switch (type) {
      case 'yesterday':
        startDate = new Date(today);
        startDate.setDate(today.getDate() - 1);
        endDate = new Date(startDate);
        break;

      case 'today':
        startDate = new Date(today);
        endDate = new Date(today);
        break;

      case 'this-week': {
        const thisWeekStart = new Date(today);
        thisWeekStart.setDate(today.getDate() - today.getDay());
        startDate = thisWeekStart;
        endDate = new Date(today);
        break;
      }

      case 'last-week': {
        const lastWeekEnd = new Date(today);
        lastWeekEnd.setDate(today.getDate() - today.getDay() - 1);
        const lastWeekStart = new Date(lastWeekEnd);
        lastWeekStart.setDate(lastWeekEnd.getDate() - 6);
        startDate = lastWeekStart;
        endDate = lastWeekEnd;
        break;
      }

      case 'this-month':
        startDate = new Date(today.getFullYear(), today.getMonth(), 1);
        endDate = new Date(today);
        break;

      case 'last-month':
        startDate = new Date(today.getFullYear(), today.getMonth() - 1, 1);
        endDate = new Date(today.getFullYear(), today.getMonth(), 0);
        break;

      case 'this-quarter': {
        const currentQuarter = Math.floor(today.getMonth() / 3);
        startDate = new Date(today.getFullYear(), currentQuarter * 3, 1);
        endDate = new Date(today);
        break;
      }

      case 'last-quarter': {
        const lastQuarter = Math.floor(today.getMonth() / 3) - 1;
        const lastQuarterYear = lastQuarter < 0 ? today.getFullYear() - 1 : today.getFullYear();
        const adjustedQuarter = lastQuarter < 0 ? 3 : lastQuarter;
        startDate = new Date(lastQuarterYear, adjustedQuarter * 3, 1);
        endDate = new Date(lastQuarterYear, adjustedQuarter * 3 + 3, 0);
        break;
      }

      case 'this-year':
        startDate = new Date(today.getFullYear(), 0, 1);
        endDate = new Date(today);
        break;

      case 'last-year':
        startDate = new Date(today.getFullYear() - 1, 0, 1);
        endDate = new Date(today.getFullYear() - 1, 11, 31);
        break;

      default:
        startDate = new Date(today);
        endDate = new Date(today);
    }

    return `${formatDate(startDate)},${formatDate(endDate)}`;
  };

  const handleOptionSelect = (option) => {
    setSelectedOption(option);
    const dateRange = calculateDateRange(option.type);
    setfilterStore({
      dateRange,
      type: option.label,
    });
  };

  return (
    <div className="dropdown day__time__name__dropdown ">
      <div
        className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
        data-bs-toggle="dropdown"
        aria-expanded="false"
      >
        <span className="fs-13px">{selectedOption.label}</span>
        <img src="/analytics__images/arrow__down.svg" alt="" />
      </div>
      <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
        {optionsList.map((e) => (
          <li key={e.id} onClick={() => handleOptionSelect(e)}>
            <span className="dropdown-item">{e.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default OnDateRange;
