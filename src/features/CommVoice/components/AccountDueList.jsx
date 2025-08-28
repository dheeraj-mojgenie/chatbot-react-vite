/* eslint-disable react/jsx-wrap-multilines */
import React from 'react';
import { Tooltip } from 'react-tooltip';
import 'react-tooltip/dist/react-tooltip.css';

function AccountDueList({
  id,
  date,
  type = '',
  carrier,
  amount,
  tax,
  receipt,
  description,
  setShow,
  paymentMethod,
  paymentBy,
}) {
  return (
    <tr className="carrier-table" key={id}>
      <td>{date}</td>

      <td className="col d-flex align-items-center gap-2">
        {type}
        <a
          href="#/"
          className="d-block"
          onClick={(e) => {
            e.preventDefault();
          }}
        >
          <div className="tooltip-content cursor-pointer" data-tooltip-id="account-due">
            {type && <img src="/assets/account-due.svg" alt="" />}
            <Tooltip
              id="account-due"
              content={
                <div style={{ fontSize: '12px', lineHeight: '1.2', margin: '0' }}>
                  <p style={{ margin: '0' }}>
                    <strong>Payment by:</strong> {paymentBy}
                  </p>
                  <p style={{ margin: '0' }}>
                    <strong>Payment via:</strong> {paymentMethod.replace(/_/g, ' ')}
                  </p>
                </div>
              }
              // content={
              //   <span className="tooltiptext-payment p-3">
              //     <p className="mb-0"> Payment by: {paymentBy}.</p>
              //     <p className="mb-0">Payment via: {paymentMethod?.replace(/_/g, ' ')}</p>
              //   </span>
              // }
              place="top"
            />
          </div>
        </a>
      </td>
      <td>{carrier?.name}</td>
      <td className="">{amount}</td>
      <td className="">{tax}</td>
      <td className="text-center">
        {receipt ? (
          <a href={receipt} download data-bs-toggle="tooltip" data-bs-title="Click to download">
            {receipt ? <img src="/assets/Receipt.svg" alt="" /> : ''}
            <Tooltip id="tooltip-voice-receipt" content="Click to download" place="top" />
          </a>
        ) : (
          <span className="text-muted">---</span>
        )}
      </td>
      <td className="text-center">
        <div className={`${description}`}>
          <div
            role="button"
            data-bs-toggle="tooltip"
            data-bs-title="Payment done for the last 7 days usage"
          >
            <img src="/assets/ChatDotsdes.svg" alt="" data-tooltip-id={`tooltip-voice-${id}`} />
            <Tooltip id={`tooltip-voice-${id}`} content={description} place="top" />
          </div>
        </div>
      </td>
      <td>
        {' '}
        <div className="dropup">
          <a
            href="#/"
            className=""
            data-bs-toggle="dropdown"
            aria-expanded="false"
            onClick={(e) => {
              e.preventDefault();
            }}
          >
            <img src="/assets/vertical-dot.svg" alt="" />
          </a>
          <ul className="dropdown-menu dropdown-menu-group p-1">
            <li>
              <a
                href="#/"
                className="dropdown-item py-2 px-3"
                onClick={(e) => {
                  e.preventDefault();
                  setShow({ isVisible: true, type: 'edit-transaction', usageId: id });
                }}
              >
                Edit
              </a>
            </li>
            <li>
              <a
                href="#/"
                className="dropdown-item py-2 px-3"
                onClick={(e) => {
                  e.preventDefault();
                  setShow({ isVisible: true, type: 'delete-account-details', id });
                }}
              >
                Delete
              </a>
            </li>
          </ul>
        </div>
      </td>
    </tr>
  );
}

export default AccountDueList;
