import React from 'react';
import Modal from '../../../common/components/modals/Modal';
import ModalClose from '../../../common/components/modals/ModalClose';
import ButtonWhiteModalCancel from '../../ChatWidget/components/ButtonWhiteModalCancel';

function SetValueConformationBox({ show, onClose, formik, handleSetValue }) {
  const handleClose = () => {
    formik.resetForm();
    onClose();
  };
  return (
    <>
      <div
        className={`modal modal-lg fade  ${show ? 'show' : 'hiding'}`}
        style={show ? { display: 'block' } : {}}
        // id="setValue"
        // aria-labelledby="setValueLabel"
        // aria-hidden="true"
      >
        <div className="modal-dialog" style={{ maxWidth: '470px' }}>
          <div className="modal-content modal-dialog-scrollable border-0 p-16px p-md-30px p-sm-16px">
            <div className="d-flex justify-content-between">
              <p className="fs-14px text-primary fw-medium mb-24px">Set Value</p>
              <ModalClose
                onClose={() => {
                  handleClose();
                }}
              />
            </div>
            <p className="fs-12px text-primary">
              This action will update the list with new applied data
            </p>
            <div className="d-flex rounded p-3 bg-aqua-squeeze">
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
                // data-bs-dismiss="modal"
                id="previewToast"
                className="btn bg-black fw-medium fs-14px text-white px-3 py-12px"
                onClick={(e) => {
                  e.preventDefault();
                  handleSetValue();
                }}
              >
                Save
              </a>
              <button
                id="modal-close"
                type="button"
                // data-bs-dismiss="modal"
                className="custom-backdrop-close d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-3 py-12px ms-2 btn-cancel-common"
                onClick={(e) => {
                  e.preventDefault();
                  handleClose();
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>

      {show && <div className="offcanvas-backdrop fade show" />}
    </>
  );
}

export default SetValueConformationBox;
