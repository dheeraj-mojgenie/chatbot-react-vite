import moment from 'moment';
import React from 'react';

function PlanDetails({ show, onClose, planDetails, carrierPlanName }) {
  return (
    <>
      <div
        className={`offcanvas offcanvas-end ${show ? 'showing' : 'hiding'}`}
        tabIndex="-1"
        id="offcanvasViewDetails"
        aria-labelledby="offcanvasViewDetailsLabel"
      >
        <div className="offcanvas-header offcanvas-header-title p-23px pb-10px justify-content-between align-items-start">
          <div>
            <p className="fs-14px text-primary fw-medium mb-0">Plan details </p>
            <p className="mb-0">
              <span className="text-secondary">{carrierPlanName}</span>
            </p>
          </div>
          <div>
            <button type="button" className="btn-close" aria-label="Close" onClick={onClose} />
          </div>
        </div>
        <div className="offcanvas-body p-23px pt-0px">
          <div className="scroll-canvas scroll-custom pe-3 ps-1">
            <div className="bg-white rounded shadow-6 p-3">
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Area Code</p>
                <p className="text-primary mb-0">{planDetails?.area_code || '---'}</p>
              </div>
              <hr />
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Buy Rate</p>
                <p className="text-primary mb-0">
                  {planDetails?.buy_rate?.attributes?.rate || '---'}
                </p>
              </div>
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Start/Next Pulse(S)</p>
                <p className="text-primary mb-0">
                  {`${planDetails?.buy_rate?.attributes?.start_pulse} / ${planDetails?.buy_rate?.attributes?.next_pulse}` ||
                    '---'}
                </p>
              </div>
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Effective On</p>
                <p className="text-primary mb-0">
                  {moment(planDetails?.buy_rate?.attributes?.effective_on).format(
                    'DD/MM/YYYY hh:mm A'
                  ) || '---'}
                </p>
              </div>
              <hr />
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Sell Rate</p>
                <p className="text-primary mb-0">
                  {planDetails?.sell_rate?.attributes?.rate || '---'}
                </p>
              </div>
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Start/Next Pulse(S)</p>
                <p className="text-primary mb-0">
                  {`${planDetails?.sell_rate?.attributes?.start_pulse} / ${planDetails?.buy_rate?.attributes?.next_pulse}` ||
                    '---'}
                </p>
              </div>
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Effective On</p>
                <p className="text-primary mb-0">
                  {moment(planDetails?.sell_rate?.attributes?.effective_on).format(
                    'DD/MM/YYYY hh:mm A'
                  ) || '---'}
                </p>
              </div>
              <hr />
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Country</p>
                <p className="text-primary mb-0">{planDetails?.country_id || '---'}</p>
              </div>
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">State</p>
                <p className="text-primary mb-0">{planDetails?.state_id || '---'}</p>
              </div>
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">City</p>
                <p className="text-primary mb-0">{planDetails?.city_id || '---'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {show && <div className="offcanvas-backdrop fade show" />}
    </>
  );
}

export default PlanDetails;
