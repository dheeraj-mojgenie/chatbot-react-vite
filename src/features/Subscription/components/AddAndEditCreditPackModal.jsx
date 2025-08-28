import React from 'react';
import CheckboxSlider from '../../../common/components/forms/CheckboxSlider';
import { getFormErrorMessage, isFormFieldValid } from '../../../common/helpers/utils';
import ProductSelection from './CreatePlan/ProductSelection';

const PRODUCTS = [
  { id: 1, name: 'Comm voice', value: 'comm-voice', disable: false },
  { id: 2, name: 'Comm chat', value: 'comm-chat', disable: true },
  { id: 3, name: 'Comm desk', value: 'comm-desk', disable: true },
  { id: 4, name: 'Comm campaign', value: 'comm-campaign', disable: true },
];

function AddAndEditCreditPackModal({ show, onClose, type, formik }) {
  const handleProductSelectionChange = (updatedProductIds = []) => {
    formik.setFieldValue('productIds', updatedProductIds);
  };

  const handleClose = () => {
    onClose();
    formik?.resetForm();
  };

  if (!show) return null;

  return (
    <>
      <div
        className="modal fade show"
        id="add__credit__pack"
        tabIndex="-1"
        aria-labelledby="exampleModalLabel"
        aria-hidden={!show}
        style={{ display: 'block' }}
      >
        <div className="modal-dialog">
          <div className="modal-content border-0">
            <div className="modal-body p-4">
              <div className="d-flex align-items-center justify-content-between mb-4">
                <div>
                  <h4 className="fs-16px fw-500 m-0">{type} Credit Pack</h4>
                </div>
                <div>
                  <button type="button" className="btn-close" onClick={handleClose} />
                </div>
              </div>
              <ProductSelection
                label="Product(s)"
                options={PRODUCTS}
                selectedProductIds={formik?.values?.productIds || []}
                onProductSelectionChange={handleProductSelectionChange}
                isError={isFormFieldValid(formik, 'productIds')}
              />
              {getFormErrorMessage(formik, 'productIds')}

              <div className="mb-3">
                <label htmlFor="" className="fs-13px fw-regular mb-2">
                  Credit
                </label>
                <div className="position-relative">
                  <span
                    className="fs-13px fw-regular position-absolute"
                    style={{ top: '50%', right: '8px', transform: 'translateY(-50%)' }}
                  >
                    ₹
                  </span>
                  <input
                    type="number"
                    placeholder="500"
                    className="form-control bg-white"
                    name="creditPrice"
                    value={formik?.values?.creditPrice || ''}
                    onChange={(e) => formik?.setFieldValue?.('creditPrice', e.target.value)}
                    style={
                      formik && isFormFieldValid(formik, 'creditPrice')
                        ? { border: '1px solid red' }
                        : {}
                    }
                  />
                  {formik && getFormErrorMessage(formik, 'creditPrice')}
                </div>
              </div>
              <div className="d-flex align-items-center gap-2 my-4">
                <div>
                  <CheckboxSlider
                    checked={formik?.values?.isActive || false}
                    onClick={() => {
                      if (formik && typeof formik.setFieldValue === 'function') {
                        formik.setFieldValue('isActive', !(formik?.values?.isActive || false));
                      }
                    }}
                  />
                </div>
                <p className="fs-13px m-0">Active</p>
              </div>
              <div className="d-flex align-items-center gap-3 pt-1">
                <button
                  type="button"
                  className="btn bg-black fw-medium fs-13px text-white px-3"
                  id="add__credit__pack__toast"
                  onClick={() => formik?.handleSubmit?.()}
                >
                  Add
                </button>
                <button
                  type="button"
                  className="fs-13px d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3"
                  onClick={handleClose}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show" />
    </>
  );
}

export default AddAndEditCreditPackModal;
