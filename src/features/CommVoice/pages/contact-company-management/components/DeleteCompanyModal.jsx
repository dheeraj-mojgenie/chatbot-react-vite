import React, { useState } from 'react';
import Modal from '../../../../../common/components/modals/Modal';
import ModalClose from '../../../../../common/components/modals/ModalClose';
import Input from '../../../../../common/components/forms/Input';
import ButtonWhiteModalCancel from '../../../../../common/components/buttons/ButtonWhiteModalCancel';

function DeleteCompanyModal({ isVisible, onClose, isLoading, actionKey, selectedId, title }) {
  const [deleteText, setDeleteText] = useState('');

  const handleDelete = () => {
    actionKey(selectedId);
    setDeleteText('');
  };

  return (
    <Modal width="450px" id="deleteGroupModal" show={isVisible} onClose={onClose}>
      <div className="d-flex justify-content-between">
        <p className="fs-14px text-primary fw-medium mb-24px">Delete Company</p>
        <ModalClose onClose={onClose} />
      </div>
      <p className="fs-13px text-primary mb-0">
        This action will <span className="text-primary fw-medium">Delete</span> the company{' '}
        <span className="fw-medium">{title}</span> from the system.
      </p>
      <Input
        label="To confirm this action please type “Delete”"
        id="delete"
        placeholder="Type “Delete”"
        type="textbox"
        disabled={false}
        value={deleteText}
        onChange={(e) => setDeleteText(e.target.value)}
      />

      <div className="modal-footer d-flex justify-content-center align-items-center border-0 p-0 mt-3">
        <button
          type="button"
          id="deleteToast"
          className="btn bg-faded-red text-white px-4 py-12px"
          onClick={handleDelete}
          disabled={isLoading || deleteText !== 'Delete'}
        >
          {isLoading ? 'Deleting...' : 'Delete Company'}
        </button>
        <ButtonWhiteModalCancel text="Cancel" onClick={onClose} />
      </div>
    </Modal>
  );
}

export default DeleteCompanyModal;
