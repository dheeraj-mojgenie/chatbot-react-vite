import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

import SubscriptionModalCheckbox from './SubscriptionModalCheckbox';

function SubscriptionContentTableItems({
  id = '',
  path = '',
  name = '',
  price = '',
  subscribers = '',
  status = '',
  setShow,
  planId = '',
}) {
  const navigate = useNavigate();

  return (
    <tr className="plan-list-table-row">
      <td className="p-3 ps-2">
        <Link to={`/comm-telephony/plans-billing/subscription/plan-details/${id}`}>
          <div className="position-relative d-inline-block fw-normal">
            {planId}
            {path === 'planCreted' && (
              <span
                className="position-absolute display-inline-block rounded-circle"
                style={{
                  width: '6px',
                  height: '6px',
                  backgroundColor: '#FF7E36',
                  top: '1px',
                  right: '-11px',
                }}
              />
            )}
          </div>
        </Link>
      </td>
      <td className="p-3 fw-normal">{name}</td>
      <td className="p-3 fw-normal">{price}</td>
      <td className="p-3 fw-normal">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
          }}
        >
          {subscribers}
        </a>
      </td>
      <td className="p-3 fw-normal">
        {status ? (
          <span className="live__badge rounded fs-12px px-2 py-1">Live</span>
        ) : (
          <span className="inactive__badge rounded fs-12px px-2 py-1">Inactive</span>
        )}
      </td>
      <td className="p-3">
        <SubscriptionModalCheckbox checked={status} setShow={setShow} planId={id} planName={name} />
      </td>
      <td className="p-3 pe-2">
        <div className="dropdown d-flex justify-content-end">
          <span
            className="cursor-pointer d-flex justify-content-center me-n2"
            style={{ width: '25px' }}
            alt=""
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            <img src="/campaign/3-dot.svg" alt="" />
          </span>
          <ul className="dropdown-menu p-2">
            <li>
              <span
                className="dropdown-item p-2 cursor-pointer"
                onClick={() => {
                  setShow({ type: 'duplicate-plans', isVisible: true, planId: id, planName: name });
                }}
              >
                Duplicate
              </span>
            </li>
            <li>
              <span
                className="dropdown-item p-2 cursor-pointer"
                style={status ? { pointerEvents: 'none', opacity: '.6' } : {}}
                onClick={() => {
                  navigate(`/comm-telephony/plans-billing/subscription/edit-new-plan/${id}`);
                }}
              >
                Edit
              </span>
            </li>
            <li>
              <button
                type="button"
                className="dropdown-item p-2 cursor-pointer"
                style={status ? { pointerEvents: 'none', opacity: '.6' } : {}}
                onClick={() => {
                  setShow({ type: 'delete-plans', isVisible: true, planId: id, planName: name });
                }}
                disabled={Number(id) === 1}
              >
                Delete
              </button>
            </li>
          </ul>
        </div>
      </td>
    </tr>
  );
}

export default SubscriptionContentTableItems;
