import React from 'react';
import { binaryType, conditions } from '../../data';

function BusinessHoursFilter() {
  return (
    <>
      <div className="dropdown dropdown__four">
        <div
          className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <span className="fs-13px">is not</span>
          <img src="/analytics__images/arrow__down.svg" alt="" />
        </div>
        <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
          {conditions.map((e) => (
            <li key={e.id} onClick={() => {}}>
              <span className="dropdown-item">{e.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="dropdown dropdown__four">
        <div
          className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <span className="fs-13px">false</span>
          <img src="/analytics__images/arrow__down.svg" alt="" />
        </div>
        <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
          {binaryType.map((e) => (
            <li key={e.id} onClick={() => {}}>
              <span className="dropdown-item">{e.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default BusinessHoursFilter;
