import React from 'react';
import InputForm from '../../../Common/inputForm';
import CheckboxSlider from '../../../Common/CheckboxSlider';
import { getFormErrorMessage, isFormFieldValid } from '../../../../../../common/helpers/utils';

function AddAndEditCouponModal({ show, onClose, formik, isEdit = false, isLoading = false }) {
  const handleSave = () => {
    // Trigger form validation
    formik.handleSubmit();
  };

  return (
    <>
      <div className={`modal fade ${show && 'show'}`} style={{ display: show ? 'block' : 'none' }}>
        <div className="modal-dialog" style={{ maxWidth: '509px' }}>
          <div className="modal-content border-0 shadow-1 ">
            <div className="modal-body p-23px">
              <form onSubmit={formik.handleSubmit}>
                <div className="d-flex align-items-top justify-content-between">
                  <div>
                    <h4 className="fs-16px fw-500 m-0">{isEdit ? 'Edit' : 'Add'} Coupon</h4>
                  </div>
                  <div>
                    <button type="button" className="btn-close" onClick={onClose} />
                  </div>
                </div>
                <div className="mt-3">
                  <InputForm
                    label="Coupon Name"
                    id="couponName"
                    placeholder="Enter coupon name"
                    type="text"
                    name="couponName"
                    value={formik.values.couponName}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    style={
                      isFormFieldValid(formik, 'couponName') ? { border: '1px solid red' } : {}
                    }
                  />
                  {getFormErrorMessage(formik, 'couponName')}
                </div>
                <div className="mt-3">
                  <InputForm
                    label="Coupon Code"
                    id="couponCode"
                    name="couponCode"
                    value={formik.values.couponCode}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    type="text"
                    style={
                      isFormFieldValid(formik, 'couponCode') ? { border: '1px solid red' } : {}
                    }
                  />
                  {getFormErrorMessage(formik, 'couponCode')}
                </div>
                <div
                  className="mt-3 rounded p-12px mb-4 d-flex align-items-start gap-3"
                  style={{ backgroundColor: '#E9F1FE' }}
                >
                  <div className="d-flex gap-3">
                    <p className="fs-13px text-secondary mb-0">Type:</p>
                  </div>
                  <div className="">
                    <input
                      id="percentage-radio"
                      className="gs-radio"
                      name="discountType"
                      type="radio"
                      value="percentage"
                      checked={formik.values.discountType === 'percentage'}
                      onChange={formik.handleChange}
                    />
                    <label
                      htmlFor="percentage-radio"
                      className="radio-tick-label text-primary fs-13px fw-400"
                    >
                      Percentage
                    </label>
                  </div>
                  <div className="">
                    <input
                      id="amount-radio"
                      className="gs-radio"
                      name="discountType"
                      type="radio"
                      value="amount"
                      checked={formik.values.discountType === 'amount'}
                      onChange={formik.handleChange}
                    />
                    <label
                      htmlFor="amount-radio"
                      className="radio-tick-label text-primary fs-13px fw-400"
                    >
                      Amount
                    </label>
                  </div>
                </div>
                <div className="mt-3">
                  <InputForm
                    label="Discount"
                    id="discount"
                    name="discount"
                    value={formik.values.discount}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    type="number"
                    step="0.01"
                    min="0"
                    style={isFormFieldValid(formik, 'discount') ? { border: '1px solid red' } : {}}
                  />
                  {getFormErrorMessage(formik, 'discount')}
                </div>
                <div className="row mt-3">
                  <div className="col-12 col-lg-6">
                    <div className="form-group w-100">
                      <label className="text-primary mb-1" htmlFor="startDate">
                        Start Date:
                      </label>
                      <input
                        type="date"
                        className="form-control clear-input bg-white"
                        id="startDate"
                        name="startDate"
                        value={formik.values.startDate}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        style={
                          isFormFieldValid(formik, 'startDate') ? { border: '1px solid red' } : {}
                        }
                      />
                      {getFormErrorMessage(formik, 'startDate')}
                    </div>
                  </div>
                  <div className="col-12 col-lg-6 mt-3 mt-lg-0">
                    <div className="form-group w-100">
                      <label className="text-primary mb-1" htmlFor="endDate">
                        End Date:
                      </label>
                      <input
                        type="date"
                        className="form-control clear-input bg-white"
                        id="endDate"
                        name="endDate"
                        value={formik.values.endDate}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        style={
                          isFormFieldValid(formik, 'endDate') ? { border: '1px solid red' } : {}
                        }
                      />
                      {getFormErrorMessage(formik, 'endDate')}
                    </div>
                  </div>
                </div>
                <div className="mt-3">
                  <label htmlFor="usePerCustomer" className="mb-3">
                    Use Per Customer
                  </label>
                  <div className="position-relative">
                    <input
                      type="number"
                      className="form-control bg-white"
                      id="usePerCustomer"
                      name="usePerCustomer"
                      value={formik.values.usePerCustomer}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      min="1"
                      style={
                        isFormFieldValid(formik, 'usePerCustomer')
                          ? { border: '1px solid red' }
                          : {}
                      }
                    />
                    <button
                      type="button"
                      className="bg-transparent p-0 m-0 border-0 position-absolute"
                      style={{ top: '9px', right: '10px' }}
                    >
                      <img src="/gsoft-admin-invoice-and-payment/number-arrow.svg" alt="" />
                    </button>
                  </div>
                  {getFormErrorMessage(formik, 'usePerCustomer')}
                </div>
                <div className="mt-3 d-flex gap-3 align-items-center">
                  <div>
                    <p className="fs-13px text-secondary mb-0">Enabled </p>
                  </div>
                  <CheckboxSlider
                    checked={formik.values.enabled}
                    onClick={() => {
                      formik.setFieldValue('enabled', !formik.values.enabled);
                    }}
                  />
                </div>
                <div>
                  <div className="d-flex align-items-center gap-3 mt-4">
                    <button
                      type="submit"
                      className="button__black"
                      disabled={isLoading}
                      onClick={handleSave}
                    >
                      {isLoading ? 'Saving...' : 'Save'}
                    </button>
                    <button type="button" className="button__white" onClick={onClose}>
                      Cancel
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      {show && <div className="modal-backdrop show" />}
    </>
  );
}

export default AddAndEditCouponModal;
