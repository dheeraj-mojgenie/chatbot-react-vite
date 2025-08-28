import React from 'react';
import Modal from '../../../../common/components/modals/Modal';
import ModalClose from '../../../../common/components/modals/ModalClose';
import ModalButton from '../../../../common/components/modals/ModalButton';

function LicenseRow() {
  return (
    <>
      <div className="bg-ghost-white d-flex flex-column flex-md-row align-items-start align-items-md-center gap-3 justify-content-between rounded p-3">
        <div className="d-flex align-items-center gap-3">
          <img src="/images/users/prof-1.png" alt="" />
          <div>
            <p className="text-primary fw-medium mb-1">Rhoda Report</p>
            <p className="text-primary fs-12px mb-0">
              <a href="mailto:Rhoda Report@123.com" className="text-blue-badge me-1">
                Rhoda Report@123.com{' '}
              </a>
              | +91623344556
            </p>
          </div>
        </div>
        <div className="d-flex flex-row align-items-center gap-4">
          <div className="bg-lavender rounded-pill px-2 px-md-4 py-2 py-md-3">
            <ModalButton className="cursor-pointer p-0 h-auto" id="toggleLicense">
              <div className="form-switch d-flex align-items-center gap-3 m-0 p-0 cursor-pointer">
                <label
                  className="form-check-label text-primary fs-12px p-0"
                  htmlFor="flexSwitchCheckChecked"
                >
                  Attach license
                </label>
                <input
                  className="form-check-input m-0"
                  type="checkbox"
                  role="switch"
                  id="flexSwitchCheckChecked"
                  defaultChecked
                  onClick={(e) => {
                    e.preventDefault();
                  }}
                />
              </div>
            </ModalButton>
          </div>
          <ModalButton
            className="btn btn-white border border-gray-blue d-flex align-items-center gap-3 bg-lavender-hover"
            id="removeUser"
          >
            <img src="/svg/icons/trash-black.svg" alt="" />
            <span className="ws-nowrap">Remove user</span>
          </ModalButton>
        </div>
      </div>

      <Modal id="toggleLicense" width="475px">
        <div className="d-flex justify-content-between mb-26px">
          <p className="fs-17px text-primary fw-medium mb-0">Enable/disable license</p>
          <ModalClose />
        </div>
        <p className="text-primary mb-26px">
          This action will Detach license of the user Rhoda Report from the product Comm chat (
          <span className="text-blue-active"> abcinternational.comm.com</span>)
        </p>
        <p className="text-primary mb-2">
          To confirm this action please type <span className="fw-medium"> “Detach”</span>
        </p>
        <input
          type="text"
          className="form-control bg-white mb-40px"
          id="exampleFormControlInput1"
          placeholder="Type “Detach”"
        />
        <div className="d-flex align-items-center justify-content-center gap-4">
          <button type="button" className="btn btn-black fw-semibold px-3" data-bs-dismiss="modal">
            Detach license
          </button>

          <button
            type="button"
            className="btn btn-white border fw-medium px-3"
            data-bs-dismiss="modal"
          >
            Cancel
          </button>
        </div>
      </Modal>

      <Modal id="removeUser" width="475px">
        <div className="d-flex justify-content-between mb-26px">
          <p className="fs-17px text-primary fw-medium mb-0">Remove user</p>
          <ModalClose />
        </div>
        <p className="text-primary mb-26px">
          This action will Detach license of the user Rhoda Report from the product Comm chat (
          <span className="text-blue-active"> abcinternational.comm.com</span>)
        </p>
        <p className="text-primary mb-2">
          To confirm this action please type <span className="fw-medium"> “Remove”</span>
        </p>
        <input
          type="text"
          className="form-control bg-white mb-3"
          id="exampleFormControlInput1"
          placeholder="Type “Remove”"
        />
        <div className="d-flex gap-4 mb-4">
          <div>
            <img src="/svg/icons/info-gray.svg" alt="" />
          </div>
          <p className="text-primary mb-0">
            Associated licenses will be automatically detached from this user.
          </p>
        </div>
        <div className="d-flex align-items-center justify-content-center gap-4">
          <button type="button" className="btn btn-black fw-semibold px-3" data-bs-dismiss="modal">
            Remove User
          </button>

          <button
            type="button"
            className="btn btn-white border fw-medium px-3"
            data-bs-dismiss="modal"
          >
            Cancel
          </button>
        </div>
      </Modal>
    </>
  );
}

export default LicenseRow;
