import React from 'react';
import PaymentInfoModal from '../modals/PaymentInfoModal';
import '../../../../../styles/scss/pages/campaigns-agent/campaigns-agent.scss';
import '../../../../../styles/scss/pages/campaigns/campaign__scroll.scss';
import '../../../../../styles/scss/pages/tenant/button.scss';
import '../../../../../styles/scss/pages/gsoft-admin-invoice-and-payment/style.scss';

const tableData = [
  {
    type: 'row',
    account: 'Opening Balance',
    debit: '₹50000.00',
    credit: '₹0.00',
  },
  {
    type: 'row',
    account: 'Security Deposit. Neft trfr',
    debit: '₹0.00',
    credit: '₹50000.00',
  },
  {
    type: 'list',
    account: ['Opening Balance', 'Year end Processing'],
    debit: '',
    credit: '',
  },
  {
    type: 'total',
    account: 'Total',
    debit: '₹50000.00',
    credit: '₹50000.00',
  },
];

function AdvLedgerDetails({ setActivePage, entriesData, handleBulkExport }) {
  return (
    <>
      <div className="d-flex align-items-center justify-content-between mb-3">
        <div>
          <h4 className="fs-15px fw-500 m-0 d-flex align-items-center gap-3">
            <a
              href="#/"
              className="boxed-icon"
              id="back-button"
              onClick={(e) => {
                e.preventDefault();
                setActivePage({ isVisible: true, type: 'advanced-ledger' });
              }}
            >
              <img src="/sub-and-billing/arrow-left-with-tail.svg" alt="" />
            </a>
            <span>
              <span className="">Advanced Ledger:</span> {entriesData?.ledgerId}
            </span>
          </h4>
        </div>
        <div className="d-flex align-items-center gap-3">
          <div className="dropdown">
            <button
              type="button"
              className="button__white button__equal__width"
              id="dropdownMenuButton"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <img src="/gsoft-admin-invoice-and-payment/3-dot-horizontal.svg" alt="" />
            </button>
            <ul className="dropdown-menu p-2" aria-labelledby="dropdownMenuButton">
              <li className="dropdown-submenu">
                <button
                  type="button"
                  className="dropdown-item px-3 py-2 dropdown-toggle d-flex align-items-center justify-content-between"
                  href="#/"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  onClick={(e) => {
                    e.preventDefault();
                    handleBulkExport('all');
                  }}
                >
                  <span>Export</span>
                  <img
                    src="/call-flows-hours/CaretDown.svg"
                    alt=""
                    style={{ transform: 'rotate(-90deg)' }}
                  />
                </button>
                <ul className="dropdown-menu p-2">
                  <li>
                    <a
                      className="dropdown-item px-3 py-2"
                      href="#/"
                      onClick={(e) => {
                        e.preventDefault();
                        handleBulkExport('pdf');
                      }}
                    >
                      PDF
                    </a>
                  </li>
                  <li>
                    <a
                      className="dropdown-item px-3 py-2"
                      href="#/"
                      onClick={(e) => {
                        e.preventDefault();
                        handleBulkExport('excel');
                      }}
                    >
                      Excel
                    </a>
                  </li>
                  <li>
                    <a
                      className="dropdown-item px-3 py-2"
                      href="#/"
                      onClick={(e) => {
                        e.preventDefault();
                        handleBulkExport('csv');
                      }}
                    >
                      CSV
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="mt-3 p-4 rounded" style={{ backgroundColor: '#E9F1FE' }}>
        <div className="d-flex flex-wrap justify-content-between">
          <div>
            <label htmlFor="" className="mb-1 fs-13px text-secondary d-block">
              Ledger Id
            </label>
            <p className="m-0 fs-13px">{entriesData?.ledgerId}</p>
          </div>
          <div>
            <label htmlFor="" className="mb-1 fs-13px text-secondary d-block">
              Date
            </label>
            <p className="m-0 fs-13px">{entriesData?.date}</p>
          </div>
          <div>
            <label htmlFor="" className="mb-1 fs-13px text-secondary d-block">
              Auto Generated
            </label>
            {entriesData?.autoGen?.toLowerCase() === 'yes' ? (
              <img src="/gsoft-admin-invoice-and-payment/tick-green.svg" alt="" />
            ) : (
              <img src="/gsoft-admin-invoice-and-payment/cross.svg" alt="" />
            )}
          </div>
          <div>
            <label htmlFor="" className="mb-1 fs-13px text-secondary d-block">
              Tenant Id
            </label>
            <p className="m-0 fs-13px">{entriesData?.tenantId}</p>
          </div>
          <div>
            <label htmlFor="" className="mb-1 fs-13px text-secondary d-block">
              Created By
            </label>
            <p className="m-0 fs-13px">{entriesData?.createdBy}</p>
          </div>
          {entriesData?.autoGen?.toLowerCase() !== 'yes' && (
            <div>
              <label htmlFor="" className="mb-1 fs-13px text-secondary d-block">
                Updated On
              </label>
              <p className="m-0 fs-13px">{entriesData?.date}</p>
            </div>
          )}
        </div>
      </div>
      <p className="mt-3 mb-3 fs-13px">
        Description: <span className="fw-500">Security Deposit. Neft trfr</span>{' '}
      </p>
      <div
        className="responsive-table border rounded overflow-hidden shadow-1"
        style={{
          borderBottomLeftRadius: '10px !important',
          borderBottomRightRadius: '10px !important',
        }}
      >
        <table width="100%">
          <thead>
            <tr>
              <td className="p-3 border-bottom fw-500">Account</td>
              <td className="p-3 border-bottom fw-500" align="right">
                Debit Amount
              </td>
              <td className="p-3 border-bottom fw-500" align="right">
                Credit Amount
              </td>
            </tr>
          </thead>
          <tbody>
            {tableData.map((item, index) => {
              if (item.type === 'list') {
                return (
                  <tr key={index}>
                    <td className="p-3 border-bottom">
                      <ul className="ps-5">
                        {item.account.map((text, idx) => (
                          <li
                            key={idx}
                            className={idx !== item.account.length - 1 ? 'mb-2' : ''}
                            style={{ listStyle: 'disc' }}
                          >
                            {text}
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td className="p-3 border-bottom" align="right" />
                    <td className="p-3 border-bottom" align="right" />
                  </tr>
                );
              }
              const isTotal = item.type === 'total';
              const rowClass = isTotal ? 'fw-500' : '';
              return (
                <tr key={index}>
                  <td className={`p-3 border-bottom ${rowClass}`}>{item.account}</td>
                  <td className={`p-3 border-bottom ${rowClass}`} align="right">
                    {item.debit}
                  </td>
                  <td className={`p-3 border-bottom ${rowClass}`} align="right">
                    {item.credit}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <PaymentInfoModal />
    </>
  );
}

export default AdvLedgerDetails;
