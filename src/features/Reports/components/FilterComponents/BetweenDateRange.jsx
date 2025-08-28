import moment from 'moment';
import React, { useEffect, useState } from 'react';

function BetweenDateRange() {
  const minutesInHour = Array.from({ length: 59 }, (_, i) => i + 1);
  const hours = Array.from({ length: 12 }, (_, i) => i + 1);

  const currentYear = new Date().getFullYear();
  const previousYears = Array.from({ length: 5 }, (_, i) => currentYear - i);

  const months = [
    { name: 'January', value: 1 },
    { name: 'February', value: 2 },
    { name: 'March', value: 3 },
    { name: 'April', value: 4 },
    { name: 'May', value: 5 },
    { name: 'June', value: 6 },
    { name: 'July', value: 7 },
    { name: 'August', value: 8 },
    { name: 'September', value: 9 },
    { name: 'October', value: 10 },
    { name: 'November', value: 11 },
    { name: 'December', value: 12 },
  ];

  const [startDaysList, setStartDaysList] = useState([]);
  const [endDaysList, setEndDaysList] = useState([]);

  const [selectedDates, setSelectedDates] = useState({
    startDate: {
      day: 6,
      month: {
        name: 'January',
        value: 1,
      },
      year: 2024,
      hour: 10,
      minute: 12,
      period: {
        label: 'AM',
        type: 'am',
      },
    },
    endDate: {
      day: 13,
      month: {
        name: 'April',
        value: 4,
      },
      year: 2024,
      hour: 11,
      minute: 15,
      period: {
        label: 'PM',
        type: 'pm',
      },
    },
  });

  function getDaysInMonth(month, year) {
    const startDate = moment([year, month - 1]);

    const daysInMonth = startDate.daysInMonth();

    const daysArray = [];

    for (let day = 1; day <= daysInMonth; day += 1) {
      daysArray.push(day);
    }

    return daysArray;
  }

  useEffect(() => {
    if (selectedDates.startDate.month.value && selectedDates.startDate.year) {
      const result = getDaysInMonth(
        selectedDates.startDate.month.value,
        selectedDates.startDate.year
      );
      setStartDaysList(result);
    }
  }, [selectedDates.startDate]);

  useEffect(() => {
    if (selectedDates.endDate.month.value && selectedDates.endDate.year) {
      const result = getDaysInMonth(selectedDates.endDate.month.value, selectedDates.endDate.year);
      setEndDaysList(result);
    }
  }, [selectedDates.endDate]);

  return (
    <>
      <div className="dropdown between__dropdown" id="start_date">
        <div
          className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <span className="fs-13px">Start date</span>
          <img src="/analytics__images/arrow__down.svg" alt="" />
        </div>
        <ul
          className="dropdown-menu p-2"
          aria-labelledby="dropdownMenuButton1"
          style={{ width: '257px' }}
        >
          <li className="start__end__dropdown d-flex gap-2 flex-wrap">
            <div className="dropdown date__time__name__dropdown" id="start_date_year">
              <div
                className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                data-bs-auto-close="outside"
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                <span className="fs-13px">{selectedDates.startDate.year}</span>
                <img src="/analytics__images/arrow__down.svg" alt="" />
              </div>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                {previousYears.map((year) => (
                  <li
                    key={year}
                    onClick={() => {
                      setSelectedDates((prevState) => ({
                        ...prevState,
                        startDate: { ...prevState.startDate, year },
                      }));
                    }}
                  >
                    <span className="dropdown-item ">{year}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="dropdown date__time__name__dropdown" id="start_date_month">
              <div
                className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                data-bs-auto-close="outside"
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                <span className="fs-13px">{selectedDates.startDate.month.name}</span>
                <img src="/analytics__images/arrow__down.svg" alt="" />
              </div>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                {months.map((e) => (
                  <li
                    key={e.name}
                    onClick={() => {
                      setSelectedDates((prevState) => ({
                        ...prevState,
                        startDate: { ...prevState.startDate, month: e },
                      }));
                    }}
                  >
                    <span className="dropdown-item">{e.name}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="dropdown date__time__name__dropdown" id="start_date_day">
              <div
                className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                data-bs-auto-close="outside"
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                <span className="fs-13px">{selectedDates.startDate.day}</span>
                <img src="/analytics__images/arrow__down.svg" alt="" />
              </div>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                {startDaysList.map((e) => (
                  <li
                    key={e}
                    onClick={() => {
                      setSelectedDates((prevState) => ({
                        ...prevState,
                        startDate: { ...prevState.startDate, day: e },
                      }));
                    }}
                  >
                    <span className="dropdown-item">{e}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="dropdown date__time__name__dropdown" id="start_date_hour">
              <div
                className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                data-bs-auto-close="outside"
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                <span className="fs-13px">{selectedDates.startDate.hour}</span>
                <img src="/analytics__images/arrow__down.svg" alt="" />
              </div>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                {hours.map((e) => (
                  <li
                    key={e}
                    onClick={() => {
                      setSelectedDates((prevState) => ({
                        ...prevState,
                        startDate: { ...prevState.startDate, hour: e },
                      }));
                    }}
                  >
                    <span className="dropdown-item">{e}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="dropdown date__time__name__dropdown" id="start_date_minutes">
              <div
                className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                data-bs-auto-close="outside"
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                <span className="fs-13px">{selectedDates.startDate.minute}</span>
                <img src="/analytics__images/arrow__down.svg" alt="" />
              </div>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                <li
                  onClick={() => {
                    setSelectedDates((prevState) => ({
                      ...prevState,
                      endDate: { ...prevState.startDate, minute: '0' },
                    }));
                  }}
                >
                  <span className="dropdown-item">0</span>
                </li>

                {minutesInHour.map((e) => (
                  <li
                    key={e}
                    onClick={() => {
                      setSelectedDates((prevState) => ({
                        ...prevState,
                        startDate: { ...prevState.startDate, minute: e },
                      }));
                    }}
                  >
                    <span className="dropdown-item">{e}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="dropdown date__time__name__dropdown" id="start_date_period">
              <div
                className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                data-bs-auto-close="outside"
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                <span className="fs-13px">{selectedDates.startDate.period.label}</span>
                <img src="/analytics__images/arrow__down.svg" alt="" />
              </div>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                <li
                  onClick={() => {
                    setSelectedDates((prevState) => ({
                      ...prevState,
                      startDate: { ...prevState.startDate, period: { label: 'AM', type: 'am' } },
                    }));
                  }}
                >
                  <span className="dropdown-item">AM</span>
                </li>
                <li
                  onClick={() => {
                    setSelectedDates((prevState) => ({
                      ...prevState,
                      startDate: { ...prevState.startDate, period: { label: 'PM', type: 'pm' } },
                    }));
                  }}
                >
                  <span className="dropdown-item">PM</span>
                </li>
              </ul>
            </div>
          </li>
        </ul>
      </div>
      <div className="dropdown between__dropdown" id="end_date">
        <div
          className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <span className="fs-13px">End date</span>
          <img src="/analytics__images/arrow__down.svg" alt="" />
        </div>
        <ul
          className="dropdown-menu p-2"
          aria-labelledby="dropdownMenuButton1"
          style={{ width: '257px' }}
        >
          <li className="start__end__dropdown d-flex gap-2 flex-wrap">
            <div className="dropdown date__time__name__dropdown" id="end_date_year">
              <div
                className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                data-bs-auto-close="outside"
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                <span className="fs-13px">{selectedDates.endDate.year}</span>
                <img src="/analytics__images/arrow__down.svg" alt="" />
              </div>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                {previousYears.map((year) => (
                  <li
                    key={year}
                    onClick={() => {
                      setSelectedDates((prevState) => ({
                        ...prevState,
                        endDate: { ...prevState.endDate, year },
                      }));
                    }}
                  >
                    <span className="dropdown-item">{year}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="dropdown date__time__name__dropdown" id="end_date_month">
              <div
                className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                data-bs-auto-close="outside"
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                <span className="fs-13px">{selectedDates.endDate.month.name}</span>
                <img src="/analytics__images/arrow__down.svg" alt="" />
              </div>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                {months.map((e) => (
                  <li
                    key={e.name}
                    onClick={() => {
                      setSelectedDates((prevState) => ({
                        ...prevState,
                        endDate: { ...prevState.endDate, month: e },
                      }));
                    }}
                  >
                    <span className="dropdown-item">{e.name}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="dropdown date__time__name__dropdown" id="end_date_day">
              <div
                className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                data-bs-auto-close="outside"
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                <span className="fs-13px">{selectedDates.endDate.day}</span>
                <img src="/analytics__images/arrow__down.svg" alt="" />
              </div>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                {endDaysList.map((e) => (
                  <li
                    key={e}
                    onClick={() => {
                      setSelectedDates((prevState) => ({
                        ...prevState,
                        endDate: { ...prevState.endDate, day: e },
                      }));
                    }}
                  >
                    <span className="dropdown-item">{e}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="dropdown date__time__name__dropdown" id="end_date_hours">
              <div
                className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                data-bs-auto-close="outside"
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                <span className="fs-13px">{selectedDates.endDate.hour}</span>
                <img src="/analytics__images/arrow__down.svg" alt="" />
              </div>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                {hours.map((e) => (
                  <li
                    key={e}
                    onClick={() => {
                      setSelectedDates((prevState) => ({
                        ...prevState,
                        endDate: { ...prevState.endDate, hour: e },
                      }));
                    }}
                  >
                    <span className="dropdown-item">{e}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="dropdown date__time__name__dropdown" id="end_date_minutes">
              <div
                className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                data-bs-auto-close="outside"
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                <span className="fs-13px">{selectedDates.endDate.minute}</span>
                <img src="/analytics__images/arrow__down.svg" alt="" />
              </div>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                <li
                  onClick={() => {
                    setSelectedDates((prevState) => ({
                      ...prevState,
                      endDate: { ...prevState.endDate, minute: '0' },
                    }));
                  }}
                >
                  <span className="dropdown-item">0</span>
                </li>
                {minutesInHour.map((e) => (
                  <li
                    key={e}
                    onClick={() => {
                      setSelectedDates((prevState) => ({
                        ...prevState,
                        endDate: { ...prevState.endDate, minute: e },
                      }));
                    }}
                  >
                    <span className="dropdown-item">{e}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="dropdown date__time__name__dropdown" id="end_date_period">
              <div
                className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                data-bs-auto-close="outside"
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                <span className="fs-13px">{selectedDates.endDate.period.label}</span>
                <img src="/analytics__images/arrow__down.svg" alt="" />
              </div>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                <li
                  onClick={() => {
                    setSelectedDates((prevState) => ({
                      ...prevState,
                      endDate: { ...prevState.endDate, period: { label: 'AM', type: 'am' } },
                    }));
                  }}
                >
                  <span className="dropdown-item">AM</span>
                </li>
                <li
                  onClick={() => {
                    setSelectedDates((prevState) => ({
                      ...prevState,
                      endDate: { ...prevState.endDate, period: { label: 'PM', type: 'pm' } },
                    }));
                  }}
                >
                  <span className="dropdown-item">PM</span>
                </li>
              </ul>
            </div>
          </li>
        </ul>
      </div>
    </>
  );
}

export default BetweenDateRange;
