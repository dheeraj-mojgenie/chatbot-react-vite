import React, { useState } from 'react';
import Modal from '../../../common/components/modals/Modal';
import ModalClose from '../../../common/components/modals/ModalClose';
import ButtonWhiteModalCancel from '../../ChatWidget/components/ButtonWhiteModalCancel';
import Input from '../../../common/components/forms/Input';

function VendorPlanDeleteModal({ show, plaName, onClose, actionKey, loading }) {
  const [key, setKey] = useState('');

  const handleClose = () => {
    setKey('');
    onClose();
  };
  return (
    <Modal width="450px" id="deleteModal" show={show}>
      <div className="d-flex justify-content-between">
        <p className="fs-15px text-primary fw-medium mb-24px">Delete plan</p>
        <ModalClose onClose={handleClose} />
      </div>
      <p className="fs-13px text-primary mb-0">
        This action will Delete the carrier plan
        <span className="fw-medium"> {plaName}</span> from the list .
      </p>
      <Input
        label="To confirm this action please type “Delete”"
        id="delete"
        placeholder="Type “Delete”"
        type="text"
        disabled={false}
        onChange={(e) => {
          setKey(e.target.value);
        }}
        value={key || ''}
      />
      <div className="modal-footer d-flex justify-content-start align-items-center border-0 p-0 mt-4">
        <button
          type="button"
          id="deleteToast"
          className="btn bg-faded-red text-white px-4 py-12px"
          disabled={loading || key.toLocaleLowerCase() !== 'delete'}
          onClick={() => {
            setKey('');
            actionKey();
          }}
        >
          {loading ? 'processing ...' : 'Delete'}
        </button>
        <ButtonWhiteModalCancel text="Cancel" onCancel={handleClose} />
      </div>
    </Modal>
  );
}

export default VendorPlanDeleteModal;
