/* eslint-disable implicit-arrow-linebreak */
import React from 'react';
import moment from 'moment';
import { Link } from 'react-router-dom';

function KycApprovalAllTabTable({ data }) {
  return (
    <div className="responsive-table">
      <table width="100%">
        <thead>
          <tr>
            <th className="p-3 ps-0 py-2 border-bottom">
              <h4 className="fs-13px fw-500 m-0">Tenant</h4>
            </th>
            <th className="p-3 py-2 border-bottom">
              <h4 className="fs-13px fw-500 m-0">Location</h4>
            </th>
            <th className="p-3 py-2 border-bottom">
              <h4 className="fs-13px fw-500 m-0">Created On</h4>
            </th>
            <th className="p-3 py-2 border-bottom">
              <h4 className="fs-13px fw-500 m-0">Status</h4>
            </th>
            <th className="p-3 py-2 border-bottom">
              <h4 className="fs-13px fw-500 m-0">Verified On</h4>
            </th>
            <th className="p-3 py-2 border-bottom">
              <h4 className="fs-13px fw-500 m-0">Action</h4>
            </th>
            <th className="p-3 pe-0 py-2 border-bottom" />
          </tr>
        </thead>
        <tbody>
          {data?.map((item, index) => (
            <tr key={index}>
              <td className="p-3 ps-0 border-bottom">
                <p className="fs-13px m-0">{item?.name || '___'}</p>
              </td>
              <td className="p-3 border-bottom">
                <p className="fs-13px m-0">{item?.country?.name || '___'}</p>
              </td>
              <td className="p-3 border-bottom">
                <p className="fs-13px m-0">
                  {moment(item?.created_at).format('DD/MM/YYYY') || '___'}
                </p>
              </td>
              <td className="p-3 border-bottom">
                {item?.status === 'pending' && (
                  <span
                    className="d-inline-block px-2 py-1 rounded fs-12px"
                    style={{ backgroundColor: '#F9942233', color: '#C55C21' }}
                  >
                    Pending
                  </span>
                )}
                {item?.status === 'verified' && (
                  <span
                    className="d-inline-block px-2 py-1 rounded fs-12px"
                    style={{ backgroundColor: '#0FA77933', color: '#0FA779' }}
                  >
                    Verified
                  </span>
                )}
                {item?.status === 'rejected' && (
                  <span
                    className="d-inline-block px-2 py-1 rounded fs-12px"
                    style={{ backgroundColor: '#F7D3D3', color: '#D21E1E' }}
                  >
                    Rejected
                  </span>
                )}
              </td>
              <td className="p-3 border-bottom">
                <p className="fs-13px m-0">
                  {item?.verified_on ? moment(item?.verified_on).format('DD/MM/YYYY') : '___'}
                </p>
              </td>
              <td className="p-3 border-bottom">
                {item?.verified_on || Boolean(item?.is_restricted) ? (
                  <Link
                    to={`/comm-admin-centre/kyc-verify/${item?.id}`}
                    className="kyc-view-btn fs-12px fw-500 px-2 py-1 rounded bg-transparent text-secondary d-inline-block"
                    style={{ border: '1px solid #76829B' }}
                  >
                    View
                  </Link>
                ) : (
                  <Link
                    to={`/comm-admin-centre/kyc-verify/${item?.id}`}
                    className="kyc-verify-btn fs-12px fw-500 px-2 py-1 rounded bg-transparent color-blue-active d-inline-block"
                    style={{ border: '1px solid #645df6' }}
                  >
                    Verify
                  </Link>
                )}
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
                        className="dropdown-item py-2 bg-input-gray-hover text-primary"
                        to={`/comm-admin-centre/tenant-details/${item?.id}`}
                      >
                        Cancel Subscription
                      </Link>
                    </li>
                    <li>
                      <Link
                        className="dropdown-item py-2 bg-input-gray-hover text-primary"
                        to={`/comm-admin-centre/tenant-details/${item?.id}`}
                      >
                        Change Plan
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
  );
}

export default KycApprovalAllTabTable;
