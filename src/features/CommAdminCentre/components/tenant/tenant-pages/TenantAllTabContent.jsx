/* eslint-disable no-nested-ternary */
import React from 'react';
import { Link } from 'react-router-dom';
import moment from 'moment';
import FavouriteButton from '../FavouriteButton';

function TenantAllTabContent({ data = [], setIsModalOpen, buttonStatus, isLoading }) {
  return (
    <div className="mt-3">
      <div className="responsive-table">
        <table width="100%">
          <thead>
            <tr>
              <th className="p-3 py-2 ps-0 border-bottom">SID</th>
              <th className="p-3 py-2 border-bottom">Tenant Name</th>
              <th className="p-3 py-2 border-bottom">Country</th>
              <th className="p-3 py-2 border-bottom">Email</th>
              <th className="p-3 py-2 border-bottom">Created On</th>
              <th className="p-3 py-2 border-bottom">Status</th>
              <th className="p-3 py-2 pe-0 border-bottom" style={{ width: '118px' }} />
            </tr>
          </thead>
          <tbody>
            {data?.map((item, index) => (
              <tr key={index}>
                <td className="p-3 border-bottom ps-0">
                  <Link to={`/comm-admin-centre/tenant-details/${item?.id}`}>
                    {item?.customer_id || '___'}
                  </Link>
                </td>
                <td className="p-3 border-bottom">
                  <p className="m-0">{item?.name || '___'}</p>
                </td>
                <td className="p-3 border-bottom">
                  <p className="m-0">{item?.country?.name}</p>
                </td>
                <td className="p-3 border-bottom">
                  <p className="m-0">{item?.owner?.email || '___'}</p>
                </td>
                <td className="p-3 border-bottom">
                  <p className="m-0">{moment(item?.created_at).format('DD/MM/YYYY') || '___'}</p>
                </td>
                <td className="p-3 border-bottom">
                  {item?.is_restricted ? (
                    <span
                      className="d-inline-block px-2 py-1 rounded fs-12px fw-normal"
                      style={{ color: '#D75A14', backgroundColor: '#F6E9DF' }}
                    >
                      Removed
                    </span>
                  ) : item?.is_active && !item?.is_restricted ? (
                    <span
                      className="d-inline-block px-2 py-1 rounded fs-12px fw-normal"
                      style={{ color: '#006C38', backgroundColor: '#0FA77933' }}
                    >
                      Active
                    </span>
                  ) : (
                    <span
                      className="d-inline-block px-2 py-1 rounded fs-12px fw-normal"
                      style={{ color: '#333', backgroundColor: '#dfe5f5' }}
                    >
                      Inactive
                    </span>
                  )}
                </td>
                <td className="p-3 pe-0 border-bottom" align="right">
                  <div className="d-flex align-items-center justify-content-end gap-4">
                    {/* <button
                      type="button"
                      className="p-0 border-0 bg-transparent"
                      data-tooltip-id="login"
                      onClick={(e) => {
                        e.preventDefault();
                      }}
                    >
                      <img src="/tenant/circle-arrow.svg" alt="" />
                      <Tooltip id="login" content="Login" place="top" />
                    </button> */}
                    <FavouriteButton
                      id={item?.id}
                      isFavourite={item?.is_favourite}
                      buttonStatus={buttonStatus}
                      isLoading={isLoading}
                    />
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
                            to={`/comm-admin-centre/tenant-details/${item?.id}`}
                          >
                            View Profile
                          </Link>
                        </li>
                        <li>
                          <Link
                            className="dropdown-item py-2 bg-input-gray-hover text-primary"
                            to={`/comm-admin-centre/edit-tenant/${item?.id}`}
                          >
                            Edit
                          </Link>
                        </li>
                        <li>
                          <a
                            className="dropdown-item py-2 bg-input-gray-hover text-primary"
                            href="#/"
                            onClick={(e) => {
                              e.preventDefault();
                              setIsModalOpen({
                                isVisible: true,
                                id: item?.id,
                                type: item?.is_active ? 'deactivate-tenant' : 'activate-tenant',
                                title: item?.name,
                                status: !item?.is_active,
                              });
                            }}
                          >
                            {item?.is_active === 1 ? 'Deactivate' : 'Activate'}
                          </a>
                        </li>
                        <li>
                          <a
                            className="dropdown-item py-2 bg-input-gray-hover text-primary"
                            href="#/"
                            onClick={(e) => {
                              e.preventDefault();
                              setIsModalOpen({
                                isVisible: true,
                                type: 'restrict-tenant',
                                id: item?.id,
                                title: item?.tenantName,
                                isRestricted: !item?.is_restricted,
                              });
                            }}
                          >
                            Restrict
                          </a>
                        </li>
                        <li>
                          <button
                            type="button"
                            className="dropdown-item py-2 bg-input-gray-hover text-primary"
                            onClick={(e) => {
                              e.preventDefault();
                              setIsModalOpen({
                                isVisible: true,
                                id: item?.id,
                                type: 'delete-tenant',
                                title: item.tenantName,
                              });
                            }}
                            disabled={Number(item?.id) === 1}
                            style={
                              Number(item?.id) === 1
                                ? { opacity: '70%', cursor: 'not-allowed' }
                                : {}
                            }
                          >
                            Delete
                          </button>
                        </li>
                      </ul>
                    </div>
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

export default TenantAllTabContent;
