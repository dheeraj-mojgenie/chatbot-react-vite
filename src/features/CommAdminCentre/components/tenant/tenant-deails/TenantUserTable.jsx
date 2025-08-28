import React from 'react';
import moment from 'moment';
import { Link } from 'react-router-dom';

function TenantUserTable({ tenantUserData, setIsModalOpen }) {
  return (
    <table width="100%">
      <thead>
        <tr>
          <th className="p-3 py-2 ps-0 border-bottom">
            <h4 className="m-0 fs-13px fw-500">User ID</h4>
          </th>
          <th className="p-3 py-2 border-bottom">
            <h4 className="m-0 fs-13px fw-500">User Name</h4>
          </th>
          <th className="p-3 py-2 border-bottom">
            <h4 className="m-0 fs-13px fw-500">Email</h4>
          </th>
          <th className="p-3 py-2 border-bottom">
            <h4 className="m-0 fs-13px fw-500">Tenant</h4>
          </th>
          <th className="p-3 py-2 border-bottom">
            <h4 className="m-0 fs-13px fw-500">User Type</h4>
          </th>
          <th className="p-3 py-2 border-bottom">
            <h4 className="m-0 fs-13px fw-500">Created On</h4>
          </th>
          <th className="p-3 pe-0 py-2 border-bottom" />
        </tr>
      </thead>
      <tbody>
        {tenantUserData?.map((item, index) => (
          <tr key={index}>
            <td className="p-3 ps-0 border-bottom">
              <a
                className="fs-13px color-blue-active"
                href="#/"
                onClick={(e) => {
                  e.preventDefault();
                  setIsModalOpen({
                    isVisible: true,
                    type: 'user-detail',
                    userDetail: item,
                  });
                }}
              >
                {item?.user_id || '___'}
              </a>
            </td>
            <td className="p-3 border-bottom">
              <p className="fs-13px m-0">
                {item?.first_name || '___'} {item?.last_name}
              </p>
            </td>
            <td className="p-3 border-bottom">
              <p className="fs-13px m-0">{item?.email}</p>
            </td>
            <td className="p-3 border-bottom">
              <a className="fs-13px color-blue-active" href="#/">
                {item?.organization?.name || '___'}
              </a>
            </td>
            <td className="p-3 border-bottom">
              <p className="fs-13px m-0">
                {item?.roles_without_organization[0]
                  ? item?.roles_without_organization[0]?.name
                  : '___'}
              </p>
            </td>
            <td className="p-3 border-bottom">
              <p className="fs-13px m-0">
                {moment(item?.created_at).format('DD/MM/YYYY') || '___'}
              </p>
            </td>
            <td className="p-3 pe-0 border-bottom">
              <div className="text-end">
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
                        to={`/comm-admin-centre/edit-user/${item?.id}`}
                        className="dropdown-item py-2 bg-input-gray-hover text-primary"
                      >
                        Edit
                      </Link>
                    </li>
                    <li>
                      <button
                        type="button"
                        className="dropdown-item py-2 bg-input-gray-hover text-primary"
                        onClick={(e) => {
                          e.preventDefault();
                          setIsModalOpen({
                            isVisible: true,
                            type: 'user-delete',
                            userDetail: item,
                            id: item?.id,
                          });
                        }}
                        style={Number(item?.id) === 1 ? { opacity: '70%' } : {}}
                        disabled={Number(item?.id) === 1}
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
  );
}

export default TenantUserTable;
