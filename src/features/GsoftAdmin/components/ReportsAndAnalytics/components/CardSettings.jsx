/* eslint-disable no-unused-vars */
/* eslint-disable func-names */
/* eslint-disable no-shadow */
/* eslint-disable react/no-this-in-sfc */
import React, { useEffect } from 'react';
import ReportEdit from './ReportEdit';
import CardTab from './CardTab';
import Selectbox from '../../Common/Selectbox';
import '../../../../../styles/scss/pages/analytics-dashboard/card-dettings-filter.scss';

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
    const filterItem = document.querySelectorAll('.propotion__filter a');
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
    <div id="card-settings-section" className="col-lg-4 d-none">
      <ul className="custom__accordian common__card__settings d-none" />
      <ul className="custom__accordian individual__card__settings d-none">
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
                  <input type="text" placeholder="30" className="form-control bg-white" />
                </div>
                <div className="value__items__wrap">
                  <div className="background__display__wrapper rounded">
                    <input type="color" className="rounded-1" name="color" />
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
                  <input type="text" placeholder="30" className="form-control bg-white" />
                </div>
                <div className="value__items__wrap">
                  <div className="background__display__wrapper rounded">
                    <input type="color" className="rounded-1" name="color" />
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
                  <input type="text" placeholder="30" className="form-control bg-white" />
                </div>
                <div className="value__items__wrap">
                  <div className="background__display__wrapper rounded">
                    <input type="color" className="rounded-1" name="color" />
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
                  <input type="text" placeholder="30" className="form-control bg-white" />
                </div>
                <div className="value__items__wrap">
                  <div className="background__display__wrapper rounded">
                    <input type="color" className="rounded-1" name="color" />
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
                    <input type="color" className="rounded-1" name="color" />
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
                    <input type="color" className="rounded-1" name="color" />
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
                    <input type="color" className="rounded-1" name="color" />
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
            type="button"
            className="btn bg-black fw-medium fs-14px text-white px-3 py-12px"
            id="individual__report__submit__button"
          >
            Save
          </button>
          <button
            type="button"
            className="d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-3 py-12px individual__card__settings__cancel"
          >
            Cancel
          </button>
        </div>
      </ul>

      <div className="report__edit_outer">
        <ReportEdit />
      </div>
      <div className="card__tab_wrapper card__edit__content d-none card__edit__single__content">
        <CardTab />
      </div>
    </div>
  );
}

export default CardSettings;
