import React from 'react';

function PlanCreatedModal({ show, onClose, onActionKey, isLoading, title }) {
  return (
    <>
      <div
        className={`modal fade ${show ? 'show' : 'hidden'}`}
        style={{ display: show ? 'block' : 'none' }}
      >
        <div
          className="modal-dialog"
          style={{ maxWidth: '477px', width: '100%', marginLeft: 'auto', marginRight: 'auto' }}
        >
          <div className="modal-content border-0">
            <div className="modal-body p-4">
              <div className="d-flex align-items-center justify-content-end">
                <div>
                  <button type="button" className="btn-close" onClick={onClose} />
                </div>
              </div>
              <div className="text-center mb-4">
                <img src="/sub-and-billing/ticl__green__bg.svg" alt="" />
              </div>
              <h4 className="fw-medium fs-18px mb-3 text-center">{title}</h4>
              <p className="fs-14px mb-4 text-center text-secondary">
                New subscription plan <b>Standard</b> has been created successfully.
              </p>
              <div className="text-center mb-3">
                <button
                  type="button"
                  className="btn bg-black fw-medium fs-13px text-white py-12px px-3"
                  onClick={onActionKey}
                >
                  {isLoading ? 'Updating...' : 'Done'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {show && <div className="modal-backdrop show" />}
    </>
  );
}

export default PlanCreatedModal;
