import React from 'react';
import Checkbox from '../../Common/Checkbox';

function TransactionTable({
  selectedAll,
  setSelectAll,
  bulkSelectedIds,
  handleBulkSelectedIds,
  setShowModal,
  data,
  isLoading,
}) {
  return (
    <div className="responsive-table">
      <table width="100%">
        <thead>
          <tr>
            <td className="border-bottom p-3 ps-0">
              <h4 className="fs-13px fw-500 m-0 d-flex align-items-center gap-2">
                <Checkbox
                  id="checkbox-header"
                  checked={selectedAll}
                  onChange={() => setSelectAll(data)}
                  value="select-all"
                  key="header-checkbox"
                />
                Ref. No
              </h4>
            </td>
            <td className="border-bottom p-3">
              <h4 className="fs-13px fw-500 m-0">Payment Date</h4>
            </td>
            <td className="border-bottom p-3">
              <h4 className="fs-13px fw-500 m-0">Customer Id</h4>
            </td>
            <td className="border-bottom p-3">
              <h4 className="fs-13px fw-500 m-0">Payment Mode</h4>
            </td>
            <td className="border-bottom p-3">
              <h4 className="fs-13px fw-500 m-0">Amount Paid</h4>
            </td>
            <td className="border-bottom p-3">
              <h4 className="fs-13px fw-500 m-0">Tax Amount</h4>
            </td>
            <td className="border-bottom p-3">
              <h4 className="fs-13px fw-500 m-0">Invoice No</h4>
            </td>
            <td className="border-bottom p-3">
              <h4 className="fs-13px fw-500 m-0">Status</h4>
            </td>
            <td className="border-bottom p-3 pe-0" />
          </tr>
        </thead>
        <tbody>
          {!isLoading &&
            data?.map((item, index) => (
              <tr key={`transaction-row-${index}`}>
                <td className="border-bottom p-3 ps-0">
                  <div className="d-flex align-items-center gap-2">
                    <div>
                      <Checkbox
                        id={`checkbox-${index}`}
                        checked={bulkSelectedIds.includes(parseInt(item?.id, 10))}
                        onChange={() => handleBulkSelectedIds(item.id)}
                        value={item?.id || index}
                        key={`checkbox-${index}`}
                      />
                    </div>
                    <div>
                      <a
                        href="#/"
                        onClick={(e) => {
                          e.preventDefault();
                          setShowModal({
                            isVisible: true,
                            type: 'tnx-reference-modal',
                            transactionData: item,
                          });
                        }}
                        className="fs-13px color-blue-active"
                      >
                        {item.refNo}
                      </a>
                    </div>
                  </div>
                </td>
                <td className="p-3 border-bottom">
                  <p className="m-0 fs-13px">{item.paymentDate}</p>
                </td>
                <td className="p-3 border-bottom">
                  <a
                    href="#/"
                    className="color-blue-active"
                    onClick={(e) => {
                      e.preventDefault();
                    }}
                  >
                    {item.customerId}
                  </a>
                </td>
                <td className="p-3 border-bottom">
                  <p className="m-0 fs-13px">{item.paymentMode}</p>
                </td>
                <td className="p-3 border-bottom">
                  <p className="m-0 fs-13px">{item.amountPaid}</p>
                </td>
                <td className="p-3 border-bottom">
                  <p className="m-0 fs-13px">{item.taxAmount}</p>
                </td>
                <td className="p-3 border-bottom">
                  <a
                    href="#/"
                    className="color-blue-active"
                    onClick={(e) => {
                      e.preventDefault();
                      setShowModal({
                        isVisible: true,
                        type:
                          item.paymentMode === 'AutoPay'
                            ? 'transactions-ledger-modal'
                            : 'reference-modal',
                        transactionData: item,
                      });
                    }}
                  >
                    {item.invoiceNo}
                  </a>
                </td>
                <td className="p-3 py-0 border-bottom">
                  {item.status === 'done' && (
                    <span
                      className="d-inline-block px-2 py-1 rounded fs-12px"
                      style={{ backgroundColor: '#BCF1E0', color: '#0D5C16' }}
                    >
                      Done
                    </span>
                  )}
                  {item.status === 'failed' && (
                    <span
                      className="d-inline-block px-2 py-1 rounded fs-12px"
                      style={{ backgroundColor: '#FDDCD7', color: '#962424' }}
                    >
                      Failed
                    </span>
                  )}
                </td>

                <td className="p-3 border-bottom pe-0" align="right">
                  <div className="d-flex align-items-center gap-3 justify-content-end">
                    <div className="dropdown">
                      <button
                        className="border-0 p-0 bg-transparent"
                        type="button"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                      >
                        <img src="/campaign-agent/vertical-three-dot.svg" alt="" />
                      </button>

                      {item.status === 'done' && (
                        <ul className="dropdown-menu p-2">
                          <li>
                            <button
                              type="button"
                              className="dropdown-item px-3 py-2"
                              onClick={(e) => {
                                e.preventDefault();
                                setShowModal({
                                  isVisible: true,
                                  type: 'tnx-payment-info-modal',
                                  paymentDetails: item,
                                });
                              }}
                            >
                              Payment Info
                            </button>
                          </li>
                          <li>
                            <button
                              type="button"
                              className="dropdown-item px-3 py-2"
                              onClick={(e) => {
                                e.preventDefault();
                                setShowModal({
                                  isVisible: true,
                                  type: 'tnx-send-invoice-again-modal',
                                  invoiceDetails: item,
                                });
                              }}
                            >
                              Send Invoice Again
                            </button>
                          </li>
                          <li>
                            <button
                              type="button"
                              className="dropdown-item px-3 py-2"
                              onClick={(e) => {
                                e.preventDefault();
                              }}
                            >
                              View Invoice
                            </button>
                          </li>
                          <li>
                            <button
                              type="button"
                              className="dropdown-item px-3 py-2"
                              id="invoice-archive-button"
                              onClick={(e) => {
                                e.preventDefault();
                              }}
                            >
                              Download Invoice
                            </button>
                          </li>
                        </ul>
                      )}
                      {item.status === 'failed' && (
                        <ul className="dropdown-menu p-2">
                          <li>
                            <button
                              type="button"
                              className="dropdown-item px-3 py-2"
                              onClick={(e) => {
                                e.preventDefault();
                                setShowModal({
                                  isVisible: true,
                                  type: 'tnx-payment-log-modal',
                                  paymentDetails: item,
                                });
                              }}
                            >
                              Payment Log
                            </button>
                          </li>
                          <li>
                            <button
                              type="button"
                              className="dropdown-item px-3 py-2"
                              onClick={(e) => {
                                e.preventDefault();
                                setShowModal({
                                  isVisible: true,
                                  type: 'tnx-send-remainder-mail-modal',
                                  paymentDetails: item,
                                });
                              }}
                            >
                              Send Remainder
                            </button>
                          </li>
                        </ul>
                      )}
                    </div>
                  </div>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionTable;
