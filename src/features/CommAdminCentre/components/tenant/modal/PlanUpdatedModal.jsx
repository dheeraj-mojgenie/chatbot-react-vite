import React from 'react';
import { Link } from 'react-router-dom';

function PlanUpdatedModal({ isVisible, onClose, planId }) {
  return (
    <>
      <div
        className={`modal fade ${isVisible ? 'show' : ''}`}
        id="planUpdateModal"
        style={{ display: isVisible ? 'block' : 'none' }}
      >
        <div className="modal-dialog">
          <div className="modal-content border-0 shadow-1">
            <div className="modal-body p-23px">
              <div className="d-flex justify-content-end">
                <button type="button" className="btn-close" onClick={onClose} />
              </div>
              <div className="text-center">
                <img src="/tenant/plan-updated.svg" alt="" />
                <p className="mb-0 mt-3 fs-18px fw-bolder mb-3">Plan Updated!</p>
                <p className="fs-13px mb-3">
                  Subscription plan for the user <span className="fw-500">001-000131</span> has been
                  upgraded to <span className="fw-500">Growth plan</span>.{' '}
                </p>

                <p className="fs-13px mb-3">
                  Existing plan will be stop and the new plan will be start by{' '}
                  <span className="fw-500">1/11/2024</span>.
                </p>

                <p className="fs-13px">
                  Customer will get an email with the invoice. Once payment done the existing plan
                  will be stop and the new plan will be activated.
                </p>
              </div>

              <div className="modal-footer d-flex justify-content-center align-items-center border-0 p-0 mt-4">
                <Link
                  to={`/comm-admin-centre/tenant-details/${planId}`}
                  type="button"
                  className="btn bg-black d-flex align-items-center text-white  px-4 py-12px"
                >
                  Done
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show" style={{ display: isVisible ? 'block' : 'none' }} />
    </>
  );
}

export default PlanUpdatedModal;
