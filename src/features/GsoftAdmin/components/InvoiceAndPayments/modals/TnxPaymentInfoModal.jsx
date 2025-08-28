import React from 'react';

function TnxPaymentInfoModal({ show, onClose, paymentDetails }) {
  return (
    <>
      <div
        className={`offcanvas offcanvas-end ${show ? 'show' : 'hiding'}`}
        style={{ maxWidth: '680px', width: '100%' }}
      >
        <div className="p-4">
          <div className="d-flex align-items-center justify-content-between mb-4">
            <div>
              <h4 className="fs-16px fw-500 m-0">Payment Details</h4>
            </div>
            <div>
              <button type="button" className="btn-close text-reset" onClick={onClose} />
            </div>
          </div>
          <div className="rounded-2 p-4" style={{ backgroundColor: '#EEFAFA' }}>
            <div className="d-flex align-items-center justify-content-between mb-3">
              <div>
                <h4 className="fs-14px fw-500 m-0">
                  Payment {paymentDetails?.status === 'done' ? 'Completed' : 'Not Completed'}{' '}
                </h4>
              </div>
              <div>
                <span
                  className="fs-12px rounded px-2 py-1 d-inline-block"
                  style={{ backgroundColor: '#DDEEE9', color: '#0FA779' }}
                >
                  {paymentDetails?.status === 'done' ? 'Completed' : 'Not Completed'}
                </span>
              </div>
            </div>
            <h4 className="mb-3 fs-22px fw-bolder">{paymentDetails?.amountPaid}</h4>
            <p className="fs-13px mb-3">
              Reference No: <span className="fw-500">{paymentDetails?.refNo}</span>{' '}
            </p>
            <p className="fs-13px mb-3">
              Invoice No: <span className="fw-500">{paymentDetails?.invoiceNo}</span>{' '}
            </p>
            <p className="fs-13px mb-3">
              Payment Date: <span className="fw-500">{paymentDetails?.paymentDate}</span>{' '}
            </p>
            <p className="fs-13px mb-3">
              Payment Mode: <span className="fw-500">{paymentDetails?.paymentMode}</span>{' '}
            </p>

            <div className="bg-white rounded-2 p-3">
              <p className="fs-13px mb-2 text-secondary">Fund Added By</p>
              <p className="fs-13px text-secondary m-0">
                <span className="fw-500">{paymentDetails?.fundAddedBy}</span> (
                {paymentDetails?.fundAdderRole}){' '}
              </p>
            </div>
          </div>
        </div>
      </div>
      {show && <div className="modal-backdrop show" />}
    </>
  );
}

export default TnxPaymentInfoModal;
