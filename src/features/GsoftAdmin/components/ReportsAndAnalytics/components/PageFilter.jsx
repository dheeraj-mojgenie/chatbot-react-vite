/* eslint-disable import/prefer-default-export */
/* eslint-disable react/destructuring-assignment */
import React from 'react';
import '../../../../../styles/scss/pages/analytics-dashboard/page-filter.scss';

export function BasicFilterSelect(props) {
  return (
    <div
      className={`basic__filter__select form-control bg-white px-2 d-flex align-items-center gap-2 flex-wrap ${props.name}`}
    >
      <div className="dropdown dropdown__one">
        <div
          className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <span className="fs-13px">Select</span>
          <img src="/analytics__images/arrow__down.svg" alt="" />
        </div>
        <ul
          className="dropdown-menu first__select__menu scroll-custom"
          aria-labelledby="dropdownMenuButton1"
          style={{ height: '200px' }}
        >
          <li>
            <span className="dropdown-item">Duration</span>
          </li>
          <li>
            <span className="dropdown-item">Hold Time</span>
          </li>
          <li>
            <span className="dropdown-item">Number</span>
          </li>
          <li>
            <span className="dropdown-item">Direction</span>
          </li>
          <li>
            <span className="dropdown-item">Type</span>
          </li>
          <li>
            <span className="dropdown-item">Handling Time</span>
          </li>
          <li>
            <span className="dropdown-item">
              Average Call Waiting <br />
              time (ACW)
            </span>
          </li>
          <li>
            <span className="dropdown-item">Transffered</span>
          </li>
          <li>
            <span className="dropdown-item">Wait Time</span>
          </li>
          <li>
            <span className="dropdown-item">Abandonment Reason</span>
          </li>
          <li>
            <span className="dropdown-item">Customer Number</span>
          </li>
          <li>
            <span className="dropdown-item">TimePeriod</span>
          </li>
          <li>
            <span className="dropdown-item">Business Hours</span>
          </li>
          <li>
            <span className="dropdown-item">Speed To Answer</span>
          </li>
          <li>
            <span className="dropdown-item">Time to Answer</span>
          </li>
          <li>
            <span className="dropdown-item">Transfer Type</span>
          </li>
          <li>
            <span className="dropdown-item">SLA Breached</span>
          </li>
          <li>
            <span className="dropdown-item">Callback Flag</span>
          </li>
          <li>
            <span className="dropdown-item">Time to Callback</span>
          </li>
          <li>
            <span className="dropdown-item">Teams</span>
          </li>
          <li>
            <span className="dropdown-item">Agents</span>
          </li>
        </ul>
      </div>
      <div className="dropdown dropdown__two d-none">
        <div
          className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <span className="fs-13px">equals</span>
          <img src="/analytics__images/arrow__down.svg" alt="" />
        </div>
        <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
          <li>
            <span className="dropdown-item">equals</span>
          </li>
          <li>
            <span className="dropdown-item">greater than</span>
          </li>
          <li>
            <span className="dropdown-item">greater than or equal to</span>
          </li>
          <li>
            <span className="dropdown-item">less than or equal to</span>
          </li>
          <li>
            <span className="dropdown-item">not equal to</span>
          </li>
          <li>
            <span className="dropdown-item">between</span>
          </li>
          <li>
            <span className="dropdown-item">is anything</span>
          </li>
          <li>
            <span className="dropdown-item">less than</span>
          </li>
        </ul>
      </div>
      <div className="dropdown dropdown__four d-none">
        <div
          className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <span className="fs-13px">is not</span>
          <img src="/analytics__images/arrow__down.svg" alt="" />
        </div>
        <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
          <li>
            <span className="dropdown-item">is</span>
          </li>
          <li>
            <span className="dropdown-item">is not</span>
          </li>
          <li>
            <span className="dropdown-item">includes</span>
          </li>
          <li>
            <span className="dropdown-item">does not include</span>
          </li>
          <li>
            <span className="dropdown-item">contains</span>
          </li>
          <li>
            <span className="dropdown-item">does not contain</span>
          </li>
          <li>
            <span className="dropdown-item">is empty</span>
          </li>
          <li>
            <span className="dropdown-item">is not empty</span>
          </li>
          <li>
            <span className="dropdown-item">is anything</span>
          </li>
        </ul>
      </div>
      <div className="filter__input__one__outer d-none">
        <input type="text" placeholder="Type" className="form-control bg-white filter__input" />
      </div>
      <div className="dropdown dropdown__three d-none">
        <div
          className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <span className="fs-13px">Minutes</span>
          <img src="/analytics__images/arrow__down.svg" alt="" />
        </div>
        <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
          <li>
            <span className="dropdown-item">Seconds</span>
          </li>
          <li>
            <span className="dropdown-item">Minutes</span>
          </li>
          <li>
            <span className="dropdown-item">Hours</span>
          </li>
          <li>
            <span className="dropdown-item">Days</span>
          </li>
          <li>
            <span className="dropdown-item">Weeks</span>
          </li>
          <li>
            <span className="dropdown-item">Months</span>
          </li>
          <li>
            <span className="dropdown-item">Years</span>
          </li>
        </ul>
      </div>
      <div className="dropdown dropdown__five d-none">
        <div
          className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <span className="fs-13px">includes</span>
          <img src="/analytics__images/arrow__down.svg" alt="" />
        </div>
        <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
          <li>
            <span className="dropdown-item">is</span>
          </li>
          <li>
            <span className="dropdown-item">is not</span>
          </li>
          <li>
            <span className="dropdown-item">includes</span>
          </li>
          <li>
            <span className="dropdown-item">does not include</span>
          </li>
          <li>
            <span className="dropdown-item">contains</span>
          </li>
          <li>
            <span className="dropdown-item">does not contain</span>
          </li>
          <li>
            <span className="dropdown-item">is empty</span>
          </li>
          <li>
            <span className="dropdown-item">is not empty</span>
          </li>
          <li>
            <span className="dropdown-item">is anything</span>
          </li>
        </ul>
      </div>
      <div className="dropdown dropdown__six d-none">
        <div
          className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <span className="fs-13px">Outgoing</span>
          <img src="/analytics__images/arrow__down.svg" alt="" />
        </div>
        <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
          <li>
            <span className="dropdown-item">Outgoing</span>
          </li>
          <li>
            <span className="dropdown-item">Incoming</span>
          </li>
        </ul>
      </div>
      <div className="dropdown dropdown__seven d-none">
        <div
          className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <span className="fs-13px">contains</span>
          <img src="/analytics__images/arrow__down.svg" alt="" />
        </div>
        <ul
          className="dropdown-menu type__sub__dropdown__item"
          aria-labelledby="dropdownMenuButton1"
        >
          <li>
            <span className="dropdown-item">is</span>
          </li>
          <li>
            <span className="dropdown-item">is not</span>
          </li>
          <li>
            <span className="dropdown-item">includes</span>
          </li>
          <li>
            <span className="dropdown-item">does not include</span>
          </li>
          <li>
            <span className="dropdown-item">contains</span>
          </li>
          <li>
            <span className="dropdown-item">does not contain</span>
          </li>
          <li>
            <span className="dropdown-item">is empty</span>
          </li>
          <li>
            <span className="dropdown-item">is not empty</span>
          </li>
          <li>
            <span className="dropdown-item">is anything</span>
          </li>
        </ul>
      </div>
      <div className="filter__input__two__outer d-none">
        <input type="text" placeholder="Type" className="form-control bg-white filter__input" />
      </div>
      <div className="filter__input__three__outer d-none">
        <input type="text" placeholder="Type" className="form-control bg-white filter__input" />
      </div>
      <div className="filter__input__three__outer d-none">
        <input type="text" placeholder="Type" className="form-control bg-white filter__input" />
      </div>
      <div className="filter__input__three__outer d-none">
        <div className="filter__add__button rounded d-flex bg-black align-items-center justify-content-center">
          <img src="/analytics__images/plus__icon__white.svg" alt="" />
        </div>
      </div>
      <div className="filter__input__four__outer d-none">
        <input type="text" placeholder="Start" className="form-control bg-white filter__input" />
      </div>
      <div className="filter__input__four__outer d-none">
        <input type="text" placeholder="End" className="form-control bg-white filter__input" />
      </div>
      <div className="dropdown dropdown__eight d-none">
        <div
          className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <span className="fs-13px">Minutes</span>
          <img src="/analytics__images/arrow__down.svg" alt="" />
        </div>
        <ul
          className="dropdown-menu type__sub__dropdown__item"
          aria-labelledby="dropdownMenuButton1"
        >
          <li>
            <span className="dropdown-item">Seconds</span>
          </li>
          <li>
            <span className="dropdown-item">Minutes</span>
          </li>
          <li>
            <span className="dropdown-item">Hours</span>
          </li>
          <li>
            <span className="dropdown-item">Days</span>
          </li>
          <li>
            <span className="dropdown-item">Weeks</span>
          </li>
          <li>
            <span className="dropdown-item">Months</span>
          </li>
          <li>
            <span className="dropdown-item">Years</span>
          </li>
        </ul>
      </div>
      <div className="dropdown dropdown__twelve d-none">
        <div
          className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <span className="fs-13px">Name</span>
          <img src="/analytics__images/arrow__down.svg" alt="" />
        </div>
        <ul
          className="dropdown-menu type__sub__dropdown__item"
          aria-labelledby="dropdownMenuButton1"
        >
          <li>
            <span className="dropdown-item">Name</span>
          </li>
          <li>
            <span className="dropdown-item">Deleted Agents</span>
          </li>
          <li>
            <span className="dropdown-item">UUID</span>
          </li>
        </ul>
      </div>
      <div className="dropdown dropdown__nine d-none">
        <div
          className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <span className="fs-13px">is</span>
          <img src="/analytics__images/arrow__down.svg" alt="" />
        </div>
        <ul
          className="dropdown-menu type__sub__dropdown__item"
          aria-labelledby="dropdownMenuButton1"
        >
          <li>
            <span className="dropdown-item">is</span>
          </li>
          <li>
            <span className="dropdown-item">is not</span>
          </li>
          <li>
            <span className="dropdown-item">includes</span>
          </li>
          <li>
            <span className="dropdown-item">does not include</span>
          </li>
          <li>
            <span className="dropdown-item">contains</span>
          </li>
          <li>
            <span className="dropdown-item">does not contain</span>
          </li>
          <li>
            <span className="dropdown-item">is empty</span>
          </li>
          <li>
            <span className="dropdown-item">is not empty</span>
          </li>
          <li>
            <span className="dropdown-item">is anything</span>
          </li>
        </ul>
      </div>
      <div className="filter__input__five__outer d-none">
        <input type="text" placeholder="Type" className="form-control bg-white filter__input" />
      </div>
      <div className="dropdown dropdown__ten d-none">
        <div
          className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <span className="fs-13px">is</span>
          <img src="/analytics__images/arrow__down.svg" alt="" />
        </div>
        <ul
          className="dropdown-menu type__sub__dropdown__item"
          aria-labelledby="dropdownMenuButton1"
        >
          <li>
            <span className="dropdown-item">is</span>
          </li>
          <li>
            <span className="dropdown-item">is not</span>
          </li>
          <li>
            <span className="dropdown-item">is anything</span>
          </li>
        </ul>
      </div>
      <div className="dropdown dropdown__eleven d-none">
        <div
          className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <span className="fs-13px">false</span>
          <img src="/analytics__images/arrow__down.svg" alt="" />
        </div>
        <ul
          className="dropdown-menu type__sub__dropdown__item"
          aria-labelledby="dropdownMenuButton1"
        >
          <li>
            <span className="dropdown-item">false</span>
          </li>
          <li>
            <span className="dropdown-item">true</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
