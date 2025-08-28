import React, { useState } from 'react';
import Modal from './Modal';
import ModalClose from './ModalClose';
import Input from '../forms/Input';
import ButtonWhiteModalCancel from '../buttons/ButtonWhiteModalCancel';

function DeleteBatchLotDetails({ show, title, onClose, actionKey, loading }) {
  const [key, setKey] = useState('');

  const handleClose = () => {
    setKey('');
    onClose();
  };
  return (
    <Modal width="450px" id="deleteModal" show={show}>
      <div className="d-flex justify-content-between">
        <p className="fs-15px text-primary fw-medium mb-24px">Delete Lot</p>
        <ModalClose onClose={handleClose} />
      </div>
      <p className="fs-13px text-primary mb-0">
        This action will Delete the Lot
        <span className="fw-medium"> {title}</span> from the list .
      </p>

      <Input
        label="To confirm this action please type “Delete”"
        id="delete"
        placeholder="Type “Delete”"
        type="textbox"
        disabled={false}
        onChange={(e) => {
          setKey(e.target.value);
        }}
        value={key || ''}
      />
      <div className="modal-footer d-flex justify-content-start gap-2 align-items-center border-0 p-0 mt-4">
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
        <ButtonWhiteModalCancel text="Cancel" onClick={handleClose} />
      </div>
    </Modal>
  );
}

export default DeleteBatchLotDetails;
