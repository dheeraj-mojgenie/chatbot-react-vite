import React from 'react';
import { agentFilter, conditions } from '../../data';

function AgentsFilter() {
  return (
    <>
      <div className="dropdown dropdown__four">
        <div
          className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <span className="fs-13px">Name</span>
          <img src="/analytics__images/arrow__down.svg" alt="" />
        </div>
        <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
          {agentFilter.map((e) => (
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
      <div className="filter__input__one__outer">
        <input type="text" placeholder="Type" className="form-control bg-white filter__input" />
      </div>
    </>
  );
}

export default AgentsFilter;
