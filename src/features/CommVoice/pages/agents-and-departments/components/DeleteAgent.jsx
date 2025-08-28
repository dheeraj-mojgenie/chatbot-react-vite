import React from 'react';
import Modal from '../../../../../common/components/modals/Modal';
import ModalClose from '../../../../../common/components/modals/ModalClose';
import Input from '../../../../../common/components/forms/Input';
import ButtonWhiteModalCancel from '../../../../ChatWidget/components/ButtonWhiteModalCancel';

function DeleteAgent() {
  return (
    <Modal width="429px" id="deleteAgentModal">
      <div className="d-flex justify-content-between">
        <p className="fs-16px text-primary fw-medium mb-24px">Delete Agent</p>
        <ModalClose />
      </div>
      <p className="fs-12px text-primary mb-0">
        This action will <span className="text-primary fw-medium">Delete</span> the Agent
        <span className="fw-medium"> Steven Paul</span> from Comm Voice.
      </p>
      <div className="d-flex gap-2 align-items-start bg-version-blue bg-version-blue p-3 mb-3 mt-3 rounded">
        <div>
          <img src="/assets/info-svgrepo-com.svg" alt="" />
        </div>
        <div>
          <p className="mb-2 text-blue-badge">
            Associated license will be automatically released once the agent is deleted.
          </p>
        </div>
      </div>
      <Input
        label="To confirm this action please type “Delete”"
        id="delete"
        placeholder="Type “Delete”"
        type="textbox"
        disabled={false}
      />

      <div className="d-flex justify-content-center gap-3 mt-4">
        <button
          type="button"
          id="deleteContactToast"
          className="btn bg-faded-red text-white px-4 py-12px"
          data-bs-dismiss="modal"
        >
          Delete
        </button>
        <ButtonWhiteModalCancel text="Cancel" />
      </div>
    </Modal>
  );
}

export default DeleteAgent;
