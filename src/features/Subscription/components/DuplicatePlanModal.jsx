import React, { useEffect, useState } from 'react';

function DuplicatePlanModal({ show, onClose, isLoading, planName, onActionKey }) {
  const [newName, setNewName] = useState('');
  useEffect(() => {
    if (!show) {
      setNewName('');
    }
  }, [show]);

  if (show) {
    return (
      <>
        <div
          className="modal fade show"
          id="duplicate__plan__modal"
          tabIndex="-1"
          aria-labelledby="exampleModalLabel"
          aria-hidden="true"
          style={{ display: 'block' }}
        >
          <div className="modal-dialog">
            <div className="modal-content border-0" style={{ maxWidth: '516px', width: '100%' }}>
              <div className="modal-body p-23px shadow-7">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <div>
                    <h4 className="fs-16px fw-500 m-0">Duplicate Plan</h4>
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
                <p className="fs-13px mt-3">
                  This action will create a duplicate copy of the plan{' '}
                  <span className="fw-medium">{planName}</span>.
                </p>
                <div className="mb-4">
                  <label htmlFor="" className="fs-13px mb-2">
                    Plan Name
                  </label>
                  <input
                    type="text"
                    placeholder="Business_copy_1"
                    className="form-control bg-white"
                    value={newName}
                    onChange={(e) => {
                      setNewName(e.target?.value);
                    }}
                  />
                  <p className="fs-12px mb-3 mt-1" style={{ color: '#4A609A' }}>
                    Use different name for plan
                  </p>
                </div>
                <div className="d-flex align-items-center gap-3">
                  <button
                    type="button"
                    className="button__black__large px-3 fs-13px d-inline-block d-flex align-items-center justify-content-center text-white"
                    onMouseDown={onActionKey}
                    // disabled={newName === ''}
                  >
                    {isLoading ? 'Duplicating...' : 'Duplicate'}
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

export default DuplicatePlanModal;
