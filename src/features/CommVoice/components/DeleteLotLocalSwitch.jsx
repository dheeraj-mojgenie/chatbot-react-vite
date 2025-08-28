import React, { useState } from 'react';
import ModalClose from '../../../common/components/modals/ModalClose';
import Input from '../../ChatWidget/components/InputLabel';
import Modal from '../../../common/components/modals/Modal';

function DeleteLotLocalSwitch({ show, name = '', loading, actionKey, onClose }) {
  const [key, setKey] = useState('');
  const handleClose = () => {
    setKey('');
    onClose();
  };
  return (
    <Modal width="450px" id="deleteModal" show={show}>
      <div className="d-flex justify-content-between">
        <p className="fs-15px text-primary fw-medium mb-24px">Delete Switch</p>
        <ModalClose onClose={handleClose} />
      </div>
      <p className="fs-13px text-primary mb-0">
        This action will Delete the switch
        <span className="fw-medium"> {name} </span>from the list .
      </p>

      <Input
        label="To confirm this action please type “Delete”"
        class1="mt-0"
        id="delete"
        placeholder="Type “Delete”"
        type="text"
        disabled={false}
        onChange={(e) => {
          setKey(e.target.value);
        }}
        value={key || ''}
      />
      <div className="modal-footer d-flex justify-content-center align-items-center border-0 p-0 mt-4">
        <button
          type="button"
          id="deleteToast"
          className="btn bg-faded-red text-white px-4 py-12px"
          //   data-bs-dismiss="modal"
          disabled={loading || key.toLocaleLowerCase() !== 'delete'}
          onClick={() => {
            setKey('');
            actionKey();
          }}
        >
          {loading ? 'processing ...' : 'Delete'}
        </button>
        <button
          className="custom-backdrop-close d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-3 py-12px ms-2"
          type="button"
          onClick={handleClose}
        >
          Cancel
        </button>
      </div>
    </Modal>
  );
}

export default DeleteLotLocalSwitch;
