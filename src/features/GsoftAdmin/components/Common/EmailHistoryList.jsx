import React from 'react';

function EmailHistoryList({ subject, id, mail, date }) {
  return (
    <div
      className="d-flex gap-3 p-3 rounded-3 mb-2"
      style={{ background: '#ECFAFF', border: '1px solid #1E7BE52B' }}
    >
      <div className="pt-1">
        <img src="/gsoft-admin-invoice-and-payment/email.svg" alt="" />
      </div>
      <div className="d-flex flex-column gap-1">
        <p className="mb-0 text-primary">{subject}</p>
        <p className="mb-0">
          <span>id:</span> <span className="color-blue-active">{id}</span>
        </p>
        <p className="mb-0 text-secondary mt-1">
          <span>{mail}</span> | {date}
        </p>
      </div>
    </div>
  );
}

export default EmailHistoryList;
