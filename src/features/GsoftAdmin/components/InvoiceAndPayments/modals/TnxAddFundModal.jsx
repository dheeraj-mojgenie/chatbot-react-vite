import React, { useState } from 'react';
import Selectbox from '../../Common/Selectbox';
import InputForm from '../../Common/inputForm';
import { getFormErrorMessage, isFormFieldValid } from '../../../../../common/helpers/utils';

const CUSTOMER_ID = [
  { id: 1, value: 'Tnt-0000131', label: 'Tnt-0000131' },
  { id: 2, value: 'Tnt-0000132', label: 'Tnt-0000132' },
  { id: 3, value: 'Tnt-0000133', label: 'Tnt-0000133' },
];

function TnxAddFundModal({ show, onClose, formik }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleFileUpload = (e) => {
    if (e.target && e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files);
      setIsOpen(true);
      const oldFiles = formik.values?.uploadedFundFiles || [];
      formik.setFieldValue('uploadedFundFiles', [...oldFiles, ...newFiles]);
    }
  };

  const removeFile = (fileIndex) => {
    const oldFiles = formik.values?.uploadedFundFiles || [];
    const updatedFiles = oldFiles.filter((_, index) => index !== fileIndex);
    formik.setFieldValue('uploadedFundFiles', updatedFiles.length ? updatedFiles : null);
    if (updatedFiles.length === 0) {
      setIsOpen(false);
    }
  };

  const CloseClickHandler = () => {
    const resetLedgerData = () => {
      formik.setFieldValue('customerId', '');
      formik.setFieldValue('amountDemanded', '');
      formik.setFieldValue('amountReceived', '');
      formik.setFieldValue('taxAmount', '');
      formik.setFieldValue('amountReceivedOn', '');
      formik.setFieldValue('amountUpdatedOn', '');
      formik.setFieldValue('uploadedFundFiles', null);
    };
    onClose();
    resetLedgerData();
  };

  return (
    <>
      <div className={`modal fade ${show ? 'show' : ''}`} style={{ display: show ? 'block' : '' }}>
        <div className="modal-dialog" style={{ maxWidth: '509px' }}>
          <div className="modal-content border-0 shadow-1 ">
            <div className="modal-body p-23px">
              <div className="d-flex align-items-top justify-content-between">
                <div>
                  <h4 className="fs-16px fw-500 m-0">Add Fund</h4>
                </div>
                <div>
                  <button type="button" className="btn-close" onClick={CloseClickHandler} />
                </div>
              </div>
              <div className="mt-3">
                <label htmlFor="customer-id" className="fs-13px mb-2">
                  Customer Id
                </label>
                <Selectbox
                  id="customer-id"
                  options={CUSTOMER_ID}
                  selected={formik?.values?.customerId}
                  onSelect={(value) => formik.setFieldValue('customerId', value)}
                  isError={formik.touched?.customerId && formik.errors?.customerId}
                />
                {getFormErrorMessage(formik, 'customerId')}
              </div>
              <div className="mt-3">
                <label htmlFor="amountDem" className="mb-2">
                  Amount Demanded (In ₹)
                </label>
                <input
                  id="amountDem"
                  type="number"
                  className="form-control bg-white"
                  name="amountDemanded"
                  value={formik?.values?.amountDemanded}
                  onChange={formik.handleChange}
                  style={
                    isFormFieldValid(formik, 'amountDemanded') ? { border: '1px solid red' } : {}
                  }
                />
                {getFormErrorMessage(formik, 'amountDemanded')}
              </div>
              <div className="mt-3">
                <InputForm
                  label="Amount Received (In ₹)"
                  id="amountRec"
                  type="number"
                  name="amountReceived"
                  value={formik?.values?.amountReceived}
                  onChange={formik.handleChange}
                  style={
                    isFormFieldValid(formik, 'amountReceived') ? { border: '1px solid red' } : {}
                  }
                />
                {getFormErrorMessage(formik, 'amountReceived')}
              </div>
              <div className="mt-3">
                <InputForm
                  label="Tax Amount (In ₹)"
                  id="tax"
                  type="number"
                  name="taxAmount"
                  value={formik?.values?.taxAmount}
                  onChange={formik.handleChange}
                  style={isFormFieldValid(formik, 'taxAmount') ? { border: '1px solid red' } : {}}
                />
                {getFormErrorMessage(formik, 'taxAmount')}
              </div>
              <div className="mt-3">
                <div className="form-group w-100">
                  <label className="text-primary mb-1" htmlFor="sDate">
                    Amount Received On
                  </label>
                  <input
                    type="date"
                    className="form-control clear-input bg-white"
                    id="sDate"
                    name="amountReceivedOn"
                    value={formik?.values?.amountReceivedOn}
                    onChange={formik.handleChange}
                    style={
                      isFormFieldValid(formik, 'amountReceivedOn')
                        ? { border: '1px solid red' }
                        : {}
                    }
                  />
                  {getFormErrorMessage(formik, 'amountReceivedOn')}
                </div>
              </div>
              <div className="mt-3">
                <div className="form-group w-100">
                  <label className="text-primary mb-1" htmlFor="eDate">
                    Amount Updated On
                  </label>
                  <input
                    type="date"
                    className="form-control bg-white"
                    id="eDate"
                    name="amountUpdatedOn"
                    value={formik?.values?.amountUpdatedOn}
                    onChange={formik.handleChange}
                    style={
                      isFormFieldValid(formik, 'amountUpdatedOn') ? { border: '1px solid red' } : {}
                    }
                  />
                  {getFormErrorMessage(formik, 'amountUpdatedOn')}
                </div>
              </div>
              {isOpen && formik.values?.uploadedFundFiles?.length > 0 && (
                <div className="mt-3">
                  {formik.values.uploadedFundFiles?.map((file, index) => (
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
              <div className="mt-3">
                <label className="fs-13px mb-2">Supporting Documents</label>
                <div
                  className="d-flex align-items-center justify-content-center p-4 rounded logo-upload-div-modal"
                  style={{
                    border: `1px dashed ${
                      isFormFieldValid(formik, 'uploadedFundFiles') ? 'red' : '#645DF6'
                    } `,
                    backgroundColor: '#F3F7FF',
                  }}
                >
                  <img src="/gsoft-admin-invoice-and-payment/upload.svg" alt="" />
                  <span className="fs-13px fw-500 ps-3 pe-2">Upload supporting documents. </span>
                  <label htmlFor="upload-documents" className="button fs-13px cursor-pointer">
                    <span className="color-blue-active">click here</span>
                  </label>
                  <input
                    type="file"
                    id="upload-documents"
                    className="d-none"
                    onChange={handleFileUpload}
                    multiple
                  />
                </div>
                {getFormErrorMessage(formik, 'uploadedFundFiles')}
              </div>
              <div className="d-flex align-items-center gap-3 mt-4">
                <button type="button" className="button__black" onClick={formik?.handleSubmit}>
                  Confirm & Raise Invoice
                </button>
                <button type="button" className="button__white" onClick={CloseClickHandler}>
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {show && <div className="modal-backdrop show" />}
    </>
  );
}

export default TnxAddFundModal;
