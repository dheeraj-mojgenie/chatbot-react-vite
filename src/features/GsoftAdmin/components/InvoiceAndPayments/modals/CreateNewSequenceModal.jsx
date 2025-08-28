import React from 'react';
import ModalBody from '../../Common/ModalBody';
import RadioButtonCircleUnchecked from '../../Common/RadioButtonCircleUnchecked';
import { getFormErrorMessage, isFormFieldValid } from '../../../../../common/helpers/utils';

function CreateNewSequenceModal({ show, onClose, formik }) {
  const CloseClickHandler = () => {
    const resetLedgerData = () => {
      formik.setFieldValue('prefix', '');
      formik.setFieldValue('nextNumber', '');
      formik.setFieldValue('invoiceType', 'Purchase');
    };
    onClose();
    resetLedgerData();
  };

  return (
    <>
      <ModalBody width="487px" show={show}>
        <form onSubmit={formik.handleSubmit}>
          <div className="d-flex align-items-center justify-content-between mb-4">
            <h4 className="m-0 fs-16px fw-500">Create New Sequence</h4>
            <button type="button" className="btn-close" onClick={onClose} />
          </div>
          <div className="mb-3">
            <label htmlFor="prefix" className="fs-13px mb-2">
              Prefix
            </label>
            <input
              type="text"
              id="prefix"
              className="form-control bg-white"
              name="prefix"
              value={formik.values.prefix || ''}
              onChange={formik.handleChange}
              style={isFormFieldValid(formik, 'prefix') ? { border: '1px solid red' } : {}}
            />
            {getFormErrorMessage(formik, 'prefix')}
          </div>
          <div className="mb-3 p-10px rounded" style={{ backgroundColor: '#E9F1FE' }}>
            <div className="d-flex align-items-center gap-3 flex-wrap">
              <span className="fs-13px">Invoice Type:</span>
              <div className="d-flex align-items-center gap-4">
                <RadioButtonCircleUnchecked
                  id="create-sequence-modal-1"
                  name="invoiceType"
                  title="Purchase Invoice"
                  checked={formik.values.invoiceType === 'Purchase'}
                  onChange={() => formik.setFieldValue('invoiceType', 'Purchase')}
                />
                <RadioButtonCircleUnchecked
                  id="create-sequence-modal-2"
                  name="invoiceType"
                  title="Usage Invoice"
                  checked={formik.values.invoiceType === 'Usage'}
                  onChange={() => formik.setFieldValue('invoiceType', 'Usage')}
                />
              </div>
            </div>
          </div>
          <div className="mb-4">
            <label htmlFor="nextNumber" className="fs-13px mb-2">
              Next Number
            </label>
            <input
              type="text"
              id="nextNumber"
              name="nextNumber"
              className="form-control bg-white"
              value={formik.values.nextNumber || ''}
              onChange={(e) => {
                const onlyNumbers = e.target.value.replace(/[^0-9]/g, '');
                formik.setFieldValue('nextNumber', onlyNumbers);
              }}
              style={isFormFieldValid(formik, 'nextNumber') ? { border: '1px solid red' } : {}}
            />

            {getFormErrorMessage(formik, 'nextNumber')}
          </div>
          <div className="d-flex gap-3">
            <button type="submit" className="button__black" onClick={formik.handleSubmit}>
              Create
            </button>
            <button type="button" className="button__white" onClick={CloseClickHandler}>
              Cancel
            </button>
          </div>
        </form>
      </ModalBody>
      {show && <div className="modal-backdrop show" />}
    </>
  );
}

export default CreateNewSequenceModal;
