import React from 'react';

function EnableCreditPackModal({ show, onClose, isLoading, planName, onActionKey }) {
  if (show) {
    return (
      <>
        <div
          className="modal fade show"
          id="enable__credit__pack"
          tabIndex="-1"
          aria-labelledby="exampleModalLabel"
          aria-hidden="true"
          style={{ display: 'block' }}
        >
          <div className="modal-dialog">
            <div className="modal-content border-0">
              <div className="modal-body p-4">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div>
                    <h4 className="fs-16px fw-500 m-0">Enable Credit Pack</h4>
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
                  This action will enable the credit pack of{' '}
                  <span className="fw-500">{planName}</span> from the list.
                </p>
                <div
                  className="rounded p-4 mb-4 d-flex align-items-center gap-4"
                  style={{ backgroundColor: '#E9F1FE' }}
                >
                  <div>
                    <img src="/assets/info__round__blue.svg" alt="" />
                  </div>
                  <div>
                    <p className="fs-13px m-0" style={{ color: '#2D50C8' }}>
                      Once enable the credit pack, It will be accessible to the customers.
                    </p>
                  </div>
                </div>
                <div className="d-flex align-items-center gap-3">
                  <button
                    type="button"
                    className="btn bg-black fw-medium fs-13px text-white px-3"
                    onMouseDown={onActionKey}
                    disabled={isLoading}
                  >
                    {isLoading ? 'Enabling...' : 'Enable'}
                  </button>
                  <button
                    type="button"
                    className="fs-13px d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-3"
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

export default EnableCreditPackModal;
