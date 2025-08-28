import React from 'react';
import Modal from './Modal';
import ModalClose from './ModalClose';
import ButtonWhiteModalCancel from '../../../features/ChatWidget/components/ButtonWhiteModalCancel';

function VendorEnableDisableModal({ show, onClose, type, loding, actionKey }) {
  return (
    <Modal width="429px" id="disableModal" show={show}>
      <div className="d-flex justify-content-between">
        <p className="fs-16px text-primary fw-medium mb-3">{type} Value</p>
        <ModalClose onClose={onClose} />
      </div>
      <p className="text-primary mb-3 fs-13px">This action will {type} the value</p>
      <div className="d-flex gap-3 p-3 rounded bg-off-green">
        <div>
          <img src="/svg/icons/info-blue.svg" alt="info" />
        </div>
        <div>
          <p className="mb-0 text-secondary-blue">
            Once make these change this value cannot be available
          </p>
        </div>
      </div>

      <div className="modal-footer d-flex justify-content-start border-0 p-0 mt-4">
        <a
          href="#/"
          id="disableComponent"
          type="button"
          className="btn bg-black d-flex align-items-center text-white px-4 py-12px ms-0"
          onClick={actionKey}
        >
          {loding ? 'processing ...' : 'Proceed'}
        </a>
        <ButtonWhiteModalCancel onCancel={onClose} text="Cancel" />
      </div>
    </Modal>
  );
}

export default VendorEnableDisableModal;
