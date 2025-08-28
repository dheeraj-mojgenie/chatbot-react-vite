import React from 'react';
import { Link } from 'react-router-dom';
import Checkbox from '../../../../common/components/forms/Checkbox';

function UpiPaymentTab({ paymentInfo, handleInputChange, handleTermsChange, handlePaymentSubmit }) {
  return (
    <div
      className={`tab-pane fade ${paymentInfo.activeTab === 'upi' ? 'show active' : ''}`}
      id="upi"
      role="tabpanel"
      aria-labelledby="upi-tab"
    >
      <h5 className="fs-15px text-primary mb-3">UPI Payment</h5>

      <label className="mt-2 mb-2">UPI ID</label>
      <div className="input-group">
        <input
          type="text"
          className="form-control bg-white border-end-0"
          aria-label="Text"
          placeholder="2456789463@ybl"
          name="upiId"
          value={paymentInfo.upiId}
          onChange={handleInputChange}
        />
        <div className="input-group-text border-start-0 bg-white">{/* @ybl */}</div>
      </div>
      <div className="mt-4">
        <h6 className="fs-13px text-secondary bg-teal-green p-3 rounded">
          <img src="/assets/codetick.svg" alt="" /> UPI ID verified
          <b>Mahin Sharma</b>
          <img src="/assets/phonepe.svg" alt="" />
        </h6>
      </div>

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

      <div className="d-flex mt-4">
        <Checkbox id="upiTerms" checked={paymentInfo.termsAccepted} onChange={handleTermsChange} />
        <p>
          I Agree <a href="#/">terms and conditions</a> of CommVoice and{' '}
          <a href="#/">Terms of regulatory department</a>
        </p>
      </div>

      <div className="setting-buttons d-flex align-items-end mb-4 mt-4">
        <button
          type="button"
          className={`btn bg-black fw-medium fs-14px text-white px-3 py-12px ${
            !paymentInfo.termsAccepted || !paymentInfo.upiId ? 'disabled' : ''
          }`}
          id="proceed"
          onClick={handlePaymentSubmit}
          disabled={!paymentInfo.termsAccepted || !paymentInfo.upiId}
        >
          Pay Now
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

export default UpiPaymentTab;
