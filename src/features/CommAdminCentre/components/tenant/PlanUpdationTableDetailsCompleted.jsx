import { Link } from 'react-router-dom';
import React from 'react';

function PlanUpdationTableDetailsCompleted() {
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
      <div className="container-fluid">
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
                        Amount Paid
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
                        style={{ backgroundColor: '#0FA77933', color: '#0FA779' }}
                      >
                        Completed
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <h4 className="fs-14px fw-500 my-4">Payment Confirmation</h4>
              <div className="shadow-1 p-4 rounded" style={{ backgroundColor: '#E6F4E9' }}>
                <div className="d-flex gap-3">
                  <div>
                    <img src="/tenant/dark-green-circle-tick.svg" alt="" />
                  </div>
                  <div>
                    <h4 className="fs-14px fw-500 mb-3">
                      Payment of amount ₹5000.00 has been credited to Gsoft Account. And the plan
                      has been activated to the tenant.
                    </h4>
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <p className="fs-14px mb-1">Amount Paid: ₹2000</p>
                        <p className="fs-14px m-0">Payment Mode: Credit Card (VISA)</p>
                      </div>
                      <div className="col-md-6 mb-3">
                        <p className="fs-14px mb-1">Payment Date: 12/07/2024 4.30 AM</p>
                        <p className="fs-14px m-0">Transaction No: TXN09678TYNDIB989</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-3">
                  <a href="#/" className="fs-14px color-blue-active">
                    Payment Details
                  </a>
                </div>
              </div>
              <div className="my-5" style={{ backgroundColor: '#0000002B', height: '1px' }} />
              <div>
                <a href="/tenant/subscription-approval/" className="button__white">
                  Close
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default PlanUpdationTableDetailsCompleted;
