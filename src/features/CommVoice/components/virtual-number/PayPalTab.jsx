import React from 'react';
import { Link } from 'react-router-dom';
import Input from '../../../../common/components/forms/Input';

function PayPalTab({ paymentInfo, handleInputChange, handlePaymentSubmit }) {
  return (
    <div
      className={`tab-pane fade ${paymentInfo.activeTab === 'paypal' ? 'show active' : ''}`}
      id="paypal"
      role="tabpanel"
      aria-labelledby="paypal-tab"
    >
      <h5 className="fs-15px text-primary mb-3">PayPal</h5>
      <p>With a PayPal account, you can do the payment</p>
      <div className="coupon-section p-4 rounded mt-3 mb-4">
        <div className="row">
          <div className="col-lg-8 col-sm-8 text-end col-8">
            <p className="mb-0 fs-13px">Gross amount</p>
          </div>
          <div className="col-lg-4 col-sm-4 col-4">
            <h5 className="fs-15px">
              {paymentInfo.currency} {paymentInfo.amount}
            </h5>
          </div>
        </div>
        <div className="row mt-2">
          <div className="col-lg-8 col-sm-8 text-end col-8">
            <p className="mb-0 fs-13px">Service Charge</p>
          </div>
          <div className="col-lg-4 col-sm-4 col-4">
            <h5 className="fs-16px">₹ 0.00</h5>
          </div>
        </div>
        <div className="row mt-3 bg-thin-green rounded p-3">
          <div className="col-lg-8 col-sm-8 text-end col-8">
            <p className="mb-0 fs-13px">Total Amount Payable</p>
          </div>
          <div className="col-lg-4 col-sm-4 col-4">
            <h5 className="fs-19px mb-0">
              {paymentInfo.currency} {paymentInfo.amount}
            </h5>
          </div>
        </div>
      </div>

      <Input
        label="Email or Mobile number"
        id="paypalEmail"
        placeholder="name@example.com"
        type="text"
        name="paypalEmail"
        value={paymentInfo.paypalEmail}
        onChange={handleInputChange}
      />

      <div className="form-group form-custom-group reset-pwd-box mt-3">
        <label className="mt-2" htmlFor="paypalPassword">
          Password
        </label>
        <div className="input-group mb-3">
          <input
            className="form-control bg-white border-end-0"
            id="paypalPassword"
            type="password"
            name="paypalPassword"
            placeholder="Enter password"
            value={paymentInfo.paypalPassword}
            onChange={handleInputChange}
          />
          <span className="input-group-text bg-transparent confirm-password-showhide">
            <i className="fa fa-eye-slash trigger-password pwd-toggle" aria-hidden="true" />
          </span>
        </div>
      </div>

      <div className="d-flex mt-4">
        <a href="#/">Forgot Password</a>
      </div>

      <div className="setting-buttons d-flex align-items-end mb-4 mt-4">
        <button
          type="button"
          className={`btn bg-black fw-medium fs-14px text-white px-3 py-12px ${
            !paymentInfo.paypalEmail || !paymentInfo.paypalPassword ? 'disabled' : ''
          }`}
          id="login"
          onClick={handlePaymentSubmit}
          disabled={!paymentInfo.paypalEmail || !paymentInfo.paypalPassword}
        >
          Login
        </button>
        <Link
          to="/comm-telephony/purchase-summary/"
          className="d-flex align-items-center fw-medium fs-14px justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-4 py-12px ms-3"
        >
          Cancel
        </Link>
      </div>
    </div>
  );
}

export default PayPalTab;
