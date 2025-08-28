import React from 'react';
import { Link } from 'react-router-dom';
import Checkbox from '../../../../common/components/forms/Checkbox';

const BANKS = [
  { id: '1', name: 'Select bank' },
  { id: '2', name: 'SBI' },
  { id: '3', name: 'Axis' },
  { id: '4', name: 'HDFC' },
  { id: '5', name: 'ICICI' },
];

function NetBankingTab({ paymentInfo, handleInputChange, handleTermsChange, handlePaymentSubmit }) {
  return (
    <div
      className={`tab-pane fade ${paymentInfo.activeTab === 'netbanking' ? 'show active' : ''}`}
      id="netbanking"
      role="tabpanel"
      aria-labelledby="netbanking-tab"
    >
      <h5 className="fs-15px text-primary mb-3">Net Banking</h5>

      <label className="mt-2 mb-2">Select bank</label>
      <select
        className="form-select bg-white"
        aria-label="Select bank"
        name="selectedBank"
        value={paymentInfo.selectedBank}
        onChange={handleInputChange}
      >
        {BANKS.map((bank) => (
          <option key={bank.id} value={bank.name}>
            {bank.name}
          </option>
        ))}
      </select>

      <p className="mt-3 mb-3">
        <span className="fw-500">Note:</span> We will redirect you to the bank you have chosen
        above. Once the bank verifies your net banking credentials, we will proceed with your
        payment.
      </p>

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
        <Checkbox
          id="netbankingTerms"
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
            !paymentInfo.termsAccepted || !paymentInfo.selectedBank ? 'disabled' : ''
          }`}
          id="proceed"
          onClick={handlePaymentSubmit}
          disabled={!paymentInfo.termsAccepted || !paymentInfo.selectedBank}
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

export default NetBankingTab;
