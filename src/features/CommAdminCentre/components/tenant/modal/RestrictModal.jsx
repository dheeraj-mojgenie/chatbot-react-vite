import React, { useState } from 'react';

function RestrictModal({ isVisible, onClose, isLoading, actionKey, title }) {
  const [confirmationText, setConfirmationText] = useState('');
  const handleDeactivate = () => {
    if (confirmationText.toLocaleLowerCase() !== '') {
      setConfirmationText('');
      actionKey(confirmationText);
    }
  };
  return (
    <>
      <div
        className={`modal fade ${isVisible ? 'show' : ''}`}
        id="RestrictModal"
        tabIndex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
        style={{ display: isVisible ? 'block' : 'none' }}
      >
        <div className="modal-dialog" style={{ maxWidth: '509px' }}>
          <div className="modal-content border-0 shadow-1 ">
            <div className="modal-body p-23px">
              <div className="d-flex align-items-top justify-content-between">
                <div>
                  <h4 className="fs-16px fw-500 m-0">Restricted Tenant</h4>
                </div>
                <div>
                  <button type="button" className="btn-close" onClick={onClose} />
                </div>
              </div>
              <p className="fs-13px my-4">
                This action will restrict the selected Tenant{' '}
                <span className="fw-medium">{title}</span> from the active list.
              </p>
              <p className="fs-13px fw-400 m-0">Reason for Restriction</p>
              <div className="mt-2 mb-4">
                <textarea
                  name=""
                  placeholder="Enter reason"
                  id=""
                  className="form-control bg-white"
                  style={{ height: '80px' }}
                  value={confirmationText}
                  onChange={(e) => setConfirmationText(e.target.value)}
                />
              </div>
              <div
                className="rounded p-12px mb-4 d-flex align-items-start gap-3"
                style={{ backgroundColor: '#F9F1DB' }}
              >
                <div>
                  <img src="/sub-and-billing/info__round__brown.svg" alt="" />
                </div>
                <div>
                  <p className="fs-13px m-0" style={{ color: '#6A4600' }}>
                    Once restrict the tenant they will have only read only access and no other
                    operations allowed.
                  </p>
                </div>
              </div>
              <div>
                <div className="d-flex align-items-center gap-3">
                  <button
                    type="button"
                    className={`btn text-white px-4 py-12px ${
                      isLoading || confirmationText.toLocaleLowerCase() === ''
                        ? 'disabled'
                        : 'button__black'
                    }`}
                    disabled={isLoading || confirmationText.toLocaleLowerCase() === ''}
                    onClick={handleDeactivate}
                  >
                    {isLoading ? 'Processing...' : 'Restrict'}
                  </button>
                  <button type="button" className="button__white" onClick={onClose}>
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show" style={{ display: isVisible ? 'block' : 'none' }} />
    </>
  );
}

export default RestrictModal;
