import React from 'react';

function InvoicePaymentTabContent({ isUpdating, formik }) {
  return (
    <div>
      <h4 className="fs-14px fw-500 mb-3">Invoice & Payments</h4>
      <div className="border shadow-1 p-4 rounded mb-4">
        <h4 className="fs-14px fw-500 mb-3">Auto Archive Invoice</h4>
        <div className="d-flex align-items-center gap-2 flex-wrap">
          <p className="m-0 fs-13px">Auto Archive of Invoices after</p>
          <input
            type="text"
            className="form-control bg-white"
            name="archiveAfterDays"
            value={formik?.values?.archiveAfterDays}
            onChange={formik?.handleChange}
            style={{ width: '100px' }}
          />
          <p className="m-0 fs-13px">days it publishes.</p>
        </div>
      </div>
      <div className="d-flex gap-3">
        <button
          type="button"
          className="button__black"
          disabled={isUpdating}
          onClick={formik?.handleSubmit}
        >
          {isUpdating ? 'Saving...' : 'Save'}
        </button>
        <button
          type="button"
          className="button__white"
          onClick={(e) => {
            e.preventDefault();
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default InvoicePaymentTabContent;
