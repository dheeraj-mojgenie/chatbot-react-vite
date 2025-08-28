import React, { useState } from 'react';

function DeleteCouponModal({ show, onClose, isLoading, onActionKey }) {
  const [key, setKey] = useState('');
  const handleClose = () => {
    setKey('');
    onClose();
  };
  return (
    <>
      <div className={`modal fade ${show && 'show'}`} style={{ display: show ? 'block' : 'none' }}>
        <div className="modal-dialog" style={{ maxWidth: '509px' }}>
          <div className="modal-content border-0 shadow-1 ">
            <div className="modal-body p-23px">
              <div className="d-flex align-items-top justify-content-between">
                <div>
                  <h4 className="fs-16px fw-500 m-0">Delete Coupon</h4>
                </div>
                <div>
                  <button type="button" className="btn-close" onClick={handleClose} />
                </div>
              </div>
              <p className="fs-13px my-4">
                This action will delete the selected coupon{' '}
                <span className="fw-medium">Flat 10% Off</span> from the system.
              </p>
              <div
                className="rounded p-12px mb-4 d-flex align-items-start gap-3"
                style={{ backgroundColor: '#F9F1DB' }}
              >
                <div>
                  <img src="/sub-and-billing/info__round__brown.svg" alt="" />
                </div>
                <div>
                  <p className="fs-13px m-0" style={{ color: '#6A4600' }}>
                    Once delete the details.{' '}
                  </p>
                </div>
              </div>
              <p className="fs-13px fw-400 m-0">To confirm this action please type “Delete”</p>
              <div className="mt-2 mb-4">
                <textarea
                  name="key"
                  placeholder="Enter reason"
                  className="form-control bg-white"
                  style={{ height: '80px' }}
                  onChange={(e) => {
                    setKey(e.target.value);
                  }}
                  value={key}
                />
              </div>
              <div>
                <div className="d-flex align-items-center gap-3">
                  <button
                    type="button"
                    className="btn bg-black text-white px-4 py-12px"
                    disabled={key.toLowerCase() !== 'delete' || isLoading}
                    onClick={onActionKey}
                  >
                    {isLoading ? 'Deleting...' : 'Delete'}
                  </button>
                  <button type="button" className="button__white" onClick={handleClose}>
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {show && <div className="modal-backdrop fade show" />}
    </>
  );
}

export default DeleteCouponModal;
