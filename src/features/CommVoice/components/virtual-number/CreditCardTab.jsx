import React from 'react';
import { Link } from 'react-router-dom';
import Input from '../../../../common/components/forms/Input';
import Checkbox from '../../../../common/components/forms/Checkbox';

function CreditCardTab({
  paymentInfo,
  handleCardInputChange,
  handleTermsChange,
  handlePaymentSubmit,
}) {
  return (
    <div
      className={`tab-pane fade ${paymentInfo.activeTab === 'credit-card' ? 'show active' : ''}`}
      id="credit-card"
      role="tabpanel"
      aria-labelledby="credit-card-tab"
    >
      <h5 className="fs-15px text-primary mb-3">Credit/debit card</h5>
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

      <label className="mt-2 mb-1">Card number</label>
      <div className="input-group mb-4">
        <input
          type="text"
          className="form-control bg-white border-end-0"
          aria-label="Text input with checkbox"
          placeholder="XXXX   XXXX   XXXX   XXXX"
          name="number"
          value={paymentInfo.cardDetails.number}
          onChange={handleCardInputChange}
        />
        <div className="input-group-text border-start-0 bg-white">
          <img src="/assets/visa-icon.svg" alt="" />
        </div>
      </div>

      <Input
        label="Name on the card"
        id="cardName"
        placeholder="Enter the name on the card"
        type="text"
        name="name"
        value={paymentInfo.cardDetails.name}
        onChange={handleCardInputChange}
      />

      <div className="row mt-3">
        <div className="col-lg-6">
          <div className="form-group w-100 mt-3">
            <label className="text-primary mb-1" htmlFor="cardExpiry">
              Expired on
            </label>
            <input
              type="text"
              className="form-control bg-white"
              aria-label=""
              placeholder="MM/YYYY"
              name="expiry"
              value={paymentInfo.cardDetails.expiry}
              onChange={handleCardInputChange}
            />
          </div>
        </div>
        <div className="col-lg-6">
          <Input
            label="CVV"
            id="cardCvv"
            placeholder="Enter CVV number"
            type="password"
            name="cvv"
            value={paymentInfo.cardDetails.cvv}
            onChange={handleCardInputChange}
          />
          <p className="mb-0 mt-2">We dont save your CVV</p>
        </div>
      </div>

      <div className="d-flex mt-4">
        <Checkbox id="cardTerms" checked={paymentInfo.termsAccepted} onChange={handleTermsChange} />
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

export default CreditCardTab;
