/* eslint-disable react/destructuring-assignment */
import React, { useState } from 'react';
import Selectbox from '../../Common/Selectbox';

function Advanced(props) {
  const [valueInput1, setValueInput1] = useState('00');
  const [valueInput2, setValueInput2] = useState('00');
  const [colorInput1, setColorInput1] = useState('#000000');
  const [colorInput2, setColorInput2] = useState('#000000');

  return (
    <div>
      <h4 className="fs-13px fw-500 mb-3 pt-4 px-3">Conditional Formatting</h4>
      <div className="container-fluid">
        <div className="row px-3">
          <div className="col-lg-6 ps-lg-0">
            <div>
              <p className="text-secondary fw-500 condition__label">Legend</p>
              <div className="row">
                <div className="col-lg-7">
                  <div>
                    <Selectbox options={['Answered', 'Bounced']} />
                  </div>
                </div>
                <div className="col-lg-5 mt-lg-0 mt-3">
                  <div>
                    <Selectbox options={['=', '>', '<', '>=', '<=']} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-3">
            <p className="text-secondary fw-500 condition__label">Value</p>
            <div>
              <input
                type="text"
                className="form-control bg-white"
                value={valueInput1}
                onChange={(e) => setValueInput1(e.target.value)}
              />
            </div>
          </div>
          <div className="col-lg-3 mt-lg-0 mt-3">
            <p className="text-secondary fw-500 condition__label no__after">Color</p>
            <div className="d-flex gap-3 align-items-center" style={{ paddingTop: '6px' }}>
              <div className="background__display__wrapper rounded">
                <input
                  type="color"
                  className="rounded-1"
                  name="color"
                  value={colorInput1}
                  onChange={(e) => setColorInput1(e.target.value)}
                />
              </div>
              <img
                className="cursor-pointer remove__btn"
                src="/analytics__images/minus__circle__red.svg"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>

      <div className="row px-4 mt-3 added__condition__formating d-none">
        <div className="col-lg-6 ps-lg-0">
          <div>
            <div className="row">
              <div className="col-lg-7">
                <div>
                  <Selectbox options={['Answered', 'Bounced']} />
                </div>
              </div>
              <div className="col-lg-5 mt-lg-0 mt-3">
                <div>
                  <Selectbox options={['=', '>', '<', '>=', '<=']} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-3 mt-lg-0 mt-3">
          <div>
            <input
              type="text"
              className="form-control bg-white"
              value={valueInput2}
              onChange={(e) => setValueInput2(e.target.value)}
            />
          </div>
        </div>
        <div className="col-lg-3 mt-lg-0 mt-3">
          <div className="d-flex gap-3 align-items-center" style={{ paddingTop: '6px' }}>
            <div className="background__display__wrapper rounded">
              <input
                type="color"
                className="rounded-1"
                name="color"
                value={colorInput2}
                onChange={(e) => setColorInput2(e.target.value)}
              />
            </div>
            <img
              className="cursor-pointer remove__conditional__formating__btn remove__btn"
              src="/analytics__images/minus__circle__red.svg"
              alt=""
            />
          </div>
        </div>
      </div>
      <div className="d-inline-flex gap-2 align-items-center mt-3 mb-3 cursor-pointer px-3 add__condition__formating">
        <img src="/analytics__images/blue__add__icon.svg" alt="" />
        <span className="fs-12px color-blue-active">Add Condition</span>
      </div>
      <div className="d-flex px-3 gap-3 pt-3 report__edit__footer pb-3">
        <button
          type="button"
          className={`btn bg-black fw-normal fs-13px text-white px-3 ${props.cancelClass}`}
          id="advanced__save"
        >
          Apply
        </button>
        <button
          type="button"
          className={`d-flex align-items-center fs-13px justify-content-center btn  btn-outline-dark border fw-normal border-gray-blue px-3 card__edit__content__hide__btn ${props.cancelClass}`}
        >
          Cancel
        </button>
        <button
          type="button"
          className="d-flex align-items-center fs-13px justify-content-center btn  btn-outline-dark border fw-normal border-gray-blue px-3 remove__conditional__formating__btn"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Advanced;
