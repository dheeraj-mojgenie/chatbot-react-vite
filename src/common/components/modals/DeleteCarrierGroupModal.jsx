/* eslint-disable max-len */
import React, { useEffect, useState } from 'react';
import Modal from './Modal';
import ModalClose from './ModalClose';
import Input from '../forms/Input';

function DeleteCarrierGroupModal({
  show,
  name,
  actionKey,
  onClose,
  isLoading,
  keyName = 'Delete',
}) {
  const [key, setKey] = useState('');
  const [isDisabled, setIsDisabled] = useState(true);

  const handleOnClose = () => {
    setKey('');
    onClose();
  };

  useEffect(() => {
    if (key && key?.toLocaleLowerCase() === keyName?.toLocaleLowerCase()) {
      setIsDisabled(false);
    } else {
      setIsDisabled(true);
    }
  }, [key]);

  return (
    <Modal width="450px" id="deleteModal" show={show}>
      <div className="d-flex justify-content-between">
        <p className="fs-15px text-primary fw-medium mb-24px">Delete Group</p>
        <ModalClose onClose={handleOnClose} />
      </div>
      <p className="fs-13px text-primary mb-0">
        This action will Delete the carrier group
        <span className="fw-medium"> {name} </span> from the list .
      </p>

      <Input
        label="To confirm this action please type “Delete”"
        id="delete"
        placeholder="Type “Delete”"
        type="text"
        value={key}
        onChange={(e) => {
          setKey(e.target?.value);
        }}
      />
      <div className="modal-footer d-flex gap-3 justify-content-start align-items-center border-0 p-0 mt-4">
        <button
          type="button"
          id="deleteToast"
          className="btn bg-faded-red text-white px-4 py-12px"
          // data-bs-dismiss="modal"
          onClick={() => {
            setKey('');
            actionKey();
          }}
          disabled={isDisabled || isLoading}
        >
          {isLoading ? 'Deleting ...' : 'Delete'}
        </button>
        <button
          type="button"
          className="custom-backdrop-close d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-3 py-12px ms-2 btn-cancel-common"
          onClick={(e) => {
            e.preventDefault();
            handleOnClose();
          }}
        >
          Cancel
        </button>
      </div>
    </Modal>
  );
}

export default DeleteCarrierGroupModal;
