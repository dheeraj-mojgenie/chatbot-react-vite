import React, { useState } from 'react';
import WidgetCallerList from './WidgetCallerList';

function CallWidget({ showModal, title, onCancel, detailsHandler }) {
  const widgetStyle = {
    maxWidth: '349px',
    width: '100%',
    background: '#281B41',
    position: 'fixed',
    bottom: '92px',
    right: '40px',
    zIndex: '1',
  };

  const [showList, setShowList] = useState(false);

  return (
    <div className={`rounded-3 caller-widget ${showModal ? '' : 'd-none'}`} style={widgetStyle}>
      <div
        className="d-flex align-items-center justify-content-between py-3 px-4"
        style={{ borderBottom: '1px solid #FFFFFF0D' }}
      >
        <p className="m-0" style={{ color: '#FFFFFFA8' }}>
          {title}
        </p>
        <div className="d-flex align-items-center gap-3">
          <span className="text-white fs-13px">4 of 20</span>
          <div
            className="rounded d-flex align-items-center justify-content-center cursor-pointer"
            style={{ width: '25px', height: '25px', background: '#412F64' }}
            onClick={(e) => {
              e.preventDefault();
              setShowList(!showList);
            }}
          >
            <img
              src="/assets/CaretDown.svg"
              alt=""
              className={`widget-toggle  ${showList ? 'active' : ''}`}
            />
          </div>
        </div>
      </div>
      <div>
        <WidgetCallerList show={showList} />
      </div>
      <div className={`px-4 py-3 pb-4 caller-list-bottom ${showList ? 'active' : ''}`}>
        <div className="d-flex">
          <div style={{ flexBasis: '40px' }}>
            <div>
              <img src="/campaign/widget-dp.svg" alt="" />
            </div>
          </div>
          <div style={{ flexBasis: 'calc(100% - 40px)' }}>
            <div className="d-flex align-items-center justify-content-between ps-3">
              <p className="fs-14px fw-500 text-white mt-0 mb-2">Ivana Withew</p>
              <img
                src="/campaign/widget-info.svg"
                alt=""
                className="cursor-pointer widget-info"
                onClick={detailsHandler}
              />
            </div>
            <div className="d-flex align-items-center justify-content-between ps-3">
              <p className="fs-14px text-white mt-0 mb-2">+91 9834527645</p>
            </div>
            <div className="d-flex align-items-center justify-content-between ps-3">
              <div className="d-flex align-items-center gap-4">
                <p className="fs-14px m-0" style={{ color: '#FFFFFFA8' }}>
                  Connecting
                </p>
                <div>
                  <div className="snippet" data-title="dot-flashing">
                    <div className="stage">
                      <div className="dot-flashing" />
                    </div>
                  </div>
                </div>
              </div>
              <p className="m-0 fs-14px" style={{ color: '#FFFFFFA8' }}>
                4 of 20
              </p>
            </div>
          </div>
        </div>
      </div>
      <img src="/assets/close.svg" alt="" onClick={onCancel} />
    </div>
  );
}

export default CallWidget;
