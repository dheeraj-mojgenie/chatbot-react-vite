import React from 'react';
import { Tooltip } from 'react-tooltip';
import CheckboxSlider from '../../../common/components/forms/CheckboxSlider';

function PaymentMode({ name, path, isEnabled, setShow }) {
  return (
    <div className="row justify-content-between border-transparent bg-white align-items-center p-2 p-lg-2 p-sm-2 py-2 py-lg-2 rounded mb-2 shadow-1 roles-box  mx-0 flex-wrap border">
      <div className="d-flex gap-3 gap-sm-2 gap-lg-3 align-items-center roles-list col-9 col-sm-6 col-md-3 col-lg-4">
        <div className="d-flex gap-3">
          <a
            onClick={(e) => {
              e.preventDefault();
              setShow({
                isVisible: true,
                type: 'payment-mode-offcanvas',
              });
            }}
            href="/#"
            className="d-flex text-primary align-items-center justify-content-center fw-500"
          >
            <div className="payment-icons d-flex align-items-center">
              <img className="pe-2" src={path} alt="plans" />
            </div>
            {name}
          </a>
        </div>
      </div>

      <div className="col-lg-1 col-sm-1 col-1 col-md-3 ">
        <div className="d-flex float-end align-items-center px-lg-0 px-sm-3 justify-content-start justify-content-md-end gap-3 gap-md-3 gap-lg-3 gap-sm-3 py-lg-2 py-sm-2">
          <div
            role="button"
            data-bs-placement="top"
            data-bs-trigger="hover"
            data-bs-original-title="Enable/Disable"
            data-tooltip-id="tooltip-enable-disable "
          >
            <CheckboxSlider checked={isEnabled} />
            <Tooltip id="tooltip-enable-disable " content="Enable/Disable" place="top" />
          </div>

          <div className="d-flex gap-3">
            <div className="dropdown">
              <a href="/#" className="" data-bs-toggle="dropdown" aria-expanded="false">
                <img src="/assets/vertical-dot.svg" alt="" />
              </a>
              <ul className="dropdown-menu dropdown-menu-group p-2">
                <li>
                  <a
                    href="/#"
                    className="dropdown-item py-2 px-3"
                    onClick={(e) => {
                      e.preventDefault();
                      setShow({
                        isVisible: true,
                        type: isEnabled ? 'disable-payemnt-mode' : 'enable-payemnt-mode',
                        key: `${isEnabled ? 'Disable' : 'Enable'}`,
                        payementMode: name,
                      });
                    }}
                  >
                    {isEnabled ? 'Disable' : 'Enable'}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PaymentMode;
