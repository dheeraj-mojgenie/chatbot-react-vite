import React, { useCallback } from 'react';

function CurrentPlanDetails() {
  const handlePreventDefault = useCallback((e) => {
    e.preventDefault();
  }, []);

  return (
    <div className="shadow-1 border p-30px rounded mt-4">
      <div className="current-plan-outer d-flex align-items-sm-start">
        <div className="current-plan-items">
          <div className="d-flex gap-3 mb-4 align-items-center">
            <div>
              <p className="fs-13px m-0">Current Plan</p>
              <div className="d-flex align-items-center gap-2">
                <h4 className="fs-18px m-0 fw-bolder">_</h4>
                <img
                  src="/sub-and-billing/check-green-round.svg"
                  alt=""
                  style={{ width: '20px' }}
                />
              </div>
            </div>
          </div>
          <div className="d-flex gap-5 align-items-top">
            <div>
              <p className="fs-13px m-0">Monthly billing</p>
              <p className="fs-13px m-0 fw-500">_/_/_ </p>
            </div>
            <div>
              <a
                className="subscription-edit-billing-button color-blue-active rounded-2 px-4 py-2 fs-12px fw-500 d-inline-block"
                href="#/"
                onClick={handlePreventDefault}
              >
                Edit billing
              </a>
            </div>
          </div>
          <div className="mt-4">
            <div className="fs-14px">
              <b className="fs-bolder">_</b> of <b className="fs-bolder">_</b>
            </div>
            <p className="fs-12px m-0 mb-1">Virtual Numbers Consumed</p>
            <div className="subscription-progress" />
            <p className="fs-12px m-0 mt-1">
              <span className="fw-medium">0%</span> consumed
            </p>
          </div>
          <div>
            <a
              href="#/"
              className="fs-13px o-85-hover mt-2 d-inline-block"
              style={{ color: '#2D50C8' }}
              onClick={handlePreventDefault}
            >
              View detailed usage
            </a>
          </div>
        </div>
        <div className="current-plan-items">
          <div className="p-3 rounded mb-4" style={{ backgroundColor: '#DFF7FF', width: '90%' }}>
            <div className="d-flex gap-4 flex-wrap">
              <span className="fs-13px text-secondary">
                Agents - <span className="fw-medium text-primary">_</span>
              </span>
              <span className="fs-13px text-secondary">
                Virtual Numbers - <span className="fw-medium text-primary">_</span>
              </span>
            </div>
            <div className="mt-2">
              <span className="fs-13px text-secondary">
                Channels - <span className="fw-medium text-primary">_</span>
              </span>
            </div>
          </div>
          <h4 className="fs-18px fw-500 mt-0">₹ _</h4>
          <p className="m-0">
            Next renewal in <span className="fw-medium">_</span> days
          </p>
          <p className="m-0">
            Last Payment: <span className="fw-medium">₹_</span>
          </p>
          <div className="mt-3">
            <a href="#/" className="d-inline-block color-blue-active o-85-hover">
              View last Invoice
            </a>
            <span className="d-inline-block mx-3">|</span>
            <a href="#/" className="d-inline-block color-blue-active o-85-hover">
              View All Invoices
            </a>
          </div>
        </div>
        <div className="current-plan-items billing-address-outer">
          <div className="d-flex justify-content-between ">
            <span className="fs-14px fw-500 text-primary">Billing Address</span>
            <a
              href="#/"
              data-bs-toggle="modal"
              data-bs-target="#BillingAddressModal"
              className="fs-14px color-blue-active o-85-hover"
              onClick={handlePreventDefault}
            >
              Edit address
            </a>
          </div>
          <ul className="mt-3">
            <li className="fs-13px mb-1">_</li>
            <li className="fs-13px mb-1">_</li>
            <li className="fs-13px mb-1">_</li>
          </ul>
          <div className="my-4" style={{ height: '1px', background: '#C3CEE9' }} />
          <div className="d-flex justify-content-between mt-4 mt-sm-0">
            <div>
              <h4 className="fs-13px fw-500">Payment information</h4>
              <div className="d-flex gap-3 align-items-center">
                <div className="fs-13px fw-500">XXXX-XXXX-XXXX-XXXX</div>
                <div>
                  <img src="/sub-and-billing/visa.svg" alt="" />
                </div>
              </div>
            </div>
            <div>
              <a
                className="subscription-edit-billing-button color-blue-active rounded-2 px-4 py-2 fs-12px fw-500 d-inline-block"
                href="#/"
                onClick={handlePreventDefault}
              >
                Change
              </a>
            </div>
          </div>
          <div>
            <a
              href="#/"
              className="fs-13px o-85-hover mt-2 d-inline-block"
              style={{ color: '#2D50C8' }}
              onClick={handlePreventDefault}
            >
              Payment history
            </a>
          </div>
        </div>
        <div className="ipad-view-address d-none">
          <div className="row px-3 mt-3">
            <div className="col-sm-6 p-0">
              <div className="pe-4">
                <div className="d-flex justify-content-between">
                  <span className="fs-14px text-primary fw-medium">Billing Address</span>
                  <a
                    href="#/"
                    data-bs-toggle="modal"
                    data-bs-target="#BillingAddressModal"
                    className="fs-14px color-blue-active o-85-hover"
                    onClick={handlePreventDefault}
                  >
                    Edit address
                  </a>
                </div>
                <ul className="mt-3">
                  <li className="fs-13px mb-1">Harish Kandoth</li>
                  <li className="fs-13px mb-1">Dubai Dubai</li>
                  <li className="fs-13px mb-1">Dubai Dubai</li>
                  <li className="fs-13px mb-1">AE 242722</li>
                </ul>
              </div>
            </div>
            <div className="col-sm-6 p-0">
              <div className="d-flex justify-content-between">
                <div>
                  <h4 className="fs-16px fw-500">Payment information</h4>
                  <div className="d-flex gap-3 align-items-center">
                    <div className="fs-12px">XXXX-XXXX-XXXX-XXXX</div>
                    <div>
                      <img src="/sub-and-billing/visa.svg" alt="" />
                    </div>
                  </div>
                </div>
                <div>
                  <a
                    className="subscription-edit-billing-button color-blue-active rounded-2 px-4 py-2 fs-12px fw-500 d-inline-block"
                    href="#/"
                    onClick={handlePreventDefault}
                  >
                    Change
                  </a>
                </div>
              </div>
              <div>
                <a
                  href="#/"
                  className="fs-13px o-85-hover mt-2 d-inline-block"
                  style={{ color: '#2D50C8' }}
                  onClick={handlePreventDefault}
                >
                  Payment history
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CurrentPlanDetails;
