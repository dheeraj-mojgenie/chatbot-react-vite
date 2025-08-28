import React from 'react';
import ModalBody from '../../Common/ModalBody';

function TaxSettingsModal() {
  return (
    <ModalBody id="edit-tax-settings" width="548px">
      <div className="d-flex justify-content-between mb-4">
        <h4 className="fs-16px fw-500 m-0">Edit Tax Settings</h4>
        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
      </div>
      <h4 className="fs-13px fw-500 mb-4">
        Tenant Id : <span className="color-blue-active">Tnt-0000134</span>
      </h4>
      <h4 className="fs-13px fw-500 mb-4">Tenant Name: Nanotech Systems</h4>
      <div className="mb-3">
        <label htmlFor="" className="mb-2 fs-13px">
          Tax for AutoPay
        </label>
        <input type="text" className="bg-white form-control" defaultValue="888" readOnly />
      </div>
      <div className="mb-4">
        <label htmlFor="" className="mb-2 fs-13px">
          Tax for AutoPay
        </label>
        <input
          type="text"
          className="bg-white form-control"
          defaultValue="Tax for Wire Transfer"
          readOnly
        />
      </div>
      <div className="d-flex gap-3">
        <button
          type="button"
          className="button__black"
          data-bs-dismiss="modal"
          id="remove-ledger-toast-modal"
        >
          Save
        </button>
        <button type="button" className="button__white" data-bs-dismiss="modal">
          Cancel
        </button>
      </div>
    </ModalBody>
  );
}

export default TaxSettingsModal;
