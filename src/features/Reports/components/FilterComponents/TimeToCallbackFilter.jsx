import React from 'react';
import { durationTypes, relationalOperators } from '../../data';

function TimeToCallbackFilter() {
  return (
    <>
      <div className="dropdown dropdown__two">
        <div
          className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <span className="fs-13px">equals</span>
          <img src="/analytics__images/arrow__down.svg" alt="" />
        </div>
        <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
          {relationalOperators.map((e) => (
            <li key={e.id}>
              <span className="dropdown-item">{e.label}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="filter__input__one__outer">
        <input type="text" placeholder="Type" className="form-control bg-white filter__input" />
      </div>
      <div className="dropdown dropdown__three">
        <div
          className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <span className="fs-13px">Minutes</span>
          <img src="/analytics__images/arrow__down.svg" alt="" />
        </div>
        <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
          {durationTypes.map((e) => (
            <li key={e.id}>
              <span className="dropdown-item">{e.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default TimeToCallbackFilter;
