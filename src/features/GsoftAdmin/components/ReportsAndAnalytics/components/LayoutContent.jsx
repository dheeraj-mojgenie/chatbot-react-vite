/* eslint-disable react/destructuring-assignment */
import React, { useState } from 'react';
import Checkbox from '../../Common/Checkbox';

function LayoutContent(props) {
  const [backgroundColor, setBackgroundColor] = useState('#ffffff');
  const [textColor, setTextColor] = useState('#ff0000');
  const [borderColor, setBorderColor] = useState('#000000');
  const [lineColor, setLineColor] = useState('#000000');
  const [opacity, setOpacity] = useState(50);
  const [opacityText, setOpacityText] = useState('50');
  const [titleTextColor, setTitleTextColor] = useState('#000000');
  const [answeredColor, setAnsweredColor] = useState('#00ff00');
  const [bouncedColor, setBouncedColor] = useState('#ff0000');

  return (
    <div>
      <div className="custom__accodian__content py-3 pt-0 container-fluid">
        <div className="row background__and__text__color px-3 pt-4">
          <div className="col-sm-6 mb-3 p-0">
            <div className="card__background d-flex align-items-center gap-4">
              <h4 className="fs-13px fw-normal m-0">Background</h4>
              <div className="background__display__wrapper rounded">
                <input
                  type="color"
                  className="rounded-1 single-color"
                  name="color"
                  value={backgroundColor}
                  onChange={(e) => setBackgroundColor(e.target.value)}
                />
              </div>
            </div>
          </div>
          <div className="col-sm-6 mb-3 p-0">
            <div className="card__background d-flex align-items-center gap-4">
              <h4 className="fs-13px fw-normal m-0">Text Color</h4>
              <div className="background__display__wrapper rounded">
                <input
                  type="color"
                  className="rounded-1"
                  name="color"
                  value={textColor}
                  onChange={(e) => setTextColor(e.target.value)}
                />
              </div>
            </div>
          </div>
          <div className="col-sm-6 mb-3 p-0">
            <div className="card__background d-flex align-items-center gap-4">
              <h4 className="fs-13px fw-normal m-0">Border Color</h4>
              <div className="background__display__wrapper rounded">
                <input
                  type="color"
                  className="rounded-1"
                  name="color"
                  value={titleTextColor}
                  onChange={(e) => setTitleTextColor(e.target.value)}
                />
              </div>
            </div>
          </div>
          <div className="col-sm-6 mb-3 p-0">
            <div className="card__background d-flex align-items-center gap-4">
              <h4 className="fs-13px fw-normal m-0">Line Color</h4>
              <div className="background__display__wrapper rounded">
                <input
                  type="color"
                  className="rounded-1"
                  name="color"
                  value={lineColor}
                  onChange={(e) => setLineColor(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="mb-3">
          <div className="row px-3">
            <div className="col-10 p-0">
              <h4 className="fs-13px fw-normal mt-4 mb-0">Opacity</h4>
              <div className="range__wrap">
                <input
                  type="range"
                  min="0"
                  max="100"
                  className="range custom__range form-range custom-range"
                  id="customRange2"
                  value={opacity}
                  onChange={(e) => {
                    setOpacity(e.target.value);
                    setOpacityText(e.target.value);
                  }}
                />
                <input
                  type="text"
                  className="range__input"
                  value={opacityText}
                  onChange={(e) => {
                    setOpacityText(e.target.value);
                    setOpacity(e.target.value);
                  }}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="row d-flex align-items-center px-3 show__title__legent">
          <div className="col-xl-6 p-0">
            <div className="card__background d-flex align-items-center gap-4">
              <Checkbox title="Show Title" id="title__id" />
            </div>
          </div>
          <div className="col-xl-6 mt-xl-0 mt-3 p-0">
            <div className="card__background d-flex align-items-center gap-4">
              <h4 className="fs-13px fw-normal m-0">Text Color</h4>
              <div className="background__display__wrapper rounded">
                <input type="color" className="rounded-1" name="color" />
              </div>
            </div>
          </div>
        </div>
        <div className="row d-flex align-items-center mt-3 px-3 show__title__legent">
          <div className="col-xl-6 p-0">
            <div className="card__background d-flex align-items-center gap-4">
              <Checkbox title="Show Legends" id="legends__id" />
            </div>
          </div>
          <div className="col-xl-6 p-0 mt-xl-0 mt-3">
            <div className="card__background d-flex align-items-center gap-4">
              <h4 className="fs-13px fw-normal m-0">Position</h4>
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

        <div className="legent__outer py-3 mt-3 px-3 row">
          <h4 className="fs-13px fw-500 px-0">Legend Color</h4>
          <div className="row mt-3 color__text__line__outer px-0">
            <div className="col-lg-6">
              <div className="d-flex align-items-center gap-3">
                <label htmlFor="">Answered</label>
                <div className="background__display__wrapper rounded">
                  <input
                    type="color"
                    className="rounded-1"
                    name="color"
                    value={answeredColor}
                    onChange={(e) => setAnsweredColor(e.target.value)}
                  />
                </div>
              </div>
            </div>
            <div className="col-lg-6 mt-xl-0 mt-3">
              <div className="d-flex align-items-center gap-3">
                <label htmlFor="">Bounced</label>
                <div className="background__display__wrapper rounded">
                  <input
                    type="color"
                    className="rounded-1"
                    name="color"
                    value={bouncedColor}
                    onChange={(e) => setBouncedColor(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="d-flex px-3 gap-3 pb-3">
        <button
          type="button"
          className={`btn bg-black fw-normal fs-13px text-white px-3 ${props.cancelClass}`}
          id="layout__save"
        >
          Apply
        </button>
        <button
          type="button"
          className={`d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-normal border-gray-blue px-3 card__edit__content__hide__btn fs-13px ${props.cancelClass}`}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default LayoutContent;
