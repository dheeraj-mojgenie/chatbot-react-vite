import React from 'react';

function TnxReferenceModal({ show, onClose, setActivePage, transactionData }) {
  return (
    <>
      <div className={`modal fade ${show ? 'show' : ''}`} style={{ display: show ? 'block' : '' }}>
        <div className="modal-dialog mx-auto" style={{ maxWidth: '500px', width: '100%' }}>
          <div className="modal-content border shadow-1">
            <div className="modal-body p-0">
              <div className="d-flex align-items-center justify-content-between p-23px pb-3">
                <div>
                  <h4 className="fs-16px fw-bolder m-0">{transactionData?.refNo}</h4>
                </div>
                <div>
                  <button type="button" className="btn-close" onClick={onClose} />
                </div>
              </div>
              <div>
                <div className="p-23px" style={{ backgroundColor: '#F2F8FF' }}>
                  <div className="row">
                    <div className="col-lg-4">
                      <p className="text-secondary fs-13px mb-1">Reference No.</p>
                      <p className="text-primary fs-13px mb-1">{transactionData?.refNo}</p>
                    </div>
                    <div className="col-lg-4 mt-4 mt-lg-0">
                      <p className="text-secondary fs-13px mb-1">Customer Id</p>
                      <p className="color-blue-active fs-13px mb-1">
                        {transactionData?.customerId}
                      </p>
                    </div>
                    <div className="col-lg-4 mt-4 mt-lg-0">
                      <p className="text-secondary fs-13px mb-1">Amount Demanded </p>
                      <p className="text-primary fs-13px mb-1">{transactionData?.amountPaid}</p>
                    </div>
                    <div className="col-lg-4 mt-4">
                      <p className="text-secondary fs-13px mb-1">Amount Received</p>
                      <p className="text-primary fs-13px mb-1">{transactionData?.amountPaid}</p>
                    </div>
                    <div className="col-lg-4 mt-4">
                      <p className="text-secondary fs-13px mb-1">Tax Amount</p>
                      <p className="text-primary fs-13px mb-1">{transactionData?.taxAmount}</p>
                    </div>
                    <div className="col-lg-4 mt-4">
                      <p className="text-secondary fs-13px mb-1">Amount Received On</p>
                      <p className="text-primary fs-13px mb-1">{transactionData?.paymentDate}</p>
                    </div>
                    <div className="col-lg-4 mt-4">
                      <p className="text-secondary fs-13px mb-1">Amount Updated On</p>
                      <p className="text-primary fs-13px mb-1">{transactionData?.paymentDate}</p>
                    </div>
                    <div className="col-lg-4 mt-4">
                      <p className="text-secondary fs-13px mb-1">Payment Mode</p>
                      <p className="text-primary fs-13px mb-1">{transactionData?.paymentMode}</p>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-6">
                      <div className="fs-13px bg-white mt-4 rounded border p-2 pe-4 mb-2">
                        <div className="d-flex justify-content-between align-items-center">
                          <div className="d-flex align-items-center gap-3">
                            <button
                              type="button"
                              className="bg-blue-active filter__collapse__button border-0 p-0"
                            >
                              <img
                                src="/gsoft-admin-invoice-and-payment/inv-icn.svg"
                                alt=""
                                style={{ width: '17px' }}
                              />
                            </button>
                            <p className="fs-13px mb-0 fw-500">
                              Invoice - {transactionData?.invoiceNo}
                            </p>
                          </div>
                          <div className="d-flex gap-3">
                            <a href="#/">
                              <img src="/gsoft-admin-invoice-and-payment/share.svg" alt="" />
                            </a>
                            <a href="#/">
                              <img src="/gsoft-admin-invoice-and-payment/download.svg" alt="" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {transactionData?.paymentMode !== 'AutoPay' && (
                    <>
                      <p className="fs-14px fw-medium mt-3">Advanced Ledger Updation</p>
                      <div className="p-2 rounded ps-3" style={{ backgroundColor: '#FFE2ABB2' }}>
                        <div className="d-flex justify-content-between align-items-center rounded-3">
                          <p className="fs-13px mb-0">
                            Update the amount in the tenant’s ledger against the payment.
                          </p>
                          <button
                            type="button"
                            className="button__black"
                            onClick={(e) => {
                              e.preventDefault();
                              setActivePage({ isVisible: true, type: 'advanced-ledger' });
                              onClose();
                            }}
                          >
                            Add Entry
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                  <hr />
                  <div>
                    <button type="button" className="button__white" onClick={onClose}>
                      Close
                    </button>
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

export default TnxReferenceModal;
