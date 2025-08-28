import React from 'react';
import { Link } from 'react-router-dom';

function TenantCreationTable({ data, setIsModalOpen }) {
  return (
    <div>
      <div className="responsive-table">
        <table width="100%">
          <thead>
            <tr>
              <th className="p-3 py-2 ps-0 border-bottom">
                <h4 className="fs-13px fw-500 m-0">SID</h4>
              </th>
              <th className="p-3 py-2 border-bottom">
                <h4 className="fs-13px fw-500 m-0">Tenant</h4>
              </th>
              <th className="p-3 py-2 border-bottom">
                <h4 className="fs-13px fw-500 m-0">Country</h4>
              </th>
              <th className="p-3 py-2 border-bottom">
                <h4 className="fs-13px fw-500 m-0">Account Type</h4>
              </th>
              <th className="p-3 py-2 border-bottom">
                <h4 className="fs-13px fw-500 m-0">Created On</h4>
              </th>
              <th className="p-3 py-2 border-bottom">
                <h4 className="fs-13px fw-500 m-0">Created By</h4>
              </th>
              <th className="p-3 py-2 pe-0 border-bottom" />
            </tr>
          </thead>
          <tbody>
            {data?.map((item, index) => (
              <tr key={index}>
                <td className="p-3 ps-0 border-bottom">
                  <Link
                    to={`/comm-admin-centre/tenant-details/${item.customer_id}`}
                    className="fs-13px m-0"
                  >
                    {item.customer_id}
                  </Link>
                </td>
                <td className="p-3 border-bottom">
                  <p className="fs-13px m-0">{item.tenant}</p>
                </td>
                <td className="p-3 border-bottom">
                  <p className="fs-13px m-0">{item.country}</p>
                </td>
                <td className="p-3 border-bottom">
                  <p className="fs-13px m-0">{item.accountType}</p>
                </td>
                <td className="p-3 border-bottom">
                  <p className="fs-13px m-0">{item.createdOn}</p>
                </td>
                <td className="p-3 border-bottom">
                  <p className="fs-13px m-0">{item.createdBy}</p>
                </td>
                <td className="p-3 pe-0 border-bottom" align="right">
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
                          to={`/comm-admin-centre/tenant-details/${item.customer_id}`}
                          className="dropdown-item py-2 bg-input-gray-hover text-primary"
                        >
                          View Details
                        </Link>
                      </li>
                      <li>
                        <a
                          className="dropdown-item py-2 bg-input-gray-hover text-primary"
                          href="#/"
                          onClick={(e) => {
                            e.preventDefault();
                            setIsModalOpen({ isVisible: true, type: 'invoice' });
                          }}
                        >
                          View Invoice
                        </a>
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

export default TenantCreationTable;
