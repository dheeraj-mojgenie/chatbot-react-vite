/* eslint-disable react/destructuring-assignment */
import React from 'react';
import { Link } from 'react-router-dom';

function TenentSubscriptionItem({
  id,
  name,
  status,
  price,
  renewalDate,
  lastPayment,
  product,
  image,
}) {
  return (
    <div className="p-4 rounded-3" style={{ border: '1px solid #A4B6D1' }}>
      <div className="d-flex align-items-center justify-content-between">
        <div className="d-flex align-items-center gap-4">
          <div>
            <img src={image} alt="" />
          </div>
          <div>
            <h4 className="fs-14px fw-500 m-0">{name}</h4>
          </div>
        </div>
        <div className="d-flex align-items-center gap-3">
          <div>
            {status === 'active' && (
              <div
                className="d-flex align-items-center gap-2 px-2 py-1 rounded"
                style={{ backgroundColor: '#DDEFE2' }}
              >
                <img src="/tenant/green-circle-tick.svg" alt="" />
                <label htmlFor="" className="fs-12px" style={{ color: '#00634B' }}>
                  Active
                </label>
              </div>
            )}
            {status === 'suspended' && (
              <div
                className="d-flex align-items-center gap-2 px-2 py-1 rounded"
                style={{ backgroundColor: '#FBE8D1' }}
              >
                <img src="/tenant/minus-round.svg" alt="" />
                <label htmlFor="" className="fs-12px" style={{ color: '#843D0A' }}>
                  Suspended
                </label>
              </div>
            )}
            {status === 'expired' && (
              <div
                className="d-flex align-items-center gap-2 px-2 py-1 rounded"
                style={{ backgroundColor: '#FFDCDC' }}
              >
                <img src="/tenant/warning-icon.svg" alt="" />
                <label htmlFor="" className="fs-12px" style={{ color: '#873833' }}>
                  Expired
                </label>
              </div>
            )}
          </div>
          <div>
            <div className="dropdown">
              <button
                className="p-0 bg-transparent border-0"
                type="button"
                id="dropdownMenuButton1"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <img src="/campaign-agent/vertical-three-dot.svg" alt="" />
              </button>
              <ul className="dropdown-menu p-2" aria-labelledby="dropdownMenuButton1">
                <li>
                  <Link
                    className="dropdown-item py-2 bg-input-gray-hover text-primary"
                    to={`/comm-admin-centre/change-plan/${id}`}
                  >
                    Cancel Subscription
                  </Link>
                </li>
                <li>
                  <Link
                    className="dropdown-item py-2 bg-input-gray-hover text-primary"
                    to={`/comm-admin-centre/change-plan/${id}`}
                  >
                    Change Plan
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div className="d-flex align-items-center justify-content-between mt-3">
        <div>
          <p className="fs-13px mb-2 fw-500">{price}</p>
          <p className="d-flex align-items-center gap-1 m-0">
            <span className="text-secondary">Next billing date:</span>
            <span>20-10-2022</span>
          </p>
        </div>
        <div>
          <Link to={`/comm-admin-centre/change-plan/${id}`} className="button__white">
            Change plan
          </Link>
        </div>
      </div>
      <div className="px-4 p-3 rounded mt-4" style={{ backgroundColor: '#F0F3F8' }}>
        <p className="d-flex align-items-center gap-1 mb-2">
          <span className="text-secondary">Next Renewal:</span>
          <span>{renewalDate}</span>
        </p>
        <p className="d-flex align-items-center gap-1 mb-2">
          <span className="text-secondary">Last Payment:</span>
          <span>{lastPayment}</span>
        </p>
        <p className="d-flex align-items-center gap-1 mb-0">
          <span className="text-secondary">Product:</span>
          <span className="fw-500">{product}</span>
        </p>
      </div>
    </div>
  );
}

export default TenentSubscriptionItem;
