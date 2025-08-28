/* eslint-disable indent */
import React, { useEffect, useRef } from 'react';
import Input from '../../../../common/components/forms/Input';
import ButtonToast from '../../../ChatWidget/components/ButtonToast';
import ButtonWhiteModalCancel from '../../../ChatWidget/components/ButtonWhiteModalCancel';
import { getFormErrorMessage, isFormFieldValid } from '../../../../common/helpers/utils';
import { GetCarrierGroupUsage } from '../../../../common/api-collection/Telephony/CarrierGroupsUsage';

function EditTransactionModal({
  usageId,
  show,
  formik,
  fileInputChange,
  carriersList,
  isLoading,
  onClose,
  isClearData,
}) {
  const reciptInputRef = useRef(null);
  const handleClose = () => {
    onClose();
    formik.resetForm();
    if (reciptInputRef.current) {
      reciptInputRef.current.value = '';
    }
  };

  useEffect(() => {
    if (!usageId) return;
    GetCarrierGroupUsage(parseInt(usageId, 10)).then((response) => {
      if (response?.data) {
        const data = response?.data?.attributes;
        if (data) {
          formik.setFieldValue('description', data?.description || '');
          formik.setFieldValue('paymentMethod', data?.payment_method || '');
          formik.setFieldValue('transRefNo', data?.transaction_reference_no || '');
          formik.setFieldValue('amountPaid', data?.total || '');
          formik.setFieldValue('totalTaxPaid', data?.tax_amount || '');
          formik.setFieldValue('carrierId', data?.carrier_id || '');
          formik.setFieldValue(
            'reciptUrl',
            data?.carrier_group_usage_media_url ? data?.carrier_group_usage_media_url : ''
          );
        }
      }
    });
  }, [usageId]);

  useEffect(() => {
    if (reciptInputRef.current) {
      reciptInputRef.current.value = '';
    }
  }, [isClearData]);

  return (
    <>
      <div
        className="modal"
        tabIndex="-1"
        id="newTransactionModal"
        style={{ display: show ? 'block' : '' }}
      >
        <div className="modal-dialog modal-lg modal-dialog-scrollable">
          <div className="modal-content p-lg-4 p-2 border-0">
            <div className="modal-header border-0 pb-0">
              <h4 className="modal-title text-dark fw-medium fs-15px">Edit Transaction</h4>
              <a
                href="#/"
                type="button"
                className="btn-close"
                onClick={(e) => {
                  e.preventDefault();
                  handleClose();
                }}
              />
            </div>
            <div className="modal-body pt-1">
              <div className="row d-flex align-items-end justify-content-between">
                <div className="col-lg-6">
                  <Input
                    label="Amount Paid"
                    id="amountPaid"
                    type="text"
                    disabled={false}
                    name="amountPaid"
                    onChange={formik.handleChange}
                    value={formik?.values?.amountPaid}
                    style={
                      isFormFieldValid(formik, 'amountPaid') ? { border: '1px solid red' } : {}
                    }
                  />
                  {getFormErrorMessage(formik, 'amountPaid')}
                </div>
                <div className="col-lg-6">
                  <Input
                    label="Total Tax Paid"
                    id="totalTaxPaid"
                    type="text"
                    disabled={false}
                    name="totalTaxPaid"
                    onChange={formik.handleChange}
                    value={formik?.values?.totalTaxPaid}
                    style={
                      isFormFieldValid(formik, 'totalTaxPaid') ? { border: '1px solid red' } : {}
                    }
                  />
                  {getFormErrorMessage(formik, 'totalTaxPaid')}
                </div>
                <div className="col-lg-6 mt-3">
                  <label className="mb-1">Payment Method</label>
                  <select
                    className="form-select bg-white"
                    aria-label="Default select example"
                    disabled={false}
                    name="paymentMethod"
                    onChange={formik.handleChange}
                    value={formik?.values?.paymentMethod}
                    style={
                      isFormFieldValid(formik, 'paymentMethod') ? { border: '1px solid red' } : {}
                    }
                  >
                    <option defaultValue>Bank Transfer</option>
                  </select>
                  {getFormErrorMessage(formik, 'paymentMethod')}
                </div>
                <div className="col-lg-6 mt-3">
                  <label className="mb-1">Carrier</label>
                  <select
                    className="form-select bg-white"
                    id="attachBatch"
                    name="carrierId"
                    onChange={(e) => {
                      formik.setFieldValue('carrierId', parseInt(e?.target?.value, 10));
                    }}
                    style={isFormFieldValid(formik, 'carrierId') ? { border: '1px solid red' } : {}}
                    value={formik?.values?.carrierId || 'select'}
                  >
                    <option value="select" disabled>
                      select
                    </option>
                    {carriersList?.map((carrier, index) => (
                      <option key={index} value={carrier?.id}>
                        {carrier?.attributes?.name}
                      </option>
                    ))}
                  </select>
                  {getFormErrorMessage(formik, 'carrierId')}
                </div>
                <div className="col-lg-6">
                  <Input
                    label="Transaction Reference No."
                    id="transRefNo"
                    type="text"
                    disabled={false}
                    name="transRefNo"
                    onChange={formik.handleChange}
                    value={formik?.values?.transRefNo}
                    style={
                      isFormFieldValid(formik, 'transRefNo') ? { border: '1px solid red' } : {}
                    }
                  />
                  {getFormErrorMessage(formik, 'transRefNo')}
                </div>
                <div className="col-lg-6" />
                <div className="col-lg-6">
                  <label className="fw-500 mt-3">Attach Payment Receipt (optional)</label>
                  <input
                    ref={reciptInputRef}
                    hidden
                    className="d-none"
                    id="file-input-vendor"
                    type="file"
                    disabled={false}
                    name="reciptUrl"
                    onChange={(e) => {
                      e.preventDefault();
                      fileInputChange(e);
                    }}
                  />
                  <div
                    className="upload-logo uplod-draft gap-3 rounded mt-1 border-dotted text-center uploading-carrier d-flex align-items-center cursor-pointer"
                    onClick={() => {
                      reciptInputRef.current.click();
                    }}
                  >
                    <div className="image-upload">
                      <label htmlFor="file-input-vendor">
                        <img src="/assets/document-upload.svg" alt="" />
                      </label>
                    </div>
                    <div className="d-flex flex-column gap-2">
                      {reciptInputRef?.current?.files[0]?.name ||
                        (formik?.values?.reciptUrl && 'A payment receipt is already attached.') || (
                          <div className="text-secondary">
                            <p className="mb-0">
                              Click<b>to Upload</b> or <b>Drag and Drop</b>
                            </p>
                            <p className="mb-0">Maximum file size less than 6 MB</p>
                          </div>
                        )}
                    </div>
                  </div>
                </div>
                <div className="col-lg-6">
                  <div className="form-group mt-3" id="descriptionBox">
                    <label className="text-primary mb-1">Description</label>
                    <textarea
                      className="form-control bg-white"
                      rows="4"
                      placeholder=""
                      disabled={false}
                      name="description"
                      onChange={formik.handleChange}
                      value={formik?.values?.description}
                      style={
                        isFormFieldValid(formik, 'description') ? { border: '1px solid red' } : {}
                      }
                    />
                    {getFormErrorMessage(formik, 'description')}
                  </div>
                </div>
              </div>
              <div className="modal-footer border-top-0 justify-content-start px-0 mt-3">
                <ButtonToast
                  text={isLoading ? 'Saving...' : 'Save'}
                  btnID="addTransaction"
                  onClick={(e) => {
                    e.preventDefault();
                    formik.handleSubmit();
                  }}
                />
                <ButtonWhiteModalCancel
                  text="cancel"
                  onCancel={() => {
                    handleClose();
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {show && <div className="modal-backdrop show" />}
    </>
  );
}

export default EditTransactionModal;
