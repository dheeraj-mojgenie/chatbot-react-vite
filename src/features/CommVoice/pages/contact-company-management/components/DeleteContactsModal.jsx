import React, { useState } from 'react';
import Modal from '../../../../../common/components/modals/Modal';
import ModalClose from '../../../../../common/components/modals/ModalClose';
import Input from '../../../../../common/components/forms/Input';
import ButtonWhiteModalCancel from '../../../../../common/components/buttons/ButtonWhiteModalCancel';

function DeleteContactsModal({ isVisible, onClose, isLoading, actionKey, selectedId, title }) {
  const [deleteText, setDeleteText] = useState('');

  const handleDelete = () => {
    actionKey(selectedId);
    setDeleteText('');
  };

  return (
    <Modal width="429px" id="deleteContactModal" show={isVisible}>
      <div className="d-flex justify-content-between">
        <p className="fs-16px text-primary fw-medium mb-24px">Delete contacts</p>
        <ModalClose onClose={onClose} />
      </div>
      <p className="fs-12px text-primary mb-0">
        This action will <span className="text-primary fw-medium">Delete</span>{' '}
        {selectedId?.length > 0 ? (
          <>
            the selected{' '}
            <span className="fw-medium">
              {selectedId.length} {selectedId.length === 1 ? 'contact' : 'contacts'}
            </span>{' '}
            from the group <span className="fw-medium">{title}</span>.
          </>
        ) : (
          <>
            the <span className="fw-medium">{title}</span> contact.
          </>
        )}
      </p>

      <Input
        label="To confirm this action please type Delete"
        id="delete"
        placeholder="Type “Delete”"
        type="textbox"
        disabled={false}
        value={deleteText}
        onChange={(e) => setDeleteText(e.target.value)}
      />

      <div className="d-flex justify-content-center gap-3 mt-4">
        <button
          type="button"
          id="deleteContactToast"
          className="btn bg-faded-red text-white px-4 py-12px"
          onClick={handleDelete}
          disabled={isLoading || deleteText !== 'Delete'}
        >
          {isLoading ? 'Deleting...' : 'Delete Contact'}
        </button>
        <ButtonWhiteModalCancel text="Cancel" onClick={onClose} />
      </div>
    </Modal>
  );
}

export default DeleteContactsModal;
