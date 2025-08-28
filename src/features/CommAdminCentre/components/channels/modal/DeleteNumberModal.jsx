import React from 'react';

function DeleteNumberModal() {
  return (
    <div
      className="modal fade"
      id="DeleteModal"
      tabIndex="-1"
      aria-labelledby="exampleModalLabel"
      aria-hidden="true"
    >
      <div className="modal-dialog" style={{ maxWidth: '509px' }}>
        <div className="modal-content border-0 shadow-1 ">
          <div className="modal-body p-23px">
            <div className="d-flex align-items-top justify-content-between">
              <div>
                <h4 className="fs-16px fw-500 m-0">Delete Tenant</h4>
              </div>
              <div>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                />
              </div>
            </div>
            <p className="fs-13px my-4">
              This action will delete the selected Tenant{' '}
              <span className="fw-medium">Starstruck Solutions</span> from the system.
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
                  Once deactivate the Tenant. They are not allowed to login to the panel.
                </p>
              </div>
            </div>
            <p className="fs-13px fw-400 m-0">To confirm this action please type “Delete”</p>
            <div className="mt-2 mb-4">
              <textarea
                name=""
                placeholder="Enter reason"
                id=""
                className="form-control bg-white"
                style={{ height: '80px' }}
              />
            </div>
            <div>
              <div className="d-flex align-items-center gap-3">
                <button
                  type="button"
                  className="button__black"
                  data-bs-dismiss="modal"
                  id="delete-toast"
                >
                  Delete
                </button>
                <button type="button" className="button__white" data-bs-dismiss="modal">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DeleteNumberModal;
