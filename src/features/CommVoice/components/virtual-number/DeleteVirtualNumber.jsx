import React, { useState } from 'react';
import Modal from '../../../../common/components/modals/Modal';
import ModalClose from '../../../../common/components/modals/ModalClose';
import Input from '../../../../common/components/forms/Input';
import ButtonWhiteModalCancel from '../../../../common/components/buttons/ButtonWhiteModalCancel';

function DeleteVirtualNumber({ isVisible, onClose, isLoading, actionKey, title }) {
  const [confirmationText, setConfirmationText] = useState('');
  const handleDeactivate = () => {
    if (confirmationText.toLocaleLowerCase() === 'delete') {
      setConfirmationText('');
      actionKey();
    }
  };
  return (
    <Modal width="450px" show={isVisible}>
      <div className="d-flex justify-content-between">
        <p className="fs-16px text-primary fw-medium mb-24px">Delete Virtual Number</p>
        <ModalClose onClose={onClose} />
      </div>
      <p className="fs-13px text-primary mb-3">
        This action will <span className="text-primary fw-medium">Delete</span> the virtual Number
        <span className="fw-medium"> {title} </span>from the system .
      </p>

      <Input
        label="To confirm this action please type “Delete”"
        id="delete"
        placeholder="Type “Delete”"
        type="textbox"
        value={confirmationText}
        onChange={(e) => setConfirmationText(e.target.value)}
      />

      <div className="modal-footer d-flex justify-content-center align-items-center border-0 p-0 mt-4">
        <button
          type="button"
          className="btn bg-faded-red text-white px-4 py-12px"
          disabled={isLoading || confirmationText.toLocaleLowerCase() !== 'delete'}
          onClick={handleDeactivate}
        >
          {isLoading ? 'Processing...' : 'Delete'}
        </button>
        <ButtonWhiteModalCancel text="Cancel" onClick={onClose} />
      </div>
    </Modal>
  );
}

export default DeleteVirtualNumber;
