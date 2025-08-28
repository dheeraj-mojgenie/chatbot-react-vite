import React from 'react';
import { callType, conditions } from '../../data';

function DirectionFilter() {
  return (
    <>
      <div className="dropdown dropdown__four">
        <div
          className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <span className="fs-13px">includes</span>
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
          <span className="fs-13px">Outgoing</span>
          <img src="/analytics__images/arrow__down.svg" alt="" />
        </div>
        <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
          {callType.map((e) => (
            <li key={e.id} onClick={() => {}}>
              <span className="dropdown-item">{e.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default DirectionFilter;
