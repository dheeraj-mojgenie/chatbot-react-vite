import React from 'react';

function ChangePlanDetails() {
  return (
    <div className="shadow-1 border p-30px rounded mt-4">
      <div className="current-plan-outer d-flex align-items-sm-center gap-4">
        <div className="">
          <div className="d-flex gap-3 align-items-center">
            <div>
              <p className="fs-13px m-0">Current Plan</p>
              <div className="d-flex align-items-center gap-2">
                <h4 className="fs-18px m-0 fw-bolder">Essential</h4>
                <img
                  src="/sub-and-billing/check-green-round.svg"
                  alt=""
                  style={{ width: '20px' }}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="">
          <div className="d-flex gap-5 align-items-top">
            <div>
              <p className="fs-13px m-0">Next Billing Date</p>
              <p className="fs-13px m-0 mt-1">31 Sept 2024</p>
            </div>
          </div>
        </div>
        <div className="">
          <div>
            <p className="fs-13px m-0">Start Date: 12/4/2024</p>
            <p className="fs-13px m-0 mt-1">End Date: 12/10/2024</p>
          </div>
        </div>
        <div className="d-flex gap-3 align-items-center overdue-bg p-3 rounded">
          <div>
            <img src="/tenant/overdue.svg" alt="" />
          </div>
          <div className="d-flex gap-2">
            <p className="fs-13px m-0 pay-ovrdew">You have payment overdue</p>
            <p className="fs-13px m-0 due-amount fw-500">₹6000.00</p>
          </div>
          <div>
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
              }}
            >
              Send mail Intimation
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChangePlanDetails;
