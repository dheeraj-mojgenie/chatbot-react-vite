import React from 'react';
import { Link } from 'react-router-dom';
import Checkbox from '../../Common/Checkbox';
import { formatToINRCurrency } from '../../Common/utils';

function PublishedInvoiceTableArchived({
  handleArchivedUnarchived,
  handleDownloadInvoices,
  selectedAll,
  setSelectAll,
  bulkSelectedIds,
  handleBulkSelectedIds,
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
                Invoice No
              </h4>
            </td>
            <td className="border-bottom p-3">
              <h4 className="fs-13px fw-500 m-0">Customer Id</h4>
            </td>
            <td className="border-bottom p-3">
              <h4 className="fs-13px fw-500 m-0">Invoice Type</h4>
            </td>
            <td className="border-bottom p-3">
              <h4 className="fs-13px fw-500 m-0">Invoice Amount</h4>
            </td>
            <td className="border-bottom p-3">
              <h4 className="fs-13px fw-500 m-0">Archived On</h4>
            </td>
            <td className="border-bottom p-3">
              <h4 className="fs-13px fw-500 m-0">Archived By</h4>
            </td>
            <td className="border-bottom p-3 pe-0" />
          </tr>
        </thead>
        <tbody>
          {!isLoading &&
            data?.map((item, index) => (
              <tr key={`archived-invoice-row-${index}`}>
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
                        className="fs-13px color-blue-active"
                        onClick={(e) => {
                          e.preventDefault();
                        }}
                      >
                        {item?.attributes?.invoice_no || '_'}
                      </a>
                    </div>
                  </div>
                </td>
                <td className="p-3 border-bottom">
                  <a
                    href="#/"
                    className="color-blue-active"
                    onClick={(e) => {
                      e.preventDefault();
                    }}
                  >
                    {item?.attributes?.customer_id || '_'}
                  </a>
                </td>
                <td className="p-3 border-bottom">
                  <p className="m-0 fs-13px">{item?.attributes?.invoice_type || '_'}</p>
                </td>
                <td className="p-3 border-bottom">
                  <p className="m-0 fs-13px">
                    {formatToINRCurrency(item?.attributes?.amount || '_')}
                  </p>
                </td>
                <td className="p-3 border-bottom">
                  <p className="m-0 fs-13px">{item?.attributes?.archivedOn || '_'}</p>
                </td>
                <td className="p-3 border-bottom">
                  <p className="m-0 fs-13px">{item?.attributes?.archivedBy || '_'}</p>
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
                      <ul className="dropdown-menu p-2">
                        <li>
                          <button
                            type="button"
                            className="dropdown-item px-3 py-2"
                            id="unarchived__toast"
                            onClick={() => handleArchivedUnarchived(item?.id, false)}
                          >
                            Unarchive
                          </button>
                        </li>
                        <li>
                          <Link
                            className="dropdown-item px-3 py-2"
                            to="/gsoft-admin/invoice-and-payments/tax-invoice"
                          >
                            View Invoice
                          </Link>
                        </li>
                        <li>
                          <button
                            type="button"
                            className="dropdown-item px-3 py-2"
                            href="#/"
                            onClick={() => handleDownloadInvoices(item?.id)}
                          >
                            Download
                          </button>
                        </li>
                      </ul>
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

export default PublishedInvoiceTableArchived;
