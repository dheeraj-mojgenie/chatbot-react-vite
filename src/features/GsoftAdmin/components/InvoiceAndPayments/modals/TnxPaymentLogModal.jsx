import React from 'react';

function TnxPaymentLogModal({ show, onClose, paymentDetails }) {
  return (
    <>
      <div className={`modal fade ${show ? 'show' : ''}`} style={{ display: show ? 'block' : '' }}>
        <div className="modal-dialog mx-auto" style={{ maxWidth: '548px', width: '100%' }}>
          <div className="modal-content border shadow-1">
            <div className="modal-body p-0">
              <div className="d-flex align-items-center justify-content-between p-23px pb-3">
                <div>
                  <h4 className="fs-16px fw-bolder m-0">Payment Info</h4>
                </div>
                <div>
                  <button type="button" className="btn-close" onClick={onClose} />
                </div>
              </div>
              <div>
                <div className="p-23px" style={{ backgroundColor: '#EBF0F4' }}>
                  <span
                    className="fs-14px d-inline-block px-2 py-1 rounded-1 mb-3"
                    style={{
                      backgroundColor:
                        paymentDetails?.status === 'failed' ? 'rgb(253, 220, 215)' : '#C5E9DD',
                    }}
                  >
                    Payment {paymentDetails?.status === 'failed' ? 'Failed' : 'completed'}
                  </span>
                  <h4 className="fs-16px fw-bolder mb-2">{paymentDetails?.amountPaid}</h4>
                  <p className="fs-13px mb-2">
                    Invoice No: <span className="fw-500">{paymentDetails?.invoiceNo}</span>
                  </p>
                  <p className="fs-13px mb-2">
                    Payment Date: <span className="fw-500">{paymentDetails?.paymentDate}</span>
                  </p>
                  <p className="fs-13px mb-2">
                    Payment Mode: <span className="fw-500">{paymentDetails?.paymentMode}</span>
                  </p>
                  <p className="fs-13px mb-2">
                    Transaction No: <span className="fw-500">{paymentDetails?.transactionNo}</span>
                  </p>
                  <div className="fs-13px bg-white mt-3 rounded border p-3 py-2">
                    Fund Added By:{' '}
                    <span className="fw-500">
                      {' '}
                      {paymentDetails?.fundAddedBy} ({paymentDetails?.fundAdderRole}){' '}
                    </span>
                  </div>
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

export default TnxPaymentLogModal;
