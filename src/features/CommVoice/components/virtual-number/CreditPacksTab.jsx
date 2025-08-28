import React from 'react';
import { Link } from 'react-router-dom';
import Checkbox from '../../../../common/components/forms/Checkbox';

function CreditPacksTab({ paymentInfo, handleTermsChange, handlePaymentSubmit }) {
  const getTimeAgo = (timestamp) => {
    const now = new Date();
    const past = new Date(timestamp);
    const days = Math.floor((now - past) / (1000 * 60 * 60 * 24));
    const months = Math.floor(days / 30);

    if (months > 0) return `${months} month${months > 1 ? 's' : ''} ago`;
    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    return 'Today';
  };

  return (
    <div
      className={`tab-pane fade ${paymentInfo.activeTab === 'credit-packs' ? 'show active' : ''}`}
      id="credit-packs"
      role="tabpanel"
      aria-labelledby="credit-packs-tab"
    >
      <h5 className="fs-15px text-primary mb-3">Credit Packs</h5>
      <div className="bg-light-pale-orange p-4 rounded d-flex justify-content-between align-items-center">
        <div>
          <h5 className="fs-14px">Credit Pack Balance</h5>
          <p className="mb-0 text-secondary">
            Last updated: <span className="fw-500">{getTimeAgo(paymentInfo?.updated_at)}</span>
          </p>
        </div>
        <div>
          <h4 className="fs-21px">₹ {paymentInfo.amount}</h4>
          <p className="mb-0 text-secondary">({paymentInfo.amount} Credits)</p>
        </div>
      </div>

      <div className="coupon-section p-4 rounded mt-3 mb-4">
        <div className="row">
          <div className="col-lg-8 col-sm-8 text-end col-8">
            <p className="mb-0 fs-13px">Gross amount</p>
          </div>
          <div className="col-lg-4 col-sm-4 col-4">
            <h5 className="fs-15px fw-500">
              {paymentInfo.currency} {paymentInfo.amount}
            </h5>
          </div>
        </div>
        <div className="row mt-2">
          <div className="col-lg-8 col-sm-8 text-end col-8">
            <p className="mb-0 fs-13px">Service Charge</p>
          </div>
          <div className="col-lg-4 col-sm-4 col-4">
            <h5 className="fs-15px">₹ 0.00</h5>
          </div>
        </div>
        <div className="row mt-3 bg-thin-green rounded p-3">
          <div className="col-lg-8 col-sm-8 text-end col-8">
            <p className="mb-0 fs-13px">Total Amount Payable</p>
          </div>
          <div className="col-lg-4 col-sm-4 col-4">
            <h5 className="fs-19px fw-500">
              {paymentInfo.currency} {paymentInfo.amount}
            </h5>
          </div>
        </div>
      </div>

      <div className="d-flex bg-orange-light p-4 rounded mb-4 gap-3">
        <div>
          <img src="/assets/exportred.svg" alt="" />
        </div>
        <div>
          <h6 className="text-primary">Insufficient Credit Pack Balance</h6>
          <p className="mb-0 text-secondary">
            Sorry you dont have sufficient credit pack balance to purchase. Please choose any other
            payment method to proceed.
          </p>
        </div>
      </div>

      <div className="d-flex">
        <Checkbox
          id="termsConditions"
          checked={paymentInfo.termsAccepted}
          onChange={handleTermsChange}
        />
        <p>
          I Agree <a href="#/">terms and conditions</a> of CommVoice and{' '}
          <a href="#/">Terms of regulatory department</a>
        </p>
      </div>

      <div className="setting-buttons d-flex align-items-end mb-4 mt-4">
        <button
          type="button"
          className={`btn bg-black fw-medium fs-14px text-white px-3 py-12px ${
            !paymentInfo.termsAccepted ? 'disabled' : ''
          }`}
          id="proceed"
          onClick={handlePaymentSubmit}
          disabled={!paymentInfo.termsAccepted}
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

export default CreditPacksTab;
