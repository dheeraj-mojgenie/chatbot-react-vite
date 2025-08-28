import React, { useState } from 'react';

function InTheLastDateRange() {
  const [selectedOption, setSelectedOption] = useState({
    id: 1,
    type: 'seconds',
    label: 'Seconds',
  });

  const optionsList = [
    { id: 1, type: 'seconds', label: 'Seconds' },
    { id: 2, type: 'minutes', label: 'Minutes' },
    { id: 3, type: 'hours', label: 'Hours' },
    { id: 4, type: 'days', label: 'Days' },
    { id: 5, type: 'weeks', label: 'Weeks' },
    { id: 6, type: 'months', label: 'Months' },
    { id: 7, type: 'years', label: 'Years' },
  ];
  return (
    <>
      <div className="in__the__last__input__outer">
        <input type="text" placeholder="Number" className="form-control bg-white filter__input" />
      </div>

      <div className="dropdown in__the__last__dropdown      ">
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
            <li key={e.id} onClick={() => setSelectedOption(e)}>
              <span className="dropdown-item">{e.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default InTheLastDateRange;
