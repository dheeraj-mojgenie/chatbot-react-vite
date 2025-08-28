import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useFormik } from 'formik';

function PlanUpdationTableDetailsPending({ setIsModalOpen }) {
  const [pendingRadio, setPendingRadio] = useState('not-received');

  const validate = (values) => {
    const errors = {};

    if (pendingRadio === 'received') {
      if (!values.amountReceived) {
        errors.amountReceived = 'Amount received is required';
      } else if (Number.isNaN(values.amountReceived) || values.amountReceived <= 0) {
        errors.amountReceived = 'Please enter a valid amount';
      }

      if (!values.balanceAmount) {
        errors.balanceAmount = 'Balance amount is required';
      } else if (Number.isNaN(values.balanceAmount) || values.balanceAmount <= 0) {
        errors.balanceAmount = 'Please enter a valid amount';
      }

      if (!values.receivedDate) {
        errors.receivedDate = 'Received date is required';
      }

      if (!values.transactionId) {
        errors.transactionId = 'Transaction ID is required';
      }

      if (!values.confirmationCheck) {
        errors.confirmationCheck = 'Please confirm the payment receipt';
      }
    }

    return errors;
  };

  const handleApprovePayment = (formik) => {
    formik.resetForm();
    setIsModalOpen({ isVisible: true, type: 'approve-payment' });
  };

  const formik = useFormik({
    initialValues: {
      amountReceived: '',
      balanceAmount: '',
      receivedDate: '',
      transactionId: '',
      confirmationCheck: false,
    },
    validate,
    onSubmit: () => {
      handleApprovePayment(formik);
    },
  });

  return (
    <>
      <div className="d-flex align-items-center gap-3 mb-4">
        <div>
          <Link to="/comm-admin-centre/tenant#subscription-approval" className="boxed-icon-grey">
            <img src="/sub-and-billing/arrow-left-with-tail.svg" alt="" />
          </Link>
        </div>
        <div>
          <h4 className="fs-15px m-0 fw-500">Details</h4>
        </div>
      </div>
      <div className="container-fluid mt-3">
        <div className="row justify-content-center">
          <div className="col-lg-7">
            <div>
              <div className="shadow-1 border p-4 rounded">
                <div className="row">
                  <div className="col-lg-4 col-md-6 mb-3">
                    <div>
                      <label htmlFor="" className="fs-13px mb-2 text-primary d-block">
                        SID
                      </label>
                      <a href="#/" className="fs-13px m-0 color-blue-active">
                        001-000153
                      </a>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6 mb-3">
                    <div>
                      <label htmlFor="" className="fs-13px mb-2 text-primary d-block">
                        Tenant
                      </label>
                      <p className="fs-13px m-0">Digital Controlz</p>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6 mb-3">
                    <div>
                      <label htmlFor="" className="fs-13px mb-2 text-primary d-block">
                        Invoice
                      </label>
                      <a href="#/" className="fs-13px m-0 color-blue-active">
                        Inv-0000131
                      </a>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6 mb-3">
                    <div>
                      <label htmlFor="" className="fs-13px mb-2 text-primary d-block">
                        Current Plan
                      </label>
                      <p className="fs-13px m-0">Professional</p>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6 mb-3">
                    <div>
                      <label htmlFor="" className="fs-13px mb-2 text-primary d-block">
                        New Plan
                      </label>
                      <p className="fs-13px m-0">Enterprise</p>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6 mb-3">
                    <div>
                      <label htmlFor="" className="fs-13px mb-2 text-primary d-block">
                        Changed On
                      </label>
                      <p className="fs-13px m-0">12/07/2024</p>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6 mb-3">
                    <div>
                      <label htmlFor="" className="fs-13px mb-2 text-primary d-block">
                        Plan Amount
                      </label>
                      <p className="fs-13px m-0 fw-500">₹5000</p>
                    </div>
                  </div>
                  <div className="col-lg-4 col-md-6 mb-3">
                    <div>
                      <label htmlFor="" className="fs-13px mb-2 text-primary d-block">
                        Status
                      </label>
                      <span
                        className="d-inline-block px-2 py-1 rounded-2 fs-12px"
                        style={{ backgroundColor: '#F8E8D5', color: '#C55C21' }}
                      >
                        Pending
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <h4 className="fs-14px fw-500 my-4">Payment Confirmation</h4>
              <div className="border shadow-1 p-4 rounded-2">
                <div className="d-flex flex-wrap gap-4">
                  <div>
                    <p className="fs-13px m-0">
                      Payment against the invoice{' '}
                      <a href="#/" className="color-blue-active">
                        (Inv-0000143)
                      </a>{' '}
                      has received?
                    </p>
                  </div>
                  <div className="d-flex gap-4">
                    <div>
                      <div className="">
                        <input
                          name="pending-radio"
                          id="pending-radio-1"
                          className="gs-radio"
                          type="radio"
                          checked={pendingRadio === 'not-received'}
                          onChange={() => setPendingRadio('not-received')}
                        />
                        <label htmlFor="pending-radio-1" className="radio-tick-label text-primary">
                          Not Recieved
                        </label>
                      </div>
                    </div>
                    <div>
                      <div className="">
                        <input
                          name="pending-radio"
                          id="pending-radio-2"
                          className="gs-radio"
                          type="radio"
                          checked={pendingRadio === 'received'}
                          onChange={() => setPendingRadio('received')}
                        />
                        <label htmlFor="pending-radio-2" className="radio-tick-label text-primary">
                          Recieved
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className={`pending-div ${
                  pendingRadio === 'not-received' ? 'd-block' : 'd-none'
                } mt-4`}
              >
                <div className="p-4 rounded" style={{ backgroundColor: '#FAF0E5' }}>
                  <div className="d-flex align-items-center gap-3 justify-content-between flex-wrap">
                    <div>
                      <p className="fs-13px m-0" style={{ color: '#754906' }}>
                        Payment of amount <span className="fw-500">₹2000.00</span> still not
                        received{' '}
                      </p>
                    </div>
                    <div className="d-flex align-items-center gap-4">
                      <a href="#/" className="color-blue-active fs-13px">
                        Send mail Intimation
                      </a>
                      <a href="#/" className="color-blue-active fs-13px">
                        Send mail Intimation
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className={`recieved-div ${
                  pendingRadio === 'received' ? 'd-block' : 'd-none'
                } mt-4`}
              >
                <div className="">
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <div>
                        <label htmlFor="amountReceived" className="fs-13px mb-2">
                          Amount Received <span className="text-danger">*</span>
                        </label>
                        <div className="position-relative">
                          <span
                            className="position-absolute"
                            style={{
                              right:
                                formik.touched.amountReceived && formik.errors.amountReceived
                                  ? '33px'
                                  : '10px',
                              top:
                                formik.touched.amountReceived && formik.errors.amountReceived
                                  ? '33%'
                                  : '50%',
                              transform: 'translateY(-50%)',
                            }}
                          >
                            ₹
                          </span>
                          <input
                            type="number"
                            id="amountReceived"
                            name="amountReceived"
                            placeholder="0.0"
                            className={`form-control bg-white ${
                              formik.touched.amountReceived && formik.errors.amountReceived
                                ? 'is-invalid'
                                : ''
                            }`}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            value={formik.values.amountReceived}
                          />
                          {formik.touched.amountReceived && formik.errors.amountReceived && (
                            <div className="invalid-feedback">{formik.errors.amountReceived}</div>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 mb-3">
                      <div>
                        <label htmlFor="" className="fs-13px mb-2">
                          Balance Amount <span className="text-danger">*</span>
                        </label>
                        <div className="position-relative">
                          <span
                            className="position-absolute"
                            style={{
                              right:
                                formik.touched.amountReceived && formik.errors.amountReceived
                                  ? '33px'
                                  : '10px',
                              top:
                                formik.touched.amountReceived && formik.errors.amountReceived
                                  ? '33%'
                                  : '50%',
                              transform: 'translateY(-50%)',
                            }}
                          >
                            ₹
                          </span>
                          <input
                            type="number"
                            name="balanceAmount"
                            placeholder="0.0"
                            value={formik.values.balanceAmount}
                            className={`form-control ${
                              formik.touched.balanceAmount && formik.errors.balanceAmount
                                ? 'is-invalid'
                                : ''
                            }`}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                          />
                          {formik.touched.balanceAmount && formik.errors.balanceAmount && (
                            <div className="invalid-feedback">{formik.errors.balanceAmount}</div>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 mb-3">
                      <div>
                        <label htmlFor="" className="fs-13px mb-2">
                          Amount Received On <span className="text-danger">*</span>
                        </label>
                        <div className="position-relative">
                          <input
                            type="date"
                            name="receivedDate"
                            placeholder="dd/mm/yyyy"
                            value={formik.values.receivedDate}
                            className={`form-control bg-white ${
                              formik.touched.receivedDate && formik.errors.receivedDate
                                ? 'is-invalid'
                                : ''
                            }`}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                          />
                          {formik.touched.receivedDate && formik.errors.receivedDate && (
                            <div className="invalid-feedback">{formik.errors.receivedDate}</div>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6 mb-3">
                      <div>
                        <label htmlFor="" className="fs-13px mb-2">
                          Transaction Id <span className="text-danger">*</span>
                        </label>
                        <div className="position-relative">
                          <input
                            type="text"
                            name="transactionId"
                            value={formik.values.transactionId}
                            placeholder="xxxxxxxxxxxxxx"
                            className={`form-control bg-white ${
                              formik.touched.transactionId && formik.errors.transactionId
                                ? 'is-invalid'
                                : ''
                            }`}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                          />
                          {formik.touched.transactionId && formik.errors.transactionId && (
                            <div className="invalid-feedback">{formik.errors.transactionId}</div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-3">
                    <div className="check-box">
                      <input
                        className="clear-check"
                        type="checkbox"
                        id="confirmation-checkbox"
                        name="confirmationCheck"
                        checked={formik.values.confirmationCheck}
                        onChange={(e) => {
                          formik.setFieldValue('confirmationCheck', e.target.checked);
                        }}
                      />
                      <label className="text-primary mb-0" htmlFor="confirmation-checkbox">
                        I here by confirm that the payment has received from the tenant. And ready
                        to use new plan <span className="text-danger">*</span>
                      </label>
                    </div>
                    {formik.touched.confirmationCheck && formik.errors.confirmationCheck && (
                      <div className="text-danger fs-13px">{formik.errors.confirmationCheck}</div>
                    )}
                  </div>
                  <div className="my-4" style={{ backgroundColor: '#0000002B', height: '1px' }} />
                  <div className="d-flex gap-3">
                    <button type="button" className="button__black" onClick={formik.handleSubmit}>
                      Approve Payment
                    </button>
                    <Link
                      to="/comm-admin-centre/tenant#subscription-approval"
                      className="button__white"
                    >
                      Cancel
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default PlanUpdationTableDetailsPending;
