import React from 'react';
import Modal from '../../../common/components/modals/Modal';
import ModalClose from '../../../common/components/modals/ModalClose';
import Input from '../../../common/components/forms/Input';
import ButtonWhiteModalCancel from '../../ChatWidget/components/ButtonWhiteModalCancel';

function ReassignAgent() {
  return (
    <Modal width="435px" id="assign-done-modal">
      <div className="d-flex justify-content-between">
        <p className="fs-17px text-primary fw-medium mb-24px">Re-assign Agent</p>
        <ModalClose />
      </div>
      <p className="text-primary">
        This action will re-assign the conversation to <b>&quot;Agent Name&quot;</b>
      </p>
      <Input
        label="To confirm this action please type Re-assign"
        id="delete"
        placeholder="Type “Re-assign”"
        type="textbox"
        disabled={false}
      />
      <div className="d-flex justify-content-start gap-3 mt-5">
        <button
          type="button"
          id="reAssign"
          data-bs-dismiss="modal"
          className="btn bg-black fw-medium fs-14px text-white px-4 py-12px"
        >
          Re-assign Agent
        </button>
        <ButtonWhiteModalCancel text="cancel" />
      </div>
    </Modal>
  );
}

export default ReassignAgent;
