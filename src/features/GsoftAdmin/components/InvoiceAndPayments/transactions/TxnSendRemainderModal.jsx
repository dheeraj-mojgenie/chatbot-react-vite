import React from 'react';

function TxnSendRemainderModal({ show, onClose, onSubmit }) {
  return (
    <>
      <div
        className={`modal fade ${show ? 'show' : 'hiding'}`}
        style={{ display: show ? 'block' : '' }}
      >
        <div className="modal-dialog" style={{ maxWidth: '509px' }}>
          <div className="modal-content border-0 shadow-1 ">
            <div className="modal-body p-23px">
              <div className="d-flex align-items-top justify-content-end">
                <div>
                  <button type="button" className="btn-close" onClick={onClose} />
                </div>
              </div>
              <div className="d-flex align-items-center justify-content-center">
                <img src="/gsoft-admin-invoice-and-payment/success.svg" alt="" />
              </div>
              <p className="fs-16px fw-bolder text-center mt-3">Remainder mail has been sent!</p>

              <p className="fs-13px fw-400 m-0 text-center mt-3">
                You have been successfully delivered remainder mail for overdue Invoices to the
                customer.
              </p>

              <div>
                <div className="d-flex align-items-center justify-content-center gap-3 mt-4">
                  <button type="button" className="button__black" onClick={onSubmit}>
                    Done
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {show && <div className="modal-backdrop show" />}
    </>
  );
}

export default TxnSendRemainderModal;
