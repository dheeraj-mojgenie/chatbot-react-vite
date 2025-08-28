import React from 'react';
import ModalClose from '../../../common/components/modals/ModalClose';
import ButtonWhiteModalCancel from '../../ChatWidget/components/ButtonWhiteModalCancel';
import Modal from '../../../common/components/modals/Modal';

function SaveSetValueModal({ isShow, onClose, formik }) {
  return (
    <Modal width="429px" id="setValue" show={isShow}>
      <div className="d-flex justify-content-between">
        <p className="fs-14px text-primary fw-medium mb-3">Set Value</p>
        <ModalClose onClose={onClose} />
      </div>
      <p className="fs-12px text-primary">This action will update the list with new applied data</p>
      <div className="d-flex rounded p-23px bg-aqua-squeeze">
        <div>
          <img src="/svg/icons/info-blue.svg" alt="" />
        </div>
        <div>
          <p className="mb-0 text-mariner ps-3">
            Once make these change this can be revert to previous value.
          </p>
        </div>
      </div>

      <div className="d-flex justify-content-start mt-5">
        <a
          href="#/"
          className="btn bg-black fw-medium fs-14px text-white px-3 py-12px"
          onClick={(e) => {
            e.preventDefault();
            formik.handleSubmit();
          }}
        >
          Save
        </a>
        <ButtonWhiteModalCancel onCancel={onClose} text="Cancel" />
      </div>
    </Modal>
  );
}

export default SaveSetValueModal;
