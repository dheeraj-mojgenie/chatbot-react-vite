/* eslint-disable import/prefer-default-export */
/* eslint-disable no-unused-vars */
import React from 'react';
import '../../../../../styles/scss/pages/analytics-dashboard/page-filter.scss';

export function RangeFilter(props) {
  return (
    <div className="basic__filter__select form-control bg-white px-2 d-flex align-items-center gap-2 flex-wrap position-relative">
      <div className="dropdown range__first__dropdown">
        <div
          className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <span className="fs-13px">Select</span>
          <img src="/analytics__images/arrow__down.svg" alt="" />
        </div>
        <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
          <li>
            <span className="dropdown-item">on</span>
          </li>
          <li>
            <span className="dropdown-item">Since</span>
          </li>
          <li>
            <span className="dropdown-item">in the last</span>
          </li>
          <li>
            <span className="dropdown-item">in the next</span>
          </li>
          <li>
            <span className="dropdown-item">between</span>
          </li>
        </ul>
      </div>
      <div className="dropdown day__time__name__dropdown d-none">
        <div
          className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <span className="fs-13px">Yesterday</span>
          <img src="/analytics__images/arrow__down.svg" alt="" />
        </div>
        <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
          <li>
            <span className="dropdown-item">Yesterday</span>
          </li>
          <li>
            <span className="dropdown-item">Today</span>
          </li>
          <li>
            <span className="dropdown-item">This Week</span>
          </li>
          <li>
            <span className="dropdown-item">Last Week</span>
          </li>
          <li>
            <span className="dropdown-item">This Month</span>
          </li>
          <li>
            <span className="dropdown-item">Last Month</span>
          </li>
          <li>
            <span className="dropdown-item">This Quarter</span>
          </li>
          <li>
            <span className="dropdown-item">Last Quarter</span>
          </li>
          <li>
            <span className="dropdown-item">This Year</span>
          </li>
          <li>
            <span className="dropdown-item">Last Year</span>
          </li>
        </ul>
      </div>
      <div className="date__time__name__dropdown position-relative d-none">
        <div
          className="dropdown__trigger date__time__name__dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
          id="main__dropdown"
          data-bs-toggle="dropdown"
          data-bs-auto-close="outside"
          aria-expanded="false"
        >
          <span className="fs-13px">2024 May 13 10:33 AM</span>
          <img src="/analytics__images/arrow__down.svg" alt="" />
        </div>
        <ul
          className="p-2 dropdown date__time__name__dropdown__outer shadow-2"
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
            <div className="dropdown date__time__name__dropdown">
              <div
                className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                data-bs-auto-close="outside"
              >
                <span className="fs-13px">May</span>
                <img src="/analytics__images/arrow__down.svg" alt="" />
              </div>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                <li>
                  <span className="dropdown-item">May</span>
                </li>
                <li>
                  <span className="dropdown-item">May</span>
                </li>
              </ul>
            </div>
            <div className="dropdown date__time__name__dropdown">
              <div
                className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                data-bs-auto-close="outside"
              >
                <span className="fs-13px">13</span>
                <img src="/analytics__images/arrow__down.svg" alt="" />
              </div>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                <li>
                  <span className="dropdown-item">13</span>
                </li>
                <li>
                  <span className="dropdown-item">13</span>
                </li>
              </ul>
            </div>
            <div className="dropdown date__time__name__dropdown">
              <div
                className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                data-bs-auto-close="outside"
              >
                <span className="fs-13px">10</span>
                <img src="/analytics__images/arrow__down.svg" alt="" />
              </div>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                <li>
                  <span className="dropdown-item">10</span>
                </li>
                <li>
                  <span className="dropdown-item">10</span>
                </li>
              </ul>
            </div>
            <div className="dropdown date__time__name__dropdown">
              <div
                className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                data-bs-auto-close="outside"
              >
                <span className="fs-13px">33</span>
                <img src="/analytics__images/arrow__down.svg" alt="" />
              </div>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                <li>
                  <span className="dropdown-item">33</span>
                </li>
                <li>
                  <span className="dropdown-item">33</span>
                </li>
              </ul>
            </div>
            <div className="dropdown date__time__name__dropdown">
              <div
                className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                data-bs-auto-close="outside"
              >
                <span className="fs-13px">AM</span>
                <img src="/analytics__images/arrow__down.svg" alt="" />
              </div>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                <li>
                  <span className="dropdown-item">AM</span>
                </li>
                <li>
                  <span className="dropdown-item">PM</span>
                </li>
              </ul>
            </div>
          </li>
          <ul className="scroll-custom" style={{ height: '150px' }}>
            <li>
              <span className="dropdown-item py-1 px-2 custom__drop__outer">Yesterday</span>
            </li>
            <li>
              <span className="dropdown-item py-1 px-2 custom__drop__outer">Today</span>
            </li>
            <li>
              <span className="dropdown-item py-1 px-2 custom__drop__outer">This Week</span>
            </li>
            <li>
              <span className="dropdown-item py-1 px-2 custom__drop__outer">Last Week</span>
            </li>
            <li>
              <span className="dropdown-item py-1 px-2 custom__drop__outer">This Month</span>
            </li>
            <li>
              <span className="dropdown-item py-1 px-2 custom__drop__outer">Last Month</span>
            </li>
            <li>
              <span className="dropdown-item py-1 px-2 custom__drop__outer">This Quarter</span>
            </li>
            <li>
              <span className="dropdown-item py-1 px-2 custom__drop__outer">Last Quarter</span>
            </li>
            <li>
              <span className="dropdown-item py-1 px-2 custom__drop__outer">This Year</span>
            </li>
            <li>
              <span className="dropdown-item py-1 px-2 custom__drop__outer">Last Year</span>
            </li>
          </ul>
        </ul>
      </div>
      <div className="in__the__last__input__outer d-none">
        <input type="text" placeholder="Number" className="form-control bg-white filter__input" />
      </div>
      <div className="dropdown in__the__last__dropdown d-none">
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
      <div className="dropdown between__dropdown d-none">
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
            <div className="dropdown date__time__name__dropdown">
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
            <div className="dropdown date__time__name__dropdown">
              <div
                className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                data-bs-auto-close="outside"
              >
                <span className="fs-13px">May</span>
                <img src="/analytics__images/arrow__down.svg" alt="" />
              </div>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                <li>
                  <span className="dropdown-item">May</span>
                </li>
                <li>
                  <span className="dropdown-item">May</span>
                </li>
              </ul>
            </div>
            <div className="dropdown date__time__name__dropdown">
              <div
                className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                data-bs-auto-close="outside"
              >
                <span className="fs-13px">13</span>
                <img src="/analytics__images/arrow__down.svg" alt="" />
              </div>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                <li>
                  <span className="dropdown-item">13</span>
                </li>
                <li>
                  <span className="dropdown-item">13</span>
                </li>
              </ul>
            </div>
            <div className="dropdown date__time__name__dropdown">
              <div
                className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                data-bs-auto-close="outside"
              >
                <span className="fs-13px">10</span>
                <img src="/analytics__images/arrow__down.svg" alt="" />
              </div>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                <li>
                  <span className="dropdown-item">10</span>
                </li>
                <li>
                  <span className="dropdown-item">10</span>
                </li>
              </ul>
            </div>
            <div className="dropdown date__time__name__dropdown">
              <div
                className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                data-bs-auto-close="outside"
              >
                <span className="fs-13px">33</span>
                <img src="/analytics__images/arrow__down.svg" alt="" />
              </div>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                <li>
                  <span className="dropdown-item">33</span>
                </li>
                <li>
                  <span className="dropdown-item">33</span>
                </li>
              </ul>
            </div>
            <div className="dropdown date__time__name__dropdown">
              <div
                className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                data-bs-auto-close="outside"
              >
                <span className="fs-13px">AM</span>
                <img src="/analytics__images/arrow__down.svg" alt="" />
              </div>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                <li>
                  <span className="dropdown-item">AM</span>
                </li>
                <li>
                  <span className="dropdown-item">PM</span>
                </li>
              </ul>
            </div>
          </li>
        </ul>
      </div>
      <div className="dropdown between__dropdown d-none">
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
            <div className="dropdown date__time__name__dropdown">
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
            <div className="dropdown date__time__name__dropdown">
              <div
                className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                data-bs-auto-close="outside"
              >
                <span className="fs-13px">May</span>
                <img src="/analytics__images/arrow__down.svg" alt="" />
              </div>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                <li>
                  <span className="dropdown-item">May</span>
                </li>
                <li>
                  <span className="dropdown-item">May</span>
                </li>
              </ul>
            </div>
            <div className="dropdown date__time__name__dropdown">
              <div
                className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                data-bs-auto-close="outside"
              >
                <span className="fs-13px">13</span>
                <img src="/analytics__images/arrow__down.svg" alt="" />
              </div>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                <li>
                  <span className="dropdown-item">13</span>
                </li>
                <li>
                  <span className="dropdown-item">13</span>
                </li>
              </ul>
            </div>
            <div className="dropdown date__time__name__dropdown">
              <div
                className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                data-bs-auto-close="outside"
              >
                <span className="fs-13px">10</span>
                <img src="/analytics__images/arrow__down.svg" alt="" />
              </div>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                <li>
                  <span className="dropdown-item">10</span>
                </li>
                <li>
                  <span className="dropdown-item">10</span>
                </li>
              </ul>
            </div>
            <div className="dropdown date__time__name__dropdown">
              <div
                className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                data-bs-auto-close="outside"
              >
                <span className="fs-13px">33</span>
                <img src="/analytics__images/arrow__down.svg" alt="" />
              </div>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                <li>
                  <span className="dropdown-item">33</span>
                </li>
                <li>
                  <span className="dropdown-item">33</span>
                </li>
              </ul>
            </div>
            <div className="dropdown date__time__name__dropdown">
              <div
                className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-white cursor-pointer"
                data-bs-toggle="dropdown"
                aria-expanded="false"
                data-bs-auto-close="outside"
              >
                <span className="fs-13px">AM</span>
                <img src="/analytics__images/arrow__down.svg" alt="" />
              </div>
              <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                <li>
                  <span className="dropdown-item">AM</span>
                </li>
                <li>
                  <span className="dropdown-item">PM</span>
                </li>
              </ul>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}
