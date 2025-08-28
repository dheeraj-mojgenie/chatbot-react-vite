import React from 'react';
import moment from 'moment';

function DidPlanDetails({ show, onClose, planDetails }) {
  return (
    <>
      <div
        className={`offcanvas offcanvas-end ${show ? 'show' : 'hiding'}`}
        tabIndex="-1"
        id="offcanvasViewDetails"
        aria-labelledby="offcanvasViewDetailsLabel"
        style={show ? { display: 'block' } : {}}
      >
        <div className="offcanvas-header offcanvas-header-title p-23px pb-10px justify-content-between align-items-start">
          <div>
            <p className="fs-14px text-primary fw-medium mb-0">Plan details </p>
            <p className="mb-0">
              <span className="text-secondary">{planDetails?.plan_name}</span>
            </p>
          </div>
          <div>
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={(e) => {
                e.preventDefault();
                onClose();
              }}
            />
          </div>
        </div>
        <div className="offcanvas-body p-23px pt-0px">
          <div className="scroll-canvas scroll-custom pe-3 ps-1">
            <div className="bg-white rounded shadow-6 p-3">
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Number</p>
                <p className="text-primary mb-0">{planDetails?.number}</p>
              </div>

              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">MRC</p>
                <p className="text-primary mb-0">{planDetails?.monthly_recurring_cost}</p>
              </div>
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Channels</p>
                <p className="text-primary mb-0">{planDetails?.number_plan_id}</p>
              </div>
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Country</p>
                <p className="text-primary mb-0">{planDetails?.country_id}</p>
              </div>
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">State</p>
                <p className="text-primary mb-0">{planDetails?.state_id}</p>
              </div>
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">City</p>
                <p className="text-primary mb-0">{planDetails?.city_id}</p>
              </div>
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Date</p>
                <p className="text-primary mb-0">
                  {moment(planDetails?.created_at)?.format('DD-MM-YYYY')}
                </p>
              </div>

              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Status</p>
                <p className="text-primary mb-0">
                  {planDetails?.status === 'assigned' ? (
                    <>
                      Assigned (Assigned to: <span className="fw-medium">John Doe</span>)
                    </>
                  ) : (
                    'Unassigned'
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {show && <div className="offcanvas-backdrop fade show" />}
    </>
  );
}

export default DidPlanDetails;
