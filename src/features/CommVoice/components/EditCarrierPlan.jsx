import React from 'react';
import Modal from '../../../common/components/modals/Modal';
import ModalClose from '../../../common/components/modals/ModalClose';
import Input from '../../../common/components/forms/Input';
import ButtonWhiteModalCancel from '../../ChatWidget/components/ButtonWhiteModalCancel';
import { getFormErrorMessage, isFormFieldValid } from '../../../common/helpers/utils';

function EditCarrierPlan({ show, allCarrierGroups = [], setShow, formik, loading = false }) {
  const handleClose = () => {
    setShow({
      isVisible: false,
      type: '',
      data: {},
    });
    formik.resetForm();
  };
  return (
    <>
      <Modal width="435px" id="carrierPlanEditModal" show={show}>
        <div className="d-flex justify-content-between">
          <p className="fs-16px text-primary fw-medium mb-0">Edit Carrier Plan</p>
          <ModalClose onClose={handleClose} />
        </div>
        <Input
          label="Carrier Plan Name"
          id="planName"
          type="text"
          name="carrierPlanName"
          onChange={formik.handleChange}
          value={formik?.values?.carrierPlanName}
          style={isFormFieldValid(formik, 'carrierPlanName') ? { border: '1px solid red' } : {}}
        />
        {getFormErrorMessage(formik, 'carrierPlanName')}
        <div className="form-group mt-3">
          <label className="text-primary mb-1">Carrier Group (optional)</label>
          <select
            className="form-control form-select bg-white"
            onChange={(e) => {
              formik.setFieldValue('carrierGroupId', e?.target?.value);
            }}
            value={formik?.values?.carrierGroupId || 'select'}
          >
            <option value="select" disabled>
              -Select carrier group-
            </option>

            {allCarrierGroups?.length > 0 &&
              allCarrierGroups?.map((option, index) => (
                <option key={index} value={option?.id}>
                  {option?.attributes?.name}
                </option>
              ))}
          </select>
        </div>
        <div className="d-flex gap-2 align-items-center mt-3">
          <p className="mb-0">Enable</p>
          <label className="switch">
            <input
              type="checkbox"
              onClick={() => {
                formik.setFieldValue('isEnabled', !formik?.values?.isEnabled);
              }}
              onChange={() => {}}
              checked={formik?.values?.isEnabled}
            />
            <span className="slider num-check round" />
          </label>
        </div>
        <div className="modal-footer border-top-0 gap-2 justify-content-start mt-4 p-0">
          <a
            href="#/"
            //   data-bs-dismiss="modal"
            id="editCarrerPlan"
            role="button"
            className="btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px ms-0"
            onClick={(e) => {
              e.preventDefault();
              formik.handleSubmit();
            }}
            disabled={loading}
          >
            {loading ? 'saving...' : 'save'}
          </a>
          <ButtonWhiteModalCancel text="Cancel" onCancel={handleClose} />
        </div>
      </Modal>
      <div className="offcanvas-backdrop fade show" style={show ? {} : { display: 'none' }} />
    </>
  );
}

export default EditCarrierPlan;
