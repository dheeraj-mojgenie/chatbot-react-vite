import React from 'react';

function SubscriptionApprovalInvoiceModal({ isVisible, onClose }) {
  return (
    <>
      <div
        className={`modal fade ${isVisible ? 'show' : ''}`}
        id="subscription-approval-invoice-modal"
        style={{ display: isVisible ? 'block' : 'none' }}
      >
        <div className="modal-dialog" style={{ maxWidth: '852px', width: '100%' }}>
          <div className="modal-content border-0 shadow p-23px">
            <div className="modal-body">
              <div>
                <button
                  style={{ right: '-13px', top: '-14px' }}
                  type="button"
                  className="btn-close position-absolute"
                  onClick={onClose}
                />
              </div>
              <div className="d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center gap-3">
                  <div>
                    <h4 className="fs-24px fw-500 m-0">Invoice</h4>
                  </div>
                  <div>
                    <span
                      className="rounded px-2 py-1 fs-10px text-white"
                      style={{ backgroundColor: '#555555' }}
                    >
                      Unpaid
                    </span>
                  </div>
                  <div>
                    <button
                      type="button"
                      className="d-flex align-items-center p-0 bg-transparent border-0 fs-12px color-blue-active gap-1"
                    >
                      <img src="/tenant/download-icon-blue.svg" alt="" />
                      <span>Download</span>
                    </button>
                  </div>
                </div>
                <div>
                  <img src="/tenant/gsoft-logo-red.svg" alt="" />
                </div>
              </div>
              <div className="mt-4">
                <div className="row">
                  <div className="col-md-6 mb-3 mb-md-0">
                    <div>
                      <h4 className="d-flex align-items-center fs-13px fw-500">
                        <span style={{ flexBasis: '120px' }}>Invoice number</span>
                        <span>INV00256</span>
                      </h4>
                      <h4 className="d-flex align-items-center fs-13px fw-500">
                        <span style={{ flexBasis: '120px' }}>Date of issue</span>
                        <span>December 01, 2023</span>
                      </h4>
                      <h4 className="d-flex align-items-center fs-13px fw-500 mb-0">
                        <span style={{ flexBasis: '120px' }}>Due date</span>
                        <span>January 04, 2024</span>
                      </h4>
                    </div>
                  </div>
                  <div className="col-md-6 mb-3 mb-md-0">
                    <div>
                      <p className="fs-12px mb-1">Billing Period— Dec 21, 2023 to Jan 21, 2024</p>
                      <p className="fs-12px mb-0">Next Billing Date— Jan 21, 2024</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-5">
                <div className="row">
                  <div className="col-lg-4">
                    <div>
                      <h4 className="fs-12px fw-500 mb-2">GSoft Solutions LLC</h4>
                      <p className="fs-12px mb-2">Unit No. 203, World</p>
                      <p className="fs-12px mb-2">Trade Center, Infopark</p>
                      <p className="fs-12px mb-2">Kochi-682030 Tax</p>
                      <p className="fs-12px mb-0">no.:7864521123</p>
                    </div>
                  </div>
                  <div className="col-lg-4">
                    <div>
                      <h4 className="fs-12px fw-500 mb-2">Bill To.</h4>
                      <p className="fs-12px mb-2">Steven Paul</p>
                      <p className="fs-12px mb-2">957 North Street</p>
                      <p className="fs-12px mb-2">London Tax</p>
                      <p className="fs-12px mb-0">no.:7864521123</p>
                    </div>
                  </div>
                  <div className="col-lg-4">
                    <div>
                      <h4 className="fs-12px fw-500 mb-2">Ship To.</h4>
                      <p className="fs-12px mb-2">Steven Paul</p>
                      <p className="fs-12px mb-2">957 North Street</p>
                      <p className="fs-12px mb-2">London Tax</p>
                      <p className="fs-12px mb-0">no.:7864521123</p>
                    </div>
                  </div>
                </div>
              </div>
              <h4 className="mt-4 fs-17px fw-500">₹2500.00 due January 04, 2024</h4>
              <a href="#/" className="12px color-blue-active d-inline-block">
                Pay Now
              </a>
              <div className="mt-4">
                <table width="100%">
                  <thead>
                    <tr>
                      <th className="p-3 ps-0" style={{ borderBottom: '1px solid #0000003D' }}>
                        <h4 className="fs-13px fw-500 m-0">Description</h4>
                      </th>
                      <th className="p-3" style={{ borderBottom: '1px solid #0000003D' }}>
                        <h4 className="fs-13px fw-500 m-0">Unit</h4>
                      </th>
                      <th className="p-3" style={{ borderBottom: '1px solid #0000003D' }}>
                        <h4 className="fs-13px fw-500 m-0">Unit Price</h4>
                      </th>
                      <th className="p-3 pe-0" style={{ borderBottom: '1px solid #0000003D' }}>
                        <h4 className="fs-13px fw-500 m-0 text-end">Amount</h4>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="p-3 ps-0" style={{ borderBottom: '1px solid #0000003D' }}>
                        <h4 className="fs-13px fw-500 m-0">Subscriptions</h4>
                      </td>
                      <td className="p-3" style={{ borderBottom: '1px solid #0000003D' }} />
                      <td className="p-3" style={{ borderBottom: '1px solid #0000003D' }} />
                      <td className="p-3 pe-0" style={{ borderBottom: '1px solid #0000003D' }} />
                    </tr>
                    <tr>
                      <td className="p-3 ps-0" style={{ borderBottom: '1px solid #0000003D' }}>
                        <p className="fs-13px m-0">Professional Gsoft Comm Chat (monthly)</p>
                      </td>
                      <td className="p-3" style={{ borderBottom: '1px solid #0000003D' }}>
                        <p className="fs-13px m-0">1</p>
                      </td>
                      <td className="p-3" style={{ borderBottom: '1px solid #0000003D' }}>
                        <p className="fs-13px m-0">₹100.00</p>
                      </td>
                      <td className="p-3 pe-0" style={{ borderBottom: '1px solid #0000003D' }}>
                        <p className="fs-13px m-0 text-end">₹1500.00</p>
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 ps-0" style={{ borderBottom: '1px solid #0000003D' }}>
                        <p className="fs-13px m-0">Professional Gsoft Comm Voice (monthly)</p>
                      </td>
                      <td className="p-3" style={{ borderBottom: '1px solid #0000003D' }}>
                        <p className="fs-13px m-0">1</p>
                      </td>
                      <td className="p-3" style={{ borderBottom: '1px solid #0000003D' }}>
                        <p className="fs-13px m-0">₹100.00</p>
                      </td>
                      <td className="p-3 pe-0" style={{ borderBottom: '1px solid #0000003D' }}>
                        <p className="fs-13px m-0 text-end">₹1400.00</p>
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 ps-0" style={{ borderBottom: '1px solid #0000003D' }}>
                        <h4 className="fs-13px fw-500 m-0">Purchases</h4>
                      </td>
                      <td className="p-3" style={{ borderBottom: '1px solid #0000003D' }} />
                      <td className="p-3" style={{ borderBottom: '1px solid #0000003D' }} />
                      <td className="p-3 pe-0" style={{ borderBottom: '1px solid #0000003D' }} />
                    </tr>
                    <tr>
                      <td className="p-3 ps-0" style={{ borderBottom: '1px solid #0000003D' }}>
                        <p className="fs-13px m-0">Virtual number purchase last month</p>
                      </td>
                      <td className="p-3" style={{ borderBottom: '1px solid #0000003D' }}>
                        <p className="fs-13px m-0">200</p>
                      </td>
                      <td className="p-3" style={{ borderBottom: '1px solid #0000003D' }}>
                        <p className="fs-13px m-0">₹2.00</p>
                      </td>
                      <td className="p-3 pe-0" style={{ borderBottom: '1px solid #0000003D' }}>
                        <p className="fs-13px m-0 text-end">₹400.00</p>
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 ps-0">
                        <p className="fs-13px m-0" />
                      </td>
                      <td className="p-3" style={{ borderBottom: '1px solid #0000003D' }}>
                        <p className="fs-13px m-0">Subtotal</p>
                      </td>
                      <td className="p-3" style={{ borderBottom: '1px solid #0000003D' }}>
                        <p className="fs-13px m-0" />
                      </td>
                      <td className="p-3 pe-0" style={{ borderBottom: '1px solid #0000003D' }}>
                        <p className="fs-13px m-0 text-end">₹1900.00</p>
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 ps-0">
                        <p className="fs-13px m-0" />
                      </td>
                      <td className="p-3" style={{ borderBottom: '1px solid #0000003D' }}>
                        <p className="fs-13px m-0">CGST @ 9%</p>
                      </td>
                      <td className="p-3" style={{ borderBottom: '1px solid #0000003D' }}>
                        <p className="fs-13px m-0" />
                      </td>
                      <td className="p-3 pe-0" style={{ borderBottom: '1px solid #0000003D' }}>
                        <p className="fs-13px m-0 text-end">₹190.00</p>
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 ps-0">
                        <p className="fs-13px m-0" />
                      </td>
                      <td className="p-3" style={{ borderBottom: '1px solid #0000003D' }}>
                        <p className="fs-13px m-0">SGST @ 9%</p>
                      </td>
                      <td className="p-3" style={{ borderBottom: '1px solid #0000003D' }}>
                        <p className="fs-13px m-0" />
                      </td>
                      <td className="p-3 pe-0" style={{ borderBottom: '1px solid #0000003D' }}>
                        <p className="fs-13px m-0 text-end">₹190.00</p>
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3 ps-0">
                        <p className="fs-13px m-0" />
                      </td>
                      <td className="p-3" style={{ borderBottom: '1px solid #0000003D' }}>
                        <p className="fs-13px m-0 fw-500">Amount Due</p>
                      </td>
                      <td className="p-3" style={{ borderBottom: '1px solid #0000003D' }}>
                        <p className="fs-13px m-0" />
                      </td>
                      <td className="p-3 pe-0" style={{ borderBottom: '1px solid #0000003D' }}>
                        <p className="fs-13px m-0 fw-500 text-end">₹2280.00</p>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <p className="mt-4 mb-0 fs-12px">
                  <span className="fw-500">Note:</span> This is computer generated receipt and does
                  not require physical signature.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop fade show" style={{ display: isVisible ? 'block' : 'none' }} />
    </>
  );
}

export default SubscriptionApprovalInvoiceModal;
