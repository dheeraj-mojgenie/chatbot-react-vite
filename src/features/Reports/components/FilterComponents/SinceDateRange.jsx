import moment from 'moment';
import React, { useEffect, useRef, useState } from 'react';

function SinceDateRange() {
  const minutesInHour = Array.from({ length: 59 }, (_, i) => i + 1);
  const hours = Array.from({ length: 12 }, (_, i) => i + 1);

  const [daysList, setDaysList] = useState([]);

  const currentYear = new Date().getFullYear();
  const previousYears = Array.from({ length: 5 }, (_, i) => currentYear - i);

  const divRef = useRef(null);

  const [isDropDownVisible, setIsDropDownVisible] = useState({ state: false });

  const [selectedOption, setSelectedOption] = useState({
    id: 1,
    type: 'yesterday',
    label: 'Yesterday',
    year: 2024,
    month: { name: 'January', value: 1 },
    day: 1,
    hour: 10,
    minute: 12,
    period: 'AM',
  });
  const optionsList = [
    { id: 1, type: 'yesterday', label: 'Yesterday' },
    { id: 2, type: 'today', label: 'Today' },
    { id: 3, type: 'this-week', label: 'This Week' },
    { id: 4, type: 'last-week', label: 'Last Week' },
    { id: 5, type: 'this-month', label: 'This Month' },
    { id: 6, type: 'last-month', label: 'Last Month' },
  ];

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
    const handleClickOutside = (event) => {
      if (divRef.current && !divRef.current.contains(event.target)) {
        setIsDropDownVisible({ state: false });
      }
    };

    // Add event listener when the component mounts
    document.addEventListener('mousedown', handleClickOutside);

    // Remove event listener when the component unmounts
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (selectedOption?.month?.value && selectedOption?.year) {
      const result = getDaysInMonth(selectedOption?.month?.value, selectedOption?.year);
      setDaysList(result);
    }
  }, [selectedOption]);
  return (
    <div className="date__time__name__dropdown position-relative" ref={divRef}>
      <div
        className="dropdown__trigger date__time__name__dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
        id="main__dropdown"
        data-bs-toggle="dropdown"
        data-bs-auto-close="outside"
        aria-expanded="false"
        onClick={() => {
          setIsDropDownVisible({ state: !isDropDownVisible.state });
        }}
      >
        <span className="fs-13px">
          {selectedOption.type === 'custom'
            ? `${selectedOption?.year} ${selectedOption?.month?.name} ${selectedOption?.day} ${selectedOption?.hour}:${selectedOption?.minute} ${selectedOption?.period}`
            : selectedOption?.label}
        </span>
        <img src="/analytics__images/arrow__down.svg" alt="" />
      </div>
      <ul
        className={`p-2 dropdown date__time__name__dropdown__outer shadow-2 ${
          isDropDownVisible.state ? 'active' : ''
        }`}
        aria-labelledby="n"
        style={{ width: '211px' }}
      >
        <li className="date__time__inner__dropdown__wrap p-2 rounded d-flex gap-2 flex-wrap">
          <div
            className="dropdown date__time__name__dropdown"
            style={{ width: '0', height: '0', opacity: '0', pointerEvents: 'none' }}
          >
            <div
              className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              data-bs-auto-close="outside"
            >
              <span className="fs-13px">2024</span>
              <img src="/analytics__images/arrow__down.svg" alt="" />
            </div>
            <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
              <li>
                <span className="dropdown-item">2024</span>
              </li>
              <li>
                <span className="dropdown-item">2024</span>
              </li>
            </ul>
          </div>
          <div className="dropdown date__time__name__dropdown" style={{ marginLeft: '-7px' }}>
            <div
              className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              data-bs-auto-close="outside"
            >
              <span className="fs-13px">{selectedOption?.year}</span>
              <img src="/analytics__images/arrow__down.svg" alt="" />
            </div>
            <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
              {previousYears.map((year) => (
                <li
                  key={year}
                  onClick={() => {
                    setSelectedOption({ ...selectedOption, type: 'custom', year });
                  }}
                >
                  <span className="dropdown-item">{year}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="dropdown date__time__name__dropdown">
            <div
              className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              data-bs-auto-close="outside"
            >
              <span className="fs-13px">{selectedOption?.month?.name}</span>
              <img src="/analytics__images/arrow__down.svg" alt="" />
            </div>
            <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
              {months.map((e) => (
                <li
                  key={e.name}
                  onClick={() => {
                    setSelectedOption({ ...selectedOption, type: 'custom', month: e });
                  }}
                >
                  <span className="dropdown-item">{e.name}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="dropdown date__time__name__dropdown">
            <div
              className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              data-bs-auto-close="outside"
            >
              <span className="fs-13px">{selectedOption?.day}</span>
              <img src="/analytics__images/arrow__down.svg" alt="" />
            </div>
            <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
              {daysList.map((e) => (
                <li
                  key={e}
                  onClick={() => {
                    setSelectedOption({ ...selectedOption, type: 'custom', day: e });
                  }}
                >
                  <span className="dropdown-item">
                    {e}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="dropdown date__time__name__dropdown">
            <div
              className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              data-bs-auto-close="outside"
            >
              <span className="fs-13px">{selectedOption?.hour}</span>
              <img src="/analytics__images/arrow__down.svg" alt="" />
            </div>
            <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
              {hours.map((e) => (
                <li
                  key={e}
                  onClick={() => {
                    setSelectedOption({ ...selectedOption, type: 'custom', hour: e });
                  }}
                >
                  <span className="dropdown-item">
                    {e}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="dropdown date__time__name__dropdown">
            <div
              className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              data-bs-auto-close="outside"
            >
              <span className="fs-13px">{selectedOption.minute}</span>
              <img src="/analytics__images/arrow__down.svg" alt="" />
            </div>
            <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
              <li
                onClick={() => {
                  setSelectedOption({ ...selectedOption, type: 'custom', minute: '00' });
                }}
              >
                <span className="dropdown-item">0</span>
              </li>

              {minutesInHour.map((e) => (
                <li
                  key={e}
                  onClick={() => {
                    setSelectedOption({ ...selectedOption, type: 'custom', minute: e });
                  }}
                >
                  <span className="dropdown-item">{e}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="dropdown date__time__name__dropdown">
            <div
              className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              data-bs-auto-close="outside"
            >
              <span className="fs-13px">{selectedOption?.period}</span>
              <img src="/analytics__images/arrow__down.svg" alt="" />
            </div>
            <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
              <li
                onClick={() => {
                  setSelectedOption({ ...selectedOption, type: 'custom', period: 'AM' });
                }}
              >
                <span className="dropdown-item">AM</span>
              </li>
              <li
                onClick={() => {
                  setSelectedOption({ ...selectedOption, type: 'custom', period: 'PM' });
                }}
              >
                <span className="dropdown-item">PM</span>
              </li>
            </ul>
          </div>
        </li>
        <ul className="scroll-custom" style={{ height: '150px' }}>
          {optionsList.map((e) => (
            <li
              key={e.id}
              onClick={() => {
                setSelectedOption({ ...selectedOption, type: '', label: e.label });
              }}
            >
              <span className="dropdown-item py-1 px-2 custom__drop__outer">{e.label}</span>
            </li>
          ))}
        </ul>
      </ul>
    </div>
  );
}

export default SinceDateRange;
