/* eslint-disable no-undef */
import React, { useEffect } from 'react';
import { BillingDetailsTableData } from '../../../../data';

function BillingDetailsTable() {
  useEffect(() => {
    const tooltipTriggerList = [].slice.call(
      document.querySelectorAll('[data-bs-toggle="tooltip"]')
    );
    const tooltipList = tooltipTriggerList.map(
      (tooltipTriggerEl) => new bootstrap.Tooltip(tooltipTriggerEl)
    );
  });

  return (
    <div className="responsive-table">
      <table width="100%">
        <tr>
          <td className="border-bottom p-3 ps-0">
            <h4 className="fs-13px fw-500 m-0">SID</h4>
          </td>
          <td className="border-bottom p-3">
            <h4 className="fs-13px fw-500 m-0">Tenant Name</h4>
          </td>
          <td className="border-bottom p-3">
            <h4 className="fs-13px fw-500 m-0">GST Number</h4>
          </td>
          <td className="border-bottom p-3">
            <h4 className="fs-13px fw-500 m-0">PAN Number</h4>
          </td>
          <td className="border-bottom p-3">
            <h4 className="fs-13px fw-500 m-0">Billing Address</h4>
          </td>
          <td className="border-bottom p-3 pe-0">
            <h4 className="fs-13px fw-500 m-0">Action</h4>
          </td>
        </tr>
        {BillingDetailsTableData.map((item) => (
          <tr>
            <td className="border-bottom p-3 ps-0 align-top">
              <div>
                <a href="#/" className="fs-13px color-blue-active">
                  {item.customer_id}
                </a>
              </div>
            </td>
            <td className="p-3 border-bottom align-top">
              <p className=" m-0 fs-13px">{item.tenantName}</p>
            </td>
            <td className="p-3 border-bottom align-top">
              <p className="m-0 fs-13px">{item.gst}</p>
            </td>
            <td className="p-3 border-bottom align-top">
              <p className="m-0 fs-13px">{item.pan}</p>
            </td>
            <td className="p-3 border-bottom align-top">
              <p className="m-0 fs-13px w-60">{item.address}</p>
            </td>
            <td className="p-3 border-bottom pe-0 align-top">
              <div className="d-flex align-items-center gap-4">
                <div>
                  <button
                    type="button"
                    data-bs-toggle="offcanvas"
                    data-bs-target="#editBillingOffcanvas"
                    className="border-0 bg-transparent p-0 "
                  >
                    <a
                      href="#/"
                      className="blue-icon"
                      data-bs-toggle="tooltip"
                      data-bs-title="Edit"
                    >
                      {' '}
                      <img src="/gsoft-admin-invoice-and-payment/pencil-icon.svg" alt="" />{' '}
                    </a>
                  </button>
                </div>
                <div>
                  <button
                    type="button"
                    id="edit-del-button"
                    data-bs-toggle="modal"
                    data-bs-target="#deleteModal"
                    className="border-0 bg-transparent p-0"
                  >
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
                  </button>
                </div>
              </div>
            </td>
          </tr>
        ))}
      </table>
    </div>
  );
}

export default BillingDetailsTable;
