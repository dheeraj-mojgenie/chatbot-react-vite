import React from 'react';

const TAB_ITEMS = [
  { id: 'basic-details', label: 'Basic Details' },
  { id: 'subscriptions', label: 'Subscriptions' },
  { id: 'user-details', label: 'Users' },
  { id: 'virtual-number', label: 'Virtual Number' },
  { id: 'invoice', label: 'Transactions' },
];

function TenantDetailTabHeader({ activeTab, onTabChange }) {
  return (
    <div className="d-flex align-items-center gap-2 flex-wrap">
      {TAB_ITEMS.map((tab) => (
        <button
          key={tab.id}
          type="button"
          className={`tenant-tab-btn text-capitalize px-3 py-2 rounded fs-13px fw-normal ${
            activeTab === tab.id ? 'active' : ''
          }`}
          onClick={() => onTabChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export default TenantDetailTabHeader;
