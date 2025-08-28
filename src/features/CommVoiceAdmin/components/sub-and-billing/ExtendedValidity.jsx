import React, { useState } from 'react';
import SelectBoxNew from '../../../GsoftAdmin/components/Common/SelectBoxNew';

function ExtendedValidity() {
  const [selectedCreditPack, setSelectedCreditPack] = useState('No credit pack selected');
  return (
    <div className="mt-4">
      <div className="row">
        <div className="col-lg-8">
          <div>
            <h4 className="fs-15px fw-500 mb-3">Credit Packs</h4>
            <div className="d-flex align-items-center gap-3 flex-wrap">
              <div>
                <p className="fs-13px fw-regular m-0">Select Credit Pack :</p>
              </div>
              <div>
                <div className="subscription__plan__selectbox__outer">
                  <SelectBoxNew
                    onSelect={(value) => setSelectedCreditPack(value)}
                    selected={selectedCreditPack}
                    options={[
                      'No credit pack selected',
                      '₹500 Credits',
                      '₹1000 Credits',
                      '₹2000 Credits',
                      '₹5000 Credits',
                      '₹10000 Credits',
                      '₹15000 Credits',
                      '₹20000 Credits',
                      '₹3x0000 Credits',
                    ]}
                  />
                </div>
              </div>
              <div>
                <a
                  href="/comm-voice-admin/wallet/payment/"
                  onClick={(e) => e.preventDefault()}
                  className={`subscription__pay__now__btn d-flex align-items-center justify-content-center fw-medium px-3 py-12px ${
                    selectedCreditPack !== 'No credit pack selected' ? 'active' : ''
                  }`}
                >
                  Pay Now
                </a>
              </div>
            </div>
            <p className="fs-13px fw-regular mt-3 mb-0 ">
              Validity will be extended to _/_/_ (As per the current plan)
            </p>
          </div>
        </div>
        <div className="col-lg-4 mt-xl-0 mt-4">
          <div className="d-flex justify-content-end">
            <div
              className="p-4 rounded-3 wallet-balance-outer d-flex align-items-center justify-content-between"
              style={{ background: '#FCF2D6', width: '300px' }}
            >
              <div>
                <p className="m-0 fs-14px">Wallet Balance</p>
                <p className="m-0 fs-18px fw-500">₹_</p>
                <a
                  href="/comm-voice-admin/wallet/"
                  className="color-blue-active o-85-hover"
                  onClick={(e) => e.preventDefault()}
                >
                  Add Funds to wallet
                </a>
              </div>
            </div>
          </div>
        </div>
        <hr className="mt-4" />
      </div>
    </div>
  );
}

export default ExtendedValidity;
