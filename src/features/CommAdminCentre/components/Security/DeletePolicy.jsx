import React, { useState } from 'react';

function DeletePolicy({ isVisible, name, handleDelete, isDeleting, setPolicyToDelete }) {
  const [key, setKey] = useState('');

  if (isVisible) {
    return (
      <>
        <div
          className="modal fade show"
          id="exampleModalDeletePolicy"
          // tabIndex="-1"
          aria-labelledby="exampleModalDeletePolicyLabel"
          aria-hidden="true"
          style={{ display: 'block' }}
        >
          <div className="modal-dialog shadow-6">
            <div className="modal-content border-0">
              <div className="modal-body p-5">
                <div className="d-flex justify-content-between">
                  <p className="text-primary fw-medium fs-16px mb-4">Delete custom policy</p>
                  <button
                    type="button"
                    className="btn-close"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                    onClick={() => {
                      setKey('');
                      setPolicyToDelete({ isVisible: false });
                    }}
                  />
                </div>
                <p className="text-primary fs-13px mb-3">
                  This action will <span className="fw-medium"> Delete </span> the custom policy{' '}
                  <span className="fw-medium"> {name} </span> from the system
                </p>
                <div className="bg-ash-white rounded p-4 d-flex gap-4 mb-5">
                  <div>
                    <img src="/svg/icons/info-blue.svg" alt="" />
                  </div>
                  <p className="text-blue-badge fw-normal fs-13px mb-0">
                    Already linked accounts will be restore to the Default login policy.
                  </p>
                </div>
                <p className="text-primary fs-13px mb-2">
                  To confirm this action please type <span className="fw-medium"> “Delete”</span>
                </p>
                <input
                  className="rounded border-gray border h-38px w-100 mb-5"
                  type="text"
                  placeholder="Type Delete"
                  onChange={(e) => {
                    setKey(e.target.value);
                  }}
                  value={key}
                />
                <div className="d-flex align-items-center justify-content-center gap-4">
                  <button
                    type="button"
                    className="btn bg-faded-red text-white fw-medium"
                    disabled={key.toLowerCase() !== 'delete' || isDeleting}
                    onClick={() => {
                      setKey('');
                      handleDelete();
                    }}
                  >
                    {isDeleting ? 'Deleting...' : 'Delete'}
                  </button>
                  <button
                    type="button"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                    className="btn bg-white border border-gray text-black fw-medium"
                    onClick={() => {
                      setKey('');
                      setPolicyToDelete({ isVisible: false });
                    }}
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

export default DeletePolicy;
