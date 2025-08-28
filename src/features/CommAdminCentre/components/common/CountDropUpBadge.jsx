/* eslint-disable react/jsx-indent */
/* eslint-disable operator-linebreak */
import React from 'react';

function CountDropUpBadge({ accounts, domains }) {
  if (accounts?.data?.length > 0) {
    return (
      <div className="btn-group dropup">
        <div
          className="py-1 px-2 bg-gray-blue text-white fw-semibold rounded dropdown-toggle nocaret"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          {accounts?.data?.length}
          {accounts?.data?.length > 1 ? '+' : ''}
        </div>
        <ul className="dropdown-menu p-2 shadow-6" style={{ minWidth: '200px' }}>
          {domains?.length > 0 &&
            domains?.map((domain, index) => (
              <li key={index} className="p-3 bg-cyan-blue-hover fg-blue-active-hover rounded">
                {domain}
              </li>
            ))}
        </ul>
      </div>
    );
  }
  return null;
}

export default CountDropUpBadge;
