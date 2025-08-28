import React, { useState } from 'react';
import ModalBody from '../../Common/ModalBody';
import Selectbox from '../../Common/Selectbox';
import RadioButtonCircleUnchecked from '../../Common/RadioButtonCircleUnchecked';
import { getFormErrorMessage, isFormFieldValid } from '../../../../../common/helpers/utils';

const TENANT_OPTIONS = [
  { id: 1, value: 'formal-reminder', label: 'Formal Reminder' },
  { id: 2, value: 'latefees-penalties', label: 'Late Fees/Penalties' },
  { id: 3, value: 'final-demand-letter', label: 'Final Demand Letter' },
  { id: 4, value: 'legal-mail', label: 'Legal Mail' },
];

function AdvAddLedgerModal({ show, onClose, formik }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleFileUpload = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files);
      setIsOpen(true);
      const oldFiles = formik.values?.uploadedLedgerFiles || [];
      formik.setFieldValue('uploadedLedgerFiles', [...oldFiles, ...newFiles]);
    }
  };

  const removeFile = (fileIndex) => {
    const oldFiles = formik.values?.uploadedLedgerFiles || [];
    const updatedFiles = oldFiles.filter((_, index) => index !== fileIndex);
    formik.setFieldValue('uploadedLedgerFiles', updatedFiles.length ? updatedFiles : null);
    if (updatedFiles.length === 0) {
      setIsOpen(false);
    }
  };

  const CloseClickHandler = () => {
    const resetLedgerData = () => {
      formik.setFieldValue('entryDate', '');
      formik.setFieldValue('reference', '');
      formik.setFieldValue('description', '');
      formik.setFieldValue('tenantId', '');
      formik.setFieldValue('entryType', 'debit');
      formik.setFieldValue('amount', '');
      formik.setFieldValue('uploadedLedgerFiles', null);
    };
    onClose();
    resetLedgerData();
  };

  return (
    <>
      <ModalBody id="ledger-entry-modal" width="487px" isOpen={isOpen} show={show}>
        <div className="d-flex align-items-center justify-content-between mb-4">
          <h4 className="fs-16px fw-500 m-0">Add Ledger Entry</h4>
          <button type="button" className="btn-close" onClick={CloseClickHandler} />
        </div>
        <div className="mb-3">
          <label htmlFor="entry-date" className="fs-13px mb-2">
            Entry Date
          </label>
          <input
            id="entry-date"
            name="entryDate"
            type="date"
            className="form-control bg-white"
            value={formik?.values?.entryDate}
            onChange={formik.handleChange}
            style={isFormFieldValid(formik, 'entryDate') ? { border: '1px solid red' } : {}}
          />
          {getFormErrorMessage(formik, 'entryDate')}
        </div>
        <div className="mb-3">
          <label htmlFor="reference" className="fs-13px mb-2">
            Reference
          </label>
          <input
            id="reference"
            name="reference"
            type="text"
            className="form-control bg-transparent"
            value={formik?.values?.reference}
            onChange={formik.handleChange}
            style={isFormFieldValid(formik, 'reference') ? { border: '1px solid red' } : {}}
          />
          {getFormErrorMessage(formik, 'reference')}
        </div>
        <div className="mb-3">
          <label htmlFor="description" className="fs-13px mb-2">
            Description
          </label>
          <textarea
            name="description"
            id="description"
            className="form-control bg-transparent"
            placeholder="Type"
            value={formik?.values?.description}
            onChange={formik.handleChange}
            style={
              isFormFieldValid(formik, 'description')
                ? { border: '1px solid red', height: '70px' }
                : { height: '70px' }
            }
          />
          {getFormErrorMessage(formik, 'reference')}
        </div>
        <div className="mb-4">
          <label htmlFor="tenant-id" className="fs-13px mb-2">
            Tenant Id
          </label>
          <Selectbox
            id="tenant-id"
            options={TENANT_OPTIONS}
            selected={formik?.values?.tenantId}
            onSelect={(value) => formik.setFieldValue('tenantId', value)}
            isError={formik.touched?.tenantId && formik.errors?.tenantId}
          />
          {getFormErrorMessage(formik, 'tenantId')}
        </div>
        <div className="mb-3 p-3 rounded" style={{ backgroundColor: '#E9F1FE' }}>
          <div className="d-flex gap-4 align-items-center">
            <span className="fs-13px">Entry Type:</span>
            <div className="d-flex align-items-center">
              <RadioButtonCircleUnchecked
                id="add-ledger-radio-1"
                title="Debit"
                name="entryType"
                checked={formik?.values?.entryType === 'debit'}
                onChange={() => formik.setFieldValue('entryType', 'debit')}
              />
            </div>
            <div className="d-flex align-items-center">
              <RadioButtonCircleUnchecked
                id="add-ledger-radio-2"
                title="Credit"
                name="entryType"
                checked={formik?.values?.entryType === 'credit'}
                onChange={() => formik.setFieldValue('entryType', 'credit')}
              />
            </div>
          </div>
          <p className="mb-0 mt-3 fs-13px">
            Advanced Ledger: <span className="fw-500">Advanced Ledger-1</span>
          </p>
        </div>
        <div className="mb-4">
          <label htmlFor="amount" className="fs-13px mb-2">
            Amount (in ₹)
          </label>
          <input
            id="amount"
            type="number"
            className="form-control bg-transparent"
            name="amount"
            value={formik?.values?.amount}
            onChange={formik.handleChange}
            style={isFormFieldValid(formik, 'amount') ? { border: '1px solid red' } : {}}
          />
          {getFormErrorMessage(formik, 'amount')}
        </div>
        {isOpen && formik.values?.uploadedLedgerFiles?.length > 0 && (
          <div className="mb-3">
            {formik.values?.uploadedLedgerFiles?.map((file, index) => (
              <div key={index} className="d-flex align-items-center gap-3 mb-2">
                <div
                  className="rounded d-flex align-items-center justify-content-center"
                  style={{ width: '25px', height: '25px', backgroundColor: '#FFAA49' }}
                >
                  <img src="/gsoft-admin-invoice-and-payment/inv-icn.svg" alt="" />
                </div>
                <p className="m-0 fs-13px">{file.name}</p>
                <img
                  src="/gsoft-admin-invoice-and-payment/close.svg"
                  alt=""
                  onClick={() => removeFile(index)}
                  style={{ cursor: 'pointer' }}
                />
              </div>
            ))}
          </div>
        )}
        <div
          className="p-3 rounded logo-upload-div-modal"
          style={{
            border: `1px dashed ${
              isFormFieldValid(formik, 'uploadedLedgerFiles') ? 'red' : '#645DF6'
            } `,
            backgroundColor: '#F3F7FF',
          }}
        >
          <div className="d-flex flex-wrap gap-1">
            <img src="/gsoft-admin-invoice-and-payment/upload-icon-cloud.svg" alt="" />
            <p className="m-0 fs-13px">Upload multiple documents</p>
            <label
              htmlFor="upload-file"
              className="fs-13px color-blue-active cursor-pointer"
              style={{ textDecoration: 'underline' }}
            >
              click here
            </label>
            <input
              type="file"
              id="upload-file"
              className="d-none"
              onChange={handleFileUpload}
              multiple
            />
          </div>
        </div>
        {getFormErrorMessage(formik, 'uploadedLedgerFiles')}
        <div className="d-flex gap-3 mt-4">
          <button type="button" className="button__black" onClick={formik.handleSubmit}>
            Add Entry
          </button>
          <button type="button" className="button__white" onClick={CloseClickHandler}>
            Cancel
          </button>
        </div>
      </ModalBody>
      {show && <div className="modal-backdrop show" />}
    </>
  );
}

export default AdvAddLedgerModal;
