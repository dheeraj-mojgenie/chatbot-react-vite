import React from 'react';
import { Link } from 'react-router-dom';
import moment from 'moment';

function TenantRestrictedTabContent({ data = [], setIsModalOpen }) {
  return (
    <div className="mt-3">
      <div className="responsive-table">
        <table width="100%">
          <thead>
            <tr>
              <th className="p-3 py-2 ps-0 border-bottom">SID</th>
              <th className="p-3 py-2 border-bottom">Tenant Name</th>
              <th className="p-3 py-2 border-bottom">Restricted On</th>
              <th className="p-3 py-2 border-bottom">Reason for Restriction</th>
              <th className="p-3 py-2 border-bottom">Action</th>
              <th className="p-3 py-2 border-bottom pe-0" />
            </tr>
          </thead>
          <tbody>
            {data?.map((item, index) => (
              <tr key={index}>
                <td className="p-3 border-bottom ps-0">
                  <Link to={`/comm-admin-centre/tenant-details/${item.id}`}>
                    {item?.customer_id || '___'}
                  </Link>
                </td>
                <td className="p-3 border-bottom">
                  <p className="m-0">{item?.name || '___'}</p>
                </td>
                <td className="p-3 border-bottom">
                  <p className="m-0">
                    {item?.created_at ? moment(item.created_at).format('DD/MM/YYYY') : '___'}
                  </p>
                </td>
                <td className="p-3 border-bottom">
                  <p className="m-0">{item?.restriction_reason || '___'}</p>
                </td>
                <td className="p-3 border-bottom">
                  <a
                    href="#/"
                    onClick={(e) => {
                      e.preventDefault();
                      setIsModalOpen({
                        isVisible: true,
                        type: 'unblock-tenant',
                        id: item?.id,
                        title: item?.tenantName,
                        isRestricted: false,
                      });
                    }}
                  >
                    Unblock
                  </a>
                </td>
                <td className="p-3 pe-0 border-bottom" align="right">
                  <div className="dropdown">
                    <button
                      className="p-0 bg-transparent border-0"
                      type="button"
                      id={`dropdownMenuButton-${index}`}
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      <img src="/campaign-agent/vertical-three-dot.svg" alt="" />
                    </button>
                    <ul
                      className="dropdown-menu p-2"
                      aria-labelledby={`dropdownMenuButton-${index}`}
                    >
                      <li>
                        <Link
                          className="dropdown-item py-2 bg-input-gray-hover text-primary"
                          to={`/comm-admin-centre/tenant-details/${item.id}`}
                        >
                          View Details
                        </Link>
                      </li>
                    </ul>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default React.memo(TenantRestrictedTabContent);
