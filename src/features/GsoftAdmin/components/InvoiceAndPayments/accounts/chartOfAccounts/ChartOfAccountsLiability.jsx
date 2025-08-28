/* eslint-disable no-undef */
import React, { useState, useEffect } from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';

function ChartOfAccountsLiability() {
  // State for tracking expanded rows
  const [expandedRow, setExpandedRow] = useState(null);

  // Handler to toggle row visibility
  const toggleRow = (rowId) => {
    setExpandedRow(expandedRow === rowId ? null : rowId);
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
    <div className="=">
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
            {/* Other Parent Rows */}
            <tr>
              <td>Investment</td>
              <td>4</td>
              <td>3</td>
              <td>-</td>
              <td>-</td>
              <td>-</td>
              <td>
                <button type="button" style={{ minHeight: '28px' }} className="button__white">
                  Add
                </button>
              </td>
            </tr>

            {/* Parent Row */}
            <tr>
              <td onClick={() => toggleRow('row1')} style={{ cursor: 'pointer' }}>
                Fixed Asset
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
                <button type="button" style={{ minHeight: '28px' }} className="button__white">
                  Add
                </button>
              </td>
            </tr>

            {/* Collapsible Child Rows */}
            {expandedRow === 'row1' && (
              <>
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
              </>
            )}

            {/* expand row 2 */}
            {/* Parent Row */}
            <tr>
              <td onClick={() => toggleRow('row2')} style={{ cursor: 'pointer' }}>
                Sample Asset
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
                <button type="button" style={{ minHeight: '28px' }} className="button__white">
                  Add
                </button>
              </td>
            </tr>

            {/* Collapsible Child Rows */}
            {expandedRow === 'row2' && (
              <>
                <tr className="child-row">
                  <td>Account A</td>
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
                      <a
                        href="#/"
                        className="blue-icon"
                        data-bs-toggle="tooltip"
                        data-bs-placement="top"
                        title="Add Account"
                      >
                        {' '}
                        <img src="/gsoft-admin-invoice-and-payment/add.svg" alt="" />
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
                <tr className="child-row">
                  <td>Account B</td>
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
                      <a
                        href="#/"
                        className="blue-icon"
                        data-bs-toggle="tooltip"
                        data-bs-placement="top"
                        title="Add Account"
                      >
                        {' '}
                        <img src="/gsoft-admin-invoice-and-payment/add.svg" alt="" />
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
              </>
            )}
            {/* expand row 2 */}
            {/* Parent Row */}
            <tr>
              <td onClick={() => toggleRow('row3')} style={{ cursor: 'pointer' }}>
                Miscellaneous Asset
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
                <button type="button" style={{ minHeight: '28px' }} className="button__white">
                  Add
                </button>
              </td>
            </tr>

            {/* Collapsible Child Rows */}
            {expandedRow === 'row3' && (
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

export default ChartOfAccountsLiability;
