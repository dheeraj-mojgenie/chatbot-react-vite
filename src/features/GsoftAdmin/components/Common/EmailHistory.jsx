import React from 'react';
import EmailHistoryList from './EmailHistoryList';

function EmailHistory() {
  return (
    <div
      className="offcanvas offcanvas-end"
      tabIndex="-1"
      id="emailHistoryOffcanvas"
      aria-labelledby="offcanvasRightLabel"
      style={{ maxWidth: '500px', width: '100%' }}
    >
      <div className="offcanvas-header pb-0 subscribe__one px-4 pt-4 mb-3">
        <h5 id="offcanvasRightLabel">Email History</h5>
        <button
          type="button"
          className="btn-close text-reset"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
        />
      </div>
      <div className="offcanvas-header pb-0 subscribe__two d-none px-4 pt-4">
        <h5 id="offcanvasRightLabel">
          <img
            className="me-2 subscribe__cancel__button cursor-pointer"
            src="/analytics__images/back__arrow.svg"
            alt=""
          />
          <span>Add Subscription</span>
        </h5>
        <button
          type="button"
          className="btn-close text-reset"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
        />
      </div>

      <div className="offcanvas-body pt-0 px-4">
        <div className="d-flex align-items-center justify-content-between gap-3 mb-2">
          <select className="form-select border-0 bg-white" aria-label="" defaultValue="all-customers">
            <option value="all-customers">All Customers</option>
            <option value="1">Customer 1</option>
            <option value="2">Customer 2</option>
          </select>
          <select className="form-select border-0 bg-white" aria-label="" defaultValue="last-30-days">
            <option value="last-30-days">Last 30 days</option>
            <option value="1">Last 20 days</option>
            <option value="2">Last 10 days</option>
          </select>
          <select className="form-select border-0 bg-white" aria-label="" defaultValue="all-type">
            <option value="all-type">All Type</option>
            <option value="1">Type 1</option>
          </select>
        </div>

        <EmailHistoryList
          subject="Sent formal mail remainder to the customer"
          id="Tnt-0000133"
          mail="Formal Mail"
          date="23 Jun 2023"
        />
        <EmailHistoryList
          subject="Sent formal mail remainder to the customer"
          id="Tnt-0000134"
          mail="Demand Mail"
          date="23 Jun 2023"
        />

        <EmailHistoryList
          subject="Sent formal mail remainder to the customer"
          id="Tnt-0000133"
          mail="Legal Mail"
          date="23 Jun 2023"
        />
        <EmailHistoryList
          subject="Sent formal mail remainder to the customer"
          id="Tnt-0000133"
          mail="Formal Mail"
          date="23 Jun 2023"
        />
      </div>
    </div>
  );
}

export default EmailHistory;
