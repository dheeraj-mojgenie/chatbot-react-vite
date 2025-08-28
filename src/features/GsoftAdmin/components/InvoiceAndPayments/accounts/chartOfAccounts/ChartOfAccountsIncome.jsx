/* eslint-disable no-undef */
import React, { useState, useEffect } from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';

function ChartOfAccountsIncome() {
  const [expandedRow, setExpandedRow] = useState(null);
  const [nestedExpandedRow, setNestedExpandedRow] = useState(null);

  const toggleRow = (rowId) => {
    setExpandedRow(expandedRow === rowId ? null : rowId);
    setNestedExpandedRow(null); // Close nested rows when parent toggled
  };

  const toggleNestedRow = (rowId) => {
    setNestedExpandedRow(nestedExpandedRow === rowId ? null : rowId);
  };

  useEffect(() => {
    const tooltipTriggerList = [].slice.call(
      document.querySelectorAll('[data-bs-toggle="tooltip"]')
    );
    const tooltipList = tooltipTriggerList.map(
      (tooltipTriggerEl) => new bootstrap.Tooltip(tooltipTriggerEl)
    );
  });

  return (
    <div className=" mt-3">
      <div className="responsive-table">
        <table className="table accounts-table" width="100%">
          <thead>
            <tr>
              <th>Account</th>
              <th>Total Accounts</th>
              <th>General Ledgers</th>
              <th>Type</th>
              <th>Created On</th>
              <th>Created By</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {/* Parent Row */}
            <tr>
              <td onClick={() => toggleRow('row1')} style={{ cursor: 'pointer' }}>
                Direct Income
                <span className="ps-2">
                  {expandedRow === 'row1' ? <FaChevronUp /> : <FaChevronDown />}
                </span>
              </td>
              <td>4</td>
              <td>3</td>
              <td>-</td>
              <td>-</td>
              <td>-</td>
              <td>
                <button
                  type="button"
                  data-bs-toggle="modal"
                  data-bs-target="#addDirectIncome"
                  style={{ minHeight: '28px' }}
                  className="button__white"
                >
                  Add
                </button>
              </td>
            </tr>

            {/* Collapsible Rows for Parent */}
            {expandedRow === 'row1' && (
              <>
                {/* Normal Row 1 */}
                <tr className="child-row">
                  <td>Rental Charges</td>
                  <td>-</td>
                  <td>1</td>
                  <td>-</td>
                  <td>22/12/2024</td>
                  <td>Percy Kewshun</td>
                  <td>
                    <div className="d-flex gap-3">
                      <a
                        href="#/"
                        className="blue-icon"
                        data-bs-toggle="tooltip"
                        data-bs-title="Edit"
                      >
                        {' '}
                        <img src="/gsoft-admin-invoice-and-payment/pencil-icon.svg" alt="" />{' '}
                      </a>
                      <a
                        href="#/"
                        className="blue-icon"
                        data-bs-toggle="tooltip"
                        data-bs-placement="top"
                        title="Delete"
                      >
                        {' '}
                        <img src="/gsoft-admin-invoice-and-payment/delete-icon.svg" alt="" />
                      </a>
                      <button
                        type="button"
                        style={{ minHeight: '28px', width: '0', overflow: 'hidden', opacity: '0' }}
                        className="button__white p-0 border-0"
                      >
                        Add
                      </button>
                    </div>
                  </td>
                </tr>

                {/* Normal Row 2 */}
                <tr className="child-row">
                  <td>DID Purchases</td>
                  <td>-</td>
                  <td>1</td>
                  <td>-</td>
                  <td>22/12/2024</td>
                  <td>Percy Kewshun</td>
                  <td>
                    <div className="d-flex gap-3">
                      <a
                        href="#/"
                        className="blue-icon"
                        data-bs-toggle="tooltip"
                        data-bs-title="Edit"
                      >
                        {' '}
                        <img src="/gsoft-admin-invoice-and-payment/pencil-icon.svg" alt="" />{' '}
                      </a>
                      <a
                        href="#/"
                        className="blue-icon"
                        data-bs-toggle="tooltip"
                        data-bs-placement="top"
                        title="Delete"
                      >
                        {' '}
                        <img src="/gsoft-admin-invoice-and-payment/delete-icon.svg" alt="" />
                      </a>
                      <button
                        type="button"
                        style={{ minHeight: '28px', width: '0', overflow: 'hidden', opacity: '0' }}
                        className="button__white p-0 border-0"
                      >
                        Add
                      </button>
                    </div>
                  </td>
                </tr>

                {/* Row with Nested Dropdown */}
                <tr className="child-row">
                  <td onClick={() => toggleNestedRow('nestedRow1')} style={{ cursor: 'pointer' }}>
                    <span>
                      <img src="/gsoft-admin-invoice-and-payment/folder-icon.svg" alt="" />
                    </span>{' '}
                    <span className="ps-2">Other Charges</span>
                    <span className="ps-2">
                      {nestedExpandedRow === 'nestedRow1' ? <FaChevronUp /> : <FaChevronDown />}
                    </span>
                  </td>
                  <td>-</td>
                  <td>2</td>
                  <td>-</td>
                  <td>22/12/2024</td>
                  <td>Percy Kewshun</td>
                  <td>
                    <div className="d-flex gap-3">
                      <a
                        href="#/"
                        className="blue-icon"
                        data-bs-toggle="tooltip"
                        data-bs-title="Edit"
                      >
                        {' '}
                        <img src="/gsoft-admin-invoice-and-payment/pencil-icon.svg" alt="" />{' '}
                      </a>
                      <a
                        href="#/"
                        className="blue-icon"
                        data-bs-toggle="tooltip"
                        data-bs-placement="top"
                        title="Delete"
                      >
                        {' '}
                        <img src="/gsoft-admin-invoice-and-payment/delete-icon.svg" alt="" />
                      </a>
                      <div data-bs-toggle="modal" data-bs-target="#addDirectIncome">
                        <a
                          href="#/"
                          className="blue-icon"
                          data-bs-toggle="modal"
                          data-bs-target="#addAccountIncome"
                        >
                          {' '}
                          <img
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            title="Add Account"
                            src="/gsoft-admin-invoice-and-payment/add.svg"
                            alt=""
                          />
                        </a>
                      </div>
                    </div>
                  </td>
                </tr>

                {/* Nested Rows */}
                {nestedExpandedRow === 'nestedRow1' && (
                  <>
                    <tr className=" nested-child-row">
                      <td>Sub Account C1</td>
                      <td>-</td>
                      <td>1</td>
                      <td>-</td>
                      <td>23/12/2024</td>
                      <td>John Doe</td>
                      <td>
                        <div className="d-flex gap-3">
                          <a
                            href="#/"
                            className="blue-icon"
                            data-bs-toggle="tooltip"
                            data-bs-title="Edit"
                          >
                            {' '}
                            <img
                              src="/gsoft-admin-invoice-and-payment/pencil-icon.svg"
                              alt=""
                            />{' '}
                          </a>
                          <a
                            href="#/"
                            className="blue-icon"
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            title="Delete"
                          >
                            {' '}
                            <img src="/gsoft-admin-invoice-and-payment/delete-icon.svg" alt="" />
                          </a>
                        </div>
                      </td>
                    </tr>
                    <tr className="nested-child-row">
                      <td>Sub Account C2</td>
                      <td>-</td>
                      <td>1</td>
                      <td>-</td>
                      <td>24/12/2024</td>
                      <td>Jane Doe</td>
                      <td>
                        <div className="d-flex gap-3">
                          <a
                            href="#/"
                            className="blue-icon"
                            data-bs-toggle="tooltip"
                            data-bs-title="Edit"
                          >
                            {' '}
                            <img
                              src="/gsoft-admin-invoice-and-payment/pencil-icon.svg"
                              alt=""
                            />{' '}
                          </a>
                          <a
                            href="#/"
                            className="blue-icon"
                            data-bs-toggle="tooltip"
                            data-bs-placement="top"
                            title="Delete"
                          >
                            {' '}
                            <img src="/gsoft-admin-invoice-and-payment/delete-icon.svg" alt="" />
                          </a>
                        </div>
                      </td>
                    </tr>
                  </>
                )}
              </>
            )}

            {/* expand row 2 */}
            {/* Parent Row */}
            <tr>
              <td onClick={() => toggleRow('row2')} style={{ cursor: 'pointer' }}>
                Indirect Income
                <span className="ps-2">
                  {expandedRow === 'row2' ? <FaChevronUp /> : <FaChevronDown />}
                </span>
              </td>
              <td>4</td>
              <td>3</td>
              <td>-</td>
              <td>-</td>
              <td>-</td>
              <td>
                <button
                  type="button"
                  data-bs-toggle="modal"
                  data-bs-target="#addDirectIncome"
                  style={{ minHeight: '28px' }}
                  className="button__white"
                >
                  Add
                </button>
              </td>
            </tr>

            {/* Collapsible Child Rows */}
            {expandedRow === 'row2' && (
              <tr className="child-row">
                <td>Usage Charges</td>
                <td>-</td>
                <td>1</td>
                <td>-</td>
                <td>22/12/2024</td>
                <td>Percy Kewshun</td>
                <td>
                  <div className="d-flex gap-3">
                    <a
                      href="#/"
                      className="blue-icon"
                      data-bs-toggle="tooltip"
                      data-bs-title="Edit"
                    >
                      {' '}
                      <img src="/gsoft-admin-invoice-and-payment/pencil-icon.svg" alt="" />{' '}
                    </a>
                    <a
                      href="#/"
                      className="blue-icon"
                      data-bs-toggle="tooltip"
                      data-bs-placement="top"
                      title="Delete"
                    >
                      {' '}
                      <img src="/gsoft-admin-invoice-and-payment/delete-icon.svg" alt="" />
                    </a>
                    <button
                      type="button"
                      style={{ minHeight: '28px', width: '0', overflow: 'hidden', opacity: '0' }}
                      className="button__white p-0 border-0"
                    >
                      Add
                    </button>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ChartOfAccountsIncome;
