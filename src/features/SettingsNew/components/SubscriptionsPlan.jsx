import React from 'react';
import { Tooltip } from 'react-tooltip';
import CheckboxSlider from '../../../common/components/forms/CheckboxSlider';

function SubscriptionsPlan({ id, name, amount, min, isEnabled, setShow }) {
  return (
    <div className="row justify-content-between border-transparent bg-white align-items-center p-2 p-lg-2 p-sm-2 py-2 py-lg-1 rounded mb-2 shadow-1 roles-box  mx-0 flex-wrap border">
      <div className="d-flex gap-3 gap-sm-2 gap-lg-3 align-items-center roles-list col-12 col-sm-6 col-md-3 col-lg-4   mb-3 mb-md-0">
        <div className="d-flex ">
          <a
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasPlan"
            href="/#"
            className="d-flex text-primary align-items-center justify-content-center fw-500"
          >
            <img className="pe-2" src="/assets/plans.svg" alt="plans" />
            {name}
          </a>
        </div>
      </div>

      <div className="col-12 col-sm-6 col-md-3 col-lg-4  mb-md-0 mb-3 ps-5 ps-md-1">
        <p className="mb-0 fw-medium">
          {amount} <span className="text-secondary fw-normal">/month</span>
        </p>
      </div>

      <div className="col-lg-3 col-8 col-sm-8 col-md-3 use-campaign-btn ps-5 ps-md-0">
        <p className="mb-0 fw-medium">
          {min} <span className="text-secondary fw-normal">minutes free</span>
        </p>
      </div>

      <div className="col-lg-1 col-sm-1 col-1 col-md-3 ">
        <div className="d-flex float-end align-items-center px-lg-0 px-sm-3 justify-content-start justify-content-md-end gap-3 gap-md-3 gap-lg-3 gap-sm-3 py-lg-3 py-sm-2">
          <div
            role="button"
            data-bs-toggle="tooltip"
            data-bs-placement="top"
            data-bs-trigger="hover"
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
                        type: isEnabled ? 'disable-subscription-plan' : 'enable-subscription-plan',
                        key: `${isEnabled ? 'Disable' : 'Enable'}`,
                        planName: name,
                      });
                    }}
                  >
                    {isEnabled ? 'Disable Plan' : 'Enable Plan'}
                  </a>
                </li>
                <li>
                  <a
                    href={`edit-plan/${id}`}
                    className="dropdown-item py-2 px-3"
                    onClick={(e) => {
                      e.preventDefault();
                    }}
                  >
                    Edit Plan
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

export default SubscriptionsPlan;
