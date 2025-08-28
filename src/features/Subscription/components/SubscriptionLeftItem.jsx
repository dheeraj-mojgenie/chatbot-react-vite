import React from 'react';
import '../../../styles/scss/components/subscription/subscriptionLeftItem.scss';

function SubscriptionLeftItem({ active = false, text = '', pathId = '' }) {
  return (
    <li
      className={`py-10px px-3 rounded bg-titan-water-hover cursor-pointer ${
        active === true && 'active bg-titan-water'
      }`}
      style={{ marginBottom: '2px !important' }}
    >
      <a href={pathId} className="d-flex align-items-center gap-2 subscription-left-item">
        <span className={`text fs-13px ${active ? 'color-blue-active' : 'text-primary'}`}>
          {text}
        </span>
      </a>
    </li>
  );
}

export default SubscriptionLeftItem;
