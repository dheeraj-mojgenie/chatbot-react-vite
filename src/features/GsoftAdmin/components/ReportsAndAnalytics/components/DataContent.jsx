/* eslint-disable react/destructuring-assignment */
/* eslint-disable react/react-in-jsx-scope */
import MetricFilterTabCalls from './MetricFilterTabCalls';
import MetricFilterTab from './MetricFilterTab';
import { BasicFilterSelect } from './PageFilter';
import Selectbox from '../../Common/Selectbox';
import '../../../../../styles/scss/pages/analytics-dashboard/card-tab.scss';

function DataContent(props) {
  return (
    <div>
      <ul>
        <li className="custom__accordian__item px-3 pe-4 pb-3 pt-0">
          <p className="mt-3 mb-0 fs-13px fw-normal">
            Card Title: <span className="fw-500">Incoming Calls by Status</span>
          </p>
        </li>
        <li className="custom__accordian__item px-3">
          <div className="custom__accodian__content py-3 pt-0">
            <h4 className="fs-13px mt-3 fw-normal">Metrics </h4>
            <div className="mt-2">
              <div className="metric__item__outer p-3 rounded shadow-6">
                <div className="metric__item__header d-flex align-items-center justify-content-between gap-3">
                  <div className="w-100">
                    <span className="fs-13px metric__one__header__text d-flex align-items center gap-2">
                      <span>Average Hold time</span>
                    </span>
                    <input
                      type="text"
                      placeholder="Metric 1"
                      className="metric__one__header__input d-none form-control bg-white w-100"
                    />
                  </div>
                  <div className="d-flex align-items-center gap-3">
                    <div className="metric__one__button__wrap">
                      <img
                        className="d-none cursor-pointer"
                        src="/analytics__images/plus__icon.svg"
                        alt=""
                      />
                      <img
                        className="cursor-pointer"
                        src="/analytics__images/accordian__minus.svg"
                        alt=""
                      />
                    </div>
                  </div>
                </div>
                <div className="metric__content__inner__one">
                  <div className="d-flex align-items-center justify-content-between mt-2">
                    <div className="d-flex align-items-center gap-2">
                      <span
                        className="d-inline-block px-2 py-1 rounded fs-13px"
                        style={{ backgroundColor: '#E9F1FE' }}
                      >
                        Hold Time
                      </span>
                      <span
                        className="d-inline-block px-2 py-1 rounded fs-13px"
                        style={{ backgroundColor: '#E9F1FE' }}
                      >
                        Average
                      </span>
                    </div>
                  </div>
                  <h4 className="fs-13px mt-3">Filter</h4>
                  <span className="d-inline-flex gap-2 align-items-center text-mariner fs-12px add__metrics__filter__button my-2 cursor-pointer">
                    <img src="/analytics__images/plus-icon.svg" alt="" />
                    Filter
                  </span>
                  <div className="metric__filter d-none">
                    <div className="d-flex align-items-center metric__input__close__wrapper justify-content between">
                      <div className="metric__input__close__inner">
                        <BasicFilterSelect name="main__dropdown__two" />
                      </div>
                      <div className="metric__input__close__inner metric__input__close__button__wrap cursor-pointer d-flex justify-content-end">
                        <img
                          className=""
                          src="/analytics__images/analytic__close__icon.svg"
                          alt=""
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="metric__item__outer p-3 rounded shadow-6 mt-3 metric__duplicate__item__outer d-none">
                <div className="metric__item__header d-flex align-items-center justify-content-between gap-3">
                  <div className="w-100">
                    <span className="fs-13px metric__one__header__text d-flex align-items center gap-2">
                      <span>Metric 1</span>
                      <img
                        className="cursor-pointer metric__one__rename__button"
                        src="/analytics__images/edit__text.svg"
                        alt=""
                      />
                    </span>
                    <input
                      type="text"
                      placeholder="Metric 1"
                      className="metric__one__header__input d-none form-control bg-white w-100"
                    />
                  </div>
                  <div className="d-flex align-items-center gap-3">
                    <div className="dropdown">
                      <div
                        className="cursor-pointer"
                        alt=""
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                      >
                        <img src="/analytics__images/three__dots__horizondal.svg" alt="" />
                      </div>
                      <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                        <li>
                          <span className="dropdown-item metric__one__rename__button cursor-pointer">
                            Clear
                          </span>
                        </li>
                        <li>
                          <span className="dropdown-item cursor-pointer">Duplicate</span>
                        </li>
                        <li>
                          <span className="dropdown-item metric__drop__disabled cursor-pointer">
                            Delete
                          </span>
                        </li>
                      </ul>
                    </div>
                    <div className="metric__one__button__wrap">
                      <img
                        className="d-none cursor-pointer"
                        src="/analytics__images/plus__icon.svg"
                        alt=""
                      />
                      <img
                        className="cursor-pointer"
                        src="/analytics__images/accordian__minus.svg"
                        alt=""
                      />
                    </div>
                  </div>
                </div>
                <div className="metric__content__inner__one">
                  <div className="d-flex align-items-center justify-content-between mt-2">
                    <div className="metric__select__inner">
                      <div className="metric__dropdowns basic__filter__select form-control bg-white px-2 d-flex align-items-center gap-2 flex-wrap">
                        <div className="dropdown metric__dropdown">
                          <div
                            className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                          >
                            <span className="fs-13px">Callback Time</span>
                            <img src="/analytics__images/arrow__down.svg" alt="" />
                          </div>
                          <div
                            className="dropdown-menu metric__dropdown__menu p-0"
                            aria-labelledby="dropdownMenuButton1"
                          >
                            <MetricFilterTab />
                          </div>
                        </div>
                        <div className="dropdown metric__dropdown">
                          <div
                            className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                          >
                            <span className="fs-13px">Average</span>
                            <img src="/analytics__images/arrow__down.svg" alt="" />
                          </div>
                          <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                            <li>
                              <span className="dropdown-item fs-13px">Average</span>
                            </li>
                            <li>
                              <span className="dropdown-item fs-13px">Total</span>
                            </li>
                            <li>
                              <span className="dropdown-item fs-13px">Maximum</span>
                            </li>
                            <li>
                              <span className="dropdown-item fs-13px">Minimum</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="metric__select__inner cursor__pointer d-flex justify-content-end">
                      <img className="" src="/analytics__images/analytic__close__icon.svg" alt="" />
                    </div>
                  </div>
                  <h4 className="fs-13px mt-3">Filter</h4>
                  <span className="d-inline-flex gap-2 align-items-center text-mariner fs-12px add__metrics__filter__button my-2 cursor-pointer">
                    <img src="/analytics__images/plus-icon.svg" alt="" />
                    Filter
                  </span>
                  <div className="metric__filter d-none">
                    <div className="d-flex align-items-center metric__input__close__wrapper justify-content between">
                      <div className="metric__input__close__inner">
                        <BasicFilterSelect name="main__dropdown__two" />
                      </div>
                      <div className="metric__input__close__inner metric__input__close__button__wrap cursor-pointer d-flex justify-content-end">
                        <img
                          className=""
                          src="/analytics__images/analytic__close__icon.svg"
                          alt=""
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="metric__item__outer metric__item__outer__two p-3 rounded shadow-6 mt-3 d-none">
                <div className="metric__item__header d-flex align-items-center justify-content-between gap-3">
                  <div>
                    <span className="fs-13px metric__one__header__text d-flex align-items center gap-2">
                      Metric 1
                      <img
                        className="cursor-pointer metric__one__rename__button"
                        src="/analytics__images/edit__text.svg"
                        alt=""
                      />
                    </span>
                  </div>
                  <div className="d-flex align-items-center gap-3">
                    <div className="dropdown">
                      <div
                        className="cursor-pointer"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                        height={{ height: '10pox' }}
                      >
                        <img src="/analytics__images/three__dots__horizondal.svg" alt="" />
                      </div>
                      <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                        <li>
                          <span className="dropdown-item cursor-pointer">Clear</span>
                        </li>
                        <li>
                          <span className="dropdown-item cursor-pointer">Duplicate</span>
                        </li>
                        <li>
                          <span className="dropdown-item cursor-pointer">Delete</span>
                        </li>
                      </ul>
                    </div>
                    <div className="metric__two__button__wrap">
                      <img
                        className="d-none cursor-pointer"
                        src="/analytics__images/plus__icon.svg"
                        alt=""
                      />
                      <img
                        className="cursor-pointer"
                        src="/analytics__images/accordian__minus.svg"
                        alt=""
                      />
                    </div>
                  </div>
                </div>
                <div className="metric__content__inner__two">
                  <div className="d-flex align-items-center justify-content-between mt-2">
                    <div className="metric__select__inner">
                      <div className="metric__dropdowns basic__filter__select form-control bg-white px-2 d-flex align-items-center gap-2 flex-wrap">
                        <div className="dropdown metric__dropdown">
                          <div
                            className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                          >
                            <span className="fs-13px">Callback Time</span>
                            <img src="/analytics__images/arrow__down.svg" alt="" />
                          </div>
                          <ul
                            className="dropdown-menu metric__dropdown__menu p-0"
                            aria-labelledby="dropdownMenuButton1"
                          >
                            <MetricFilterTabCalls />
                          </ul>
                        </div>
                        <div className="dropdown metric__dropdown">
                          <div
                            className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                          >
                            <span className="fs-13px">Average</span>
                            <img src="/analytics__images/arrow__down.svg" alt="" />
                          </div>
                          <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                            <li>
                              <span className="dropdown-item fs-13px">Average</span>
                            </li>
                            <li>
                              <span className="dropdown-item fs-13px">Total</span>
                            </li>
                            <li>
                              <span className="dropdown-item fs-13px">Maximum</span>
                            </li>
                            <li>
                              <span className="dropdown-item fs-13px">Minimum</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="metric__select__inner cursor__pointer d-flex justify-content-end">
                      <img className="" src="/analytics__images/analytic__close__icon.svg" alt="" />
                    </div>
                  </div>
                  <h4 className="fs-13px mt-3">Filter</h4>
                  <span className="d-inline-flex gap-2 align-items-center text-mariner fs-12px add__metrics__filter__button my-2 cursor-pointer">
                    <img src="/analytics__images/plus-icon.svg" alt="" />
                    Filter
                  </span>
                  <div className="metric__filter d-none">
                    <div className="d-flex align-items-center metric__input__close__wrapper justify-content between">
                      <div className="metric__input__close__inner">
                        <BasicFilterSelect name="main__dropdown__two" />
                      </div>
                      <div className="metric__input__close__inner metric__input__close__button__wrap cursor-pointer d-flex justify-content-end">
                        <img
                          className=""
                          src="/analytics__images/analytic__close__icon.svg"
                          alt=""
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </li>
        <div className="py-3 px-3" style={{ borderBottom: '1px solid #c3cee9' }}>
          <h4 className="fw-500 fs-13px">Group by</h4>
          <a
            href="#/"
            className="d-flex gap-2 align-items-center text-mariner fs-12px add__group__button mt-3"
          >
            <img src="/analytics__images/plus-icon.svg" alt="" />
            Group by
          </a>
          <div className="add__group__wrapper mt-3 d-none">
            <Selectbox options={['All', 'All', 'All', 'All']} />
            <a href="#/" className="d-flex gap-2 align-items-center text-mariner fs-12px mt-3">
              <img src="/analytics__images/plus-icon.svg" alt="" />
              Group by
            </a>
          </div>
        </div>
      </ul>
      <div className="d-flex px-3 gap-3 mt-3 pb-3">
        <button
          type="button"
          className={`btn bg-black fw-normal fs-13px text-white px-3 ${props.cancelClass}`}
          id="data__save"
        >
          Apply
        </button>
        <button
          type="button"
          className={`d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-normal fs-13px border-gray-blue px-3 card__edit__content__hide__btn ${props.cancelClass}`}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default DataContent;
