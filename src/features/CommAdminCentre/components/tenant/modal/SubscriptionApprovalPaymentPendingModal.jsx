import React from 'react';
import { Link } from 'react-router-dom';

function SubscriptionApprovalPaymentPendingModal({ isVisible, onClose }) {
  return (
    <>
      <div
        className={`modal fade ${isVisible ? 'show' : ''}`}
        id="approve-payment-modal"
        style={{ display: isVisible ? 'block' : 'none' }}
      >
        <div className="modal-dialog">
          <div className="modal-content border-0 shadow-1">
            <div className="modal-body p-23px">
              <div className="d-flex justify-content-end">
                <button type="button" className="btn-close" onClick={onClose} />
              </div>
              <div className="text-center">
                <img src="/tenant/tick-green-bg.svg" alt="" />
              </div>
              <h4 className="fa-18px fw-500 text-center my-3">Payment Approved.</h4>
              <p className="fs-13px text-secondary m-0 text-center">
                New Plan (Growth) will be activate for the tenant Starstruck Solutions immediately.
              </p>
              <div className="text-center mt-3">
                <Link
                  to="/comm-admin-centre/tenant#subscription-approval"
                  className="button__black"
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

export default SubscriptionApprovalPaymentPendingModal;
