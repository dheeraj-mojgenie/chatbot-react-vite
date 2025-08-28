import React, { useEffect, useState } from 'react';

function ActivatePlanModal({ show, onClose, isLoading, planName, onActionKey }) {
  const [conforrm, setConform] = useState('');
  useEffect(() => {
    if (!show) {
      setConform('');
    }
  }, [show]);

  if (show) {
    return (
      <>
        <div
          className="modal fade show"
          id="activate__plan__modal"
          tabIndex="-1"
          aria-labelledby="exampleModalLabel"
          aria-hidden="true"
          style={{ display: 'block' }}
        >
          <div className="modal-dialog">
            <div className="modal-content border-0" style={{ maxWidth: '472px', width: '100%' }}>
              <div className="modal-body p-23px shadow-7">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div>
                    <h4 className="fs-16px fw-500 m-0">Activate Plan</h4>
                  </div>
                  <div>
                    <button
                      type="button"
                      className="btn-close"
                      data-bs-dismiss="modal"
                      aria-label="Close"
                      onClick={onClose}
                    />
                  </div>
                </div>
                <p className="fs-13px my-4">
                  This action will activate the selected subscription plan{' '}
                  <span className="fw-medium">{planName}</span>.
                </p>
                <div
                  className="rounded p-12px mb-4 d-flex align-items-start gap-3"
                  style={{ backgroundColor: '#F9F1DB' }}
                >
                  <div>
                    <img src="/assets/info__round__brown.svg" alt="" />
                  </div>
                  <div>
                    <p className="fs-13px m-0" style={{ color: '#6A4600' }}>
                      Once activate the plan, It will be available to the customer.
                    </p>
                  </div>
                </div>
                <div className="mb-4">
                  <label className="fs-13px mb-2" htmlFor="">
                    To confirm this action please type <span className="fw-medium">“Activate”</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Type “Activate”"
                    className="form-control bg-white"
                    value={conforrm}
                    onChange={(e) => {
                      setConform(e.target?.value);
                    }}
                  />
                </div>
                <div className="d-flex align-items-center gap-3">
                  <button
                    type="button"
                    className="button__black__large px-3 fs-13px d-inline-block d-flex align-items-center justify-content-center text-white"
                    onMouseDown={onActionKey}
                    disabled={conforrm?.toLowerCase() !== 'activate'}
                  >
                    {isLoading ? 'Activating...' : 'Activate'}
                  </button>
                  <button
                    type="button"
                    className="button__white__large px-3 fs-13px d-inline-block d-flex align-items-center justify-content-center"
                    data-bs-dismiss="modal"
                    onClick={onClose}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="modal-backdrop fade show" />
      </>
    );
  }
  return null;
}

export default ActivatePlanModal;
