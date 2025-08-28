import React from 'react';
import { Link } from 'react-router-dom';
import { TenantSidebarList } from './data';

function CommonTenantManageSidebar({ active = '' }) {
  return (
    <div>
      <h4 className="fs-14px fw-500 mb-3">Manage</h4>
      <div>
        <Link to="/comm-admin-centre/add-tenant" className="button__black mb-2 w-100">
          Add Tenant
        </Link>
      </div>
      <div>
        <ul>
          {TenantSidebarList?.map((item, index) => (
            <li key={index}>
              {active === item.id ? (
                <span
                  className={`d-block py-10px px-3 color-blue-active-hover bg-titan-water-hover rounded clickable-menu-item ${
                    active === item.id ? 'bg-titan-water color-blue-active' : 'text-primary'
                  }`}
                  style={{ marginBottom: '1px' }}
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  to={item.href}
                  className={`d-block py-10px px-3 color-blue-active-hover bg-titan-water-hover rounded ${
                    active === item.id ? 'bg-titan-water color-blue-active' : 'text-primary'
                  }`}
                  style={{ marginBottom: '1px' }}
                >
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default CommonTenantManageSidebar;
