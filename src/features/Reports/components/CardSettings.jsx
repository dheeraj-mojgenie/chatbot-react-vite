/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable react/button-has-type */
/* eslint-disable react/no-this-in-sfc */
/* eslint-disable no-shadow */
import React, { useEffect } from 'react';

import '../../../styles/scss/pages/analytics-dashboard/card-dettings-filter.scss';
import Selectbox from '../../CommVoice/components/Selectbox';
import Checkbox from '../../../common/components/forms/Checkbox';
import MetricFilterTab from './MetricFilterTab';
import BasicFilterSelect from './BasicFilterSelect';
import MetricFilterTabCalls from './MetricFilterTabCalls';

function CardSettings() {
  const AccordianClick = (e) => {
    if (e.target.nextElementSibling.classList.contains('d-none')) {
      e.target.nextElementSibling.classList.remove('d-none');
      e.target.children[1].children[0].classList.add('d-none');
      e.target.children[1].children[1].classList.remove('d-none');
    } else {
      e.target.nextElementSibling.classList.add('d-none');
      e.target.children[1].children[0].classList.remove('d-none');
      e.target.children[1].children[1].classList.add('d-none');
    }
  };

  useEffect(() => {
    //  var colorPicker = document.querySelector(".color__picker");
    //  colorPicker.addEventListener('change',function(){
    //   backgroundDisplay.style.background = `${colorPicker.value}`
    //  })

    //  var backgroundDisplay = document.querySelector(".background__display");
    //     backgroundDisplay.addEventListener('click',function(){
    //      colorPicker.click();
    //  })

    const filterItem = document.querySelectorAll('.propotion__filter li');
    filterItem.forEach((item) => {
      item.addEventListener('click', function () {
        filterItem.forEach((item) => {
          item.classList.remove('active');
        });
        this.classList.add('active');
      });
    });

    const range = document.querySelectorAll('.range');
    const rangeInput = document.querySelector('.range__input');
    range.forEach((item) => {
      item.addEventListener('change', function () {
        this.nextElementSibling.value = item.value;
      });
    });

    const conditionDiv = document.querySelector('.condition__div');
    const nonConditionDiv = document.querySelector('.non__condition__div');
    const conditionalInputWrap = document.querySelectorAll(
      '.conditional__filter__input__wrap input'
    );

    conditionalInputWrap[0].addEventListener('change', function () {
      if (this.checked) {
        conditionDiv.classList.remove('d-none');
        nonConditionDiv.classList.add('d-none');
      }
    });

    conditionalInputWrap[1].addEventListener('change', function () {
      if (this.checked) {
        conditionDiv.classList.add('d-none');
        nonConditionDiv.classList.remove('d-none');
      }
    });
  });
  return (
    <div id="card-settings-section" className="col-lg-3 d-none">
      <ul className="custom__accordian common__card__settings">
        <li className="custom__accordian__item">
          <div
            className="custom__accodian__header px-4 py-3 d-flex align-items-center justify-content-between cursor-pointer"
            onClick={AccordianClick}
          >
            <div className="d-flex align-items-center gap-2 pe-none">
              <span className="fs-13px fw-500">Report Layout</span>
            </div>
            <div className="pe-none">
              <img src="/analytics__images/plus__icon.svg" alt="" />
              <img className="d-none" src="/analytics__images/accordian__minus.svg" alt="" />
            </div>
          </div>
          <div className="custom__accodian__content px-4 py-3 pt-0 d-none">
            <div className="colour__picker__outer">
              <input type="color" className="color__picker" readOnly />
              <h4 className="fs-13px fw-normal">Background</h4>
              <div className="background__display__wrapper rounded">
                <input type="color" className="rounded-1" name="color" readOnly />
              </div>
              <h4 className="fs-13px fw-normal mt-4">Canvas Size</h4>
              <ul className="propotion__filter canvas_propotion__filter d-flex gap-2 flex-wrap">
                <li className="p-2 rounded fs-13px d-flex align-items-center justify-content-center cursor-pointer active">
                  16:9
                </li>
                <li className="p-2 rounded fs-13px d-flex align-items-center justify-content-center cursor-pointer">
                  21:9
                </li>
                <li className="p-2 rounded fs-13px d-flex align-items-center justify-content-center cursor-pointer">
                  4:3
                </li>
                <li className="p-2 rounded fs-13px d-flex align-items-center justify-content-center cursor-pointer">
                  3:2
                </li>
                <li className="p-2 rounded fs-13px d-flex align-items-center justify-content-center cursor-pointer">
                  1:1
                </li>
              </ul>
              <h4 className="fs-13px fw-normal mt-4">Display Mode</h4>
              <ul className="propotion__filter d-flex gap-2 flex-wrap">
                <li className="p-2 rounded fs-13px d-flex align-items-center justify-content-center cursor-pointer active">
                  Landscape
                </li>
                <li className="p-2 rounded fs-13px d-flex align-items-center justify-content-center cursor-pointer">
                  Portrait
                </li>
              </ul>
              <h4 className="fs-13px fw-normal mt-4">Show Grids</h4>
              <ul className="propotion__filter d-flex gap-2 flex-wrap">
                <li className="p-2 rounded fs-13px d-flex align-items-center justify-content-center cursor-pointer active">
                  Never
                </li>
                <li className="p-2 rounded fs-13px d-flex align-items-center justify-content-center cursor-pointer">
                  Show grid only on snap
                </li>
              </ul>
            </div>
          </div>
        </li>
        <li className="custom__accordian__item">
          <div
            className="custom__accodian__header px-4 py-3 d-flex align-items-center justify-content-between cursor-pointer"
            onClick={AccordianClick}
          >
            <div className="d-flex align-items-center gap-2 pe-none">
              <span className="fs-13px fw-500">Card Layout</span>
              {/* <img className="green__tick" src="/analytics__images/green-tick.svg" alt="" /> */}
            </div>
            <div className="pe-none">
              <img src="/analytics__images/plus__icon.svg" alt="" />
              <img className="d-none" src="/analytics__images/accordian__minus.svg" alt="" />
            </div>
          </div>
          <div className="custom__accodian__content px-4 py-3 pt-0 d-none">
            <h4 className="fs-13px fw-normal mt-4">Opacity</h4>
            <div className="range__wrap">
              <input
                type="range"
                min="0"
                max="100"
                className="range custom__range form-range custom-range"
                id="customRange2"
                readOnly
              />

              <input type="text" className="range__input" readOnly />
            </div>
            <div className="row background__and__text__color">
              <div className="col-sm-6 mt-3">
                <div className="card__background d-flex align-items-center gap-4">
                  <h4 className="fs-13px fw-normal m-0">Background</h4>
                  <div className="background__display__wrapper rounded">
                    <input type="color" className="rounded-1 single-color" name="color" readOnly />
                  </div>
                </div>
              </div>
              <div className="col-sm-6 mt-3">
                <div className="card__background d-flex align-items-center gap-4">
                  <h4 className="fs-13px fw-normal m-0">Text Color</h4>
                  <div className="background__display__wrapper rounded">
                    <input
                      type="color"
                      className="rounded-1"
                      name="color"
                      value="#ff0000"
                      readOnly
                    />
                  </div>
                </div>
              </div>
              <div className="col-sm-6 mt-3">
                <div className="card__background d-flex align-items-center gap-4">
                  <h4 className="fs-13px fw-normal m-0">Border Color</h4>
                  <div className="background__display__wrapper rounded">
                    <input type="color" className="rounded-1" name="color" readOnly />
                  </div>
                </div>
              </div>
            </div>
            <div className="position__radius__outer d-flex align-items-center gap-3 mt-3 flex-wrap">
              <div className="position__radius__inner">
                <Selectbox options={['All', 'All', 'All']} label="Position" />
              </div>
              <div className="position__radius__inner">
                <Selectbox options={['4', '4', '4']} label="Radius" />
              </div>
              <div className="position__radius__inner">
                <Selectbox options={['one', 'one', 'one']} label="Weight" />
              </div>
            </div>
            <h4 className="fs-13px fw-normal mt-4">Card Header</h4>
            <div className="row d-flex align-items-center">
              <div className="col-6">
                <div className="card__background d-flex align-items-center gap-4">
                  <Checkbox title="Show Title" id="title__id" />
                </div>
              </div>
              <div className="col-6">
                <div className="card__background d-flex align-items-center gap-4">
                  <h4 className="fs-13px fw-normal m-0">Title Color</h4>
                  <div className="background__display__wrapper rounded">
                    <input type="color" className="rounded-1" name="color" readOnly />
                  </div>
                </div>
              </div>
            </div>
            <h4 className="fs-13px fw-normal mt-4">Legends</h4>
            <div className="row d-flex align-items-center">
              <div className="col-sm-6">
                <div className="card__background d-flex align-items-center gap-4">
                  <Checkbox title="Show Title" id="legends__id" />
                </div>
              </div>
              <div className="col-sm-6 mt-sm-0 mt-3">
                <div className="card__background d-flex align-items-center gap-4">
                  <ul className="propotion__filter d-flex gap-2 flex-wrap">
                    <li className="p-2 rounded fs-13px d-flex align-items-center justify-content-center cursor-pointer active">
                      Top
                    </li>
                    <li className="p-2 rounded fs-13px d-flex align-items-center justify-content-center cursor-pointer">
                      Bottom
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="mt-3">
              <button className="reset__report__button rounded px-3 py-2 bg-white">
                Reset to report styling
              </button>
            </div>
            <h4 className="fs-13px fw-normal mt-4">Chart Color</h4>
            <div className="row mt-3 color__text__line__outer">
              <div className="col-sm-4">
                <div className="d-flex align-items-center gap-3">
                  <label htmlFor="">Color</label>
                  <div className="background__display__wrapper rounded">
                    <input type="color" className="rounded-1" name="color" readOnly />
                  </div>
                </div>
              </div>
              <div className="col-sm-4 mt-sm-0 mt-3">
                <div className="d-flex align-items-center gap-3">
                  <label htmlFor="">Text</label>
                  <div className="background__display__wrapper rounded">
                    <input type="color" className="rounded-1" name="color" readOnly />
                  </div>
                </div>
              </div>
              <div className="col-sm-4 mt-sm-0 mt-3">
                <div className="d-flex align-items-center gap-3">
                  <label htmlFor="">Line</label>
                  <div className="background__display__wrapper rounded">
                    <input type="color" className="rounded-1" name="color" readOnly />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </li>
        <div className="d-flex align-items-center gap-3 mt-3 ps-4 pb-4">
          <button
            className="btn bg-black fw-medium fs-14px text-white px-3 py-12px"
            id="common__report__submit__button"
          >
            Save
          </button>
          <button className="d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-3 py-12px common__report__cancel__button">
            Cancel
          </button>
        </div>
      </ul>
      <ul className="custom__accordian individual__card__settings d-none">
        <li className="custom__accordian__item px-3 pe-4 pb-4 pt-4 d-flex align-items-center justify-content-between">
          <h4 className="fs-14px fw-500 m-0">Configure Card</h4>
          <img
            className="cursor-pointer individual__card__settings__cancel"
            id="closeConfigureFilter"
            src="/analytics__images/close__icon.svg"
            alt=""
          />
        </li>
        <li className="custom__accordian__item px-3 pe-4 pb-4 pt-4">
          <label htmlFor="" className="fs-13px mb-2">
            Card Title
          </label>
          <input
            type="text"
            placeholder="Incoming Calls by Status"
            className="form-control bg-white"
            readOnly
          />
        </li>
        <li className="custom__accordian__item">
          <div className="custom__accodian__content py-3 pt-0">
            <h4 className="fs-13px fw-normal mt-4 px-4">Metrics </h4>
            <div className="mt-3 px-4">
              <div className="metric__item__outer p-3 rounded shadow-6">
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
                      readOnly
                    />
                  </div>
                  <div className="d-flex align-items-center gap-3">
                    <div className="dropdown">
                      <div
                        className="cursor-pointer"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                      >
                        {' '}
                        <img
                          className=""
                          src="/analytics__images/three__dots__horizondal.svg"
                          alt=""
                        />
                      </div>
                      <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                        <li>
                          <span className="dropdown-item metric__one__rename__button cursor-pointer">
                            Clear
                          </span>
                        </li>
                        <li>
                          <span
                            className="dropdown-item cursor-pointer"
                            id="duplicate__metricfilter__btn"
                          >
                            Duplicate
                          </span>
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
                    <img src="/analytics__images/plus-icon.svg" />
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
                      readOnly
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
                        <img src="/analytics__images/three__dots__horizondal.svg" />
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
                    <img src="/analytics__images/plus-icon.svg" />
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
                    <img src="/analytics__images/plus-icon.svg" />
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

              <span className="d-inline-flex gap-2 align-items-center text-mariner fs-12px add__metrics__button mt-3 cursor-pointer">
                <img src="/analytics__images/plus-icon.svg" />
                Metric
              </span>
            </div>
          </div>
        </li>
        <div className="px-4 py-3" style={{ borderBottom: '1px solid #c3cee9' }}>
          <h4 className="fw-500 fs-13px">Group by</h4>
          <a
            href="#"
            className="d-flex gap-2 align-items-center text-mariner fs-12px add__group__button mt-3"
          >
            <img src="/analytics__images/plus-icon.svg" />
            Group by
          </a>
          <div className="add__group__wrapper mt-3 d-none">
            <Selectbox options={['All', 'All', 'All', 'All']} />
            <a href="#" className="d-flex gap-2 align-items-center text-mariner fs-12px mt-3">
              <img src="/analytics__images/plus-icon.svg" />
              Group by
            </a>
          </div>
        </div>
        <li className="custom__accordian__item">
          <div
            className="custom__accodian__header px-4 py-3 d-flex align-items-center justify-content-between cursor-pointer"
            onClick={AccordianClick}
          >
            <div className="d-flex align-items-center gap-2 pe-none">
              <span className="fs-13px fw-500">Conditional Formatting</span>
            </div>
            <div className="pe-none">
              <img src="/analytics__images/plus__icon.svg" alt="" />
              <img className="d-none" src="/analytics__images/accordian__minus.svg" alt="" />
            </div>
          </div>
          <div className="custom__accodian__content px-4 py-3 pt-0 d-none">
            <p className="fs-13px mt-4 d-flex align-items-center justify-content-between">
              <span>Conditional Formatting</span>
              <span className="fs-normal text-blue-active cursor-pointer">Reset</span>
            </p>
            <div className="d-flex align-items-center gap-4 mt-3 conditional__filter__input__wrap position-relative">
              <div className="">
                <div className="">
                  <input
                    id="chart__color__radio__one"
                    className="gs-radio"
                    name="chart__color__radio"
                    type="radio"
                    defaultChecked
                    readOnly
                  />
                  <label
                    htmlFor="chart__color__radio__one"
                    className="radio-tick-label text-primary"
                  >
                    Metric
                  </label>
                </div>
              </div>
              <div>
                <div className="">
                  <input
                    id="chart__color__radio__two"
                    className="gs-radio"
                    name="chart__color__radio"
                    type="radio"
                    readOnly
                  />
                  <label
                    htmlFor="chart__color__radio__two"
                    className="radio-tick-label text-primary"
                  >
                    By Group
                  </label>
                </div>
              </div>
            </div>
            <div className="condition__div">
              <div className="d-flex align-items-center gap-3 mb-2 mt-3">
                <div className="value__items__wrap">Condition</div>
                <div className="value__items__wrap">Value (%)</div>
                <div className="value__items__wrap" />
                <div className="value__items__wrap" />
              </div>
              <div className="d-flex align-items-center gap-3 mb-2 conditions__ipad">
                <div className="value__items__wrap">
                  <Selectbox options={['Low', 'Low', 'Low']} />
                </div>
                <div className="value__items__wrap">
                  <input type="text" placeholder="30" className="form-control bg-white" readOnly />
                </div>
                <div className="value__items__wrap">
                  <div className="background__display__wrapper rounded">
                    <input type="color" className="rounded-1" name="color" readOnly />
                  </div>
                </div>
                <div className="value__items__wrap">
                  <img
                    className="cursor-pointer"
                    src="/analytics__images/analytic__close__icon.svg"
                    alt=""
                  />
                </div>
              </div>
              <div className="d-flex align-items-center gap-3 mb-2 conditions__ipad">
                <div className="value__items__wrap">
                  <Selectbox options={['Medium', 'Medium', 'Medium']} />
                </div>
                <div className="value__items__wrap">
                  <input type="text" placeholder="30" className="form-control bg-white" readOnly />
                </div>
                <div className="value__items__wrap">
                  <div className="background__display__wrapper rounded">
                    <input type="color" className="rounded-1" name="color" readOnly />
                  </div>
                </div>
                <div className="value__items__wrap">
                  <img
                    className="cursor-pointer"
                    src="/analytics__images/analytic__close__icon.svg"
                    alt=""
                  />
                </div>
              </div>
              <div className="d-flex align-items-center gap-3 mb-2 conditions__ipad">
                <div className="value__items__wrap">
                  <Selectbox options={['High', 'High', 'High']} />
                </div>
                <div className="value__items__wrap">
                  <input type="text" placeholder="30" className="form-control bg-white" readOnly />
                </div>
                <div className="value__items__wrap">
                  <div className="background__display__wrapper rounded">
                    <input type="color" className="rounded-1" name="color" readOnly />
                  </div>
                </div>
                <div className="value__items__wrap">
                  <img
                    className="cursor-pointer"
                    src="/analytics__images/analytic__close__icon.svg"
                    alt=""
                  />
                </div>
              </div>
              <div className="d-flex align-items-center gap-3 mb-2 added__conditions d-none conditions__ipad">
                <div className="value__items__wrap">
                  <Selectbox options={['Low', 'Low', 'Low']} />
                </div>
                <div className="value__items__wrap">
                  <input type="text" placeholder="30" className="form-control bg-white" readOnly />
                </div>
                <div className="value__items__wrap">
                  <div className="background__display__wrapper rounded">
                    <input type="color" className="rounded-1" name="color" readOnly />
                  </div>
                </div>
                <div className="value__items__wrap cursor-pointer added__condition__close">
                  <img
                    className="cursor-pointer"
                    src="/analytics__images/analytic__close__icon.svg"
                    alt=""
                  />
                </div>
              </div>
            </div>
            {/* ########################################## */}

            <div className="non__condition__div d-none">
              <div className="d-flex align-items-center gap-3 mb-2 mt-3">
                <div className="value__items__wrap">Value</div>
                <div className="value__items__wrap" />
                <div className="value__items__wrap" />
              </div>
              <div className="d-flex align-items-center gap-3 mb-2">
                <div className="value__items__wrap">
                  <Selectbox options={['Low', 'Low', 'Low']} />
                </div>
                <div className="value__items__wrap">
                  <div className="background__display__wrapper rounded">
                    <input type="color" className="rounded-1" name="color" readOnly />
                  </div>
                </div>
                <div className="value__items__wrap">
                  <img
                    className="cursor-pointer"
                    src="/analytics__images/analytic__close__icon.svg"
                    alt=""
                  />
                </div>
              </div>
              <div className="d-flex align-items-center gap-3 mb-2">
                <div className="value__items__wrap">
                  <Selectbox options={['Medium', 'Medium', 'Medium']} />
                </div>
                <div className="value__items__wrap">
                  <div className="background__display__wrapper rounded">
                    <input type="color" className="rounded-1" name="color" readOnly />
                  </div>
                </div>
                <div className="value__items__wrap">
                  <img
                    className="cursor-pointer"
                    src="/analytics__images/analytic__close__icon.svg"
                    alt=""
                  />
                </div>
              </div>
              <div className="d-flex align-items-center gap-3 mb-2">
                <div className="value__items__wrap">
                  <Selectbox options={['High', 'High', 'High']} />
                </div>
                <div className="value__items__wrap">
                  <div className="background__display__wrapper rounded">
                    <input type="color" className="rounded-1" name="color" readOnly />
                  </div>
                </div>
                <div className="value__items__wrap">
                  <img
                    className="cursor-pointer"
                    src="/analytics__images/analytic__close__icon.svg"
                    alt=""
                  />
                </div>
              </div>
            </div>

            {/* ########################################## */}
            <div className="d-inline-flex gap-2 align-items-center mt-2 cursor-pointer pt-3 add__condition">
              <img src="/analytics__images/blue__add__icon.svg" alt="" />
              <span className="fs-12px color-blue-active">Add Condition</span>
            </div>
          </div>
        </li>
        <div className="d-flex align-items-center gap-3 mt-3 ps-3 pb-3">
          <button
            className="btn bg-black fw-medium fs-14px text-white px-3 py-12px"
            id="individual__report__submit__button"
          >
            Save
          </button>
          <button className="d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-3 py-12px individual__card__settings__cancel">
            Cancel
          </button>
        </div>
      </ul>
    </div>
  );
}

export default CardSettings;
