import React from 'react';
import ModalBody from '../../Common/ModalBody';

function AdvRemoveLedgerModal({ show, onClose, entriesData, onSubmit }) {
  return (
    <>
      <ModalBody id="remove-ledger-modal" width="548px" show={show}>
        <div className="d-flex justify-content-between mb-4">
          <h4 className="fs-16px fw-500 m-0">Remove Ledger Entry</h4>
          <button type="button" className="btn-close" onClick={onClose} />
        </div>
        <div className="mb-3">
          <p className="fs-13px m-0">
            This action will remove the selected entry from the advanced ledger.
          </p>
        </div>
        <div className="mb-3">
          <p className="fs-13px m-0">
            <span className="text-secondary">Ledger Id:</span> {entriesData?.ledgerId}{' '}
            <span className="mx-3">|</span>
            <span className="test-secondary">Tenant Id:</span> {entriesData?.tenantId}
          </p>
        </div>
        <div className="mb-3">
          <label htmlFor="" className="mb-2 fs-13px">
            Reason for Removal
          </label>
          <textarea
            name=""
            id=""
            className="form-control bg-transparent"
            placeholder="Type reason"
            style={{ height: '70px' }}
          />
        </div>
        <div
          className="mb-4 p-3 rounded d-flex gap-3 align-items-start"
          style={{ backgroundColor: '#F9F1DB' }}
        >
          <img src="/sub-and-billing/info__round__brown.svg" alt="" />
          <p className="m-0 fs-13px" style={{ color: '#6A4600' }}>
            On remove the ledger entry, It cannot be revert again to active ledger.
          </p>
        </div>
        <div className="d-flex gap-3">
          <button type="button" className="button__black" onClick={() => onSubmit(entriesData?.id)}>
            Remove
          </button>
          <button type="button" className="button__white" data-bs-dismiss="modal" onClick={onClose}>
            Cancel
          </button>
        </div>
      </ModalBody>
      {show && <div className="modal-backdrop show" />}
    </>
  );
}

export default AdvRemoveLedgerModal;
