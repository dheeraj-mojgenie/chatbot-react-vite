import React from 'react';
import CheckboxTickChat from '../../../SupportWidget/components/checkBoxTickChat';

function CustomRoleList({ permissionsLink, rolesIcon, title, readCount, writeCount }) {
  return (
    <div className="d-flex justify-content-between align-items-center p-4 rounded mt-3 shadow-6 roles-box cursor-pointer mx-1 flex-wrap border">
      <div className="d-flex gap-3 align-items-center roles-list col-lg-3 col-sm-3 col-12 mb-lg-0 mb-3 mb-sm-0">
        <div>
          <img src={rolesIcon} alt="" />
        </div>
        <div>
          <a href={permissionsLink} className="fs-13px fw-500 mb-0">
            {title}
          </a>
        </div>
      </div>

      <div className="col-lg-3 col-sm-3 col-6">
        <p className="mb-0">
          Read: <b>{readCount}</b> | Write: <b>{writeCount}</b>
        </p>
      </div>

      <div className="col-lg-3 col-sm-3 col-6">
        <a href={permissionsLink}>View permissions</a>
      </div>

      <div className="d-flex gap-3 align-items-center col-lg-3 col-sm-2 col-12 mt-lg-0 mt-sm-0 mt-md-0 mt-3 justify-content-start justify-content-lg-end justify-content-sm-end mx-lg-0 mx-1">
        <CheckboxTickChat checkid="activeId" title="" />

        <p className="mb-0 d-flex gap-1 align-items-center">
          Active{' '}
          <span>
            <img data-bs-toggle="tooltip" data-bs-title="info" src="/assets/Infogray.svg" alt="" />
          </span>
        </p>

        <div className="dropdown">
          <a href="#/" className="" data-bs-toggle="dropdown" aria-expanded="false">
            <img src="/assets/vertical-dot.svg" alt="" />
          </a>

          <ul className="dropdown-menu dropdown-menu-group p-1">
            <li>
              <a href="/comm-telephony/edit-custom-role/" className="dropdown-item py-3 px-3">
                <img className="me-2" src="/assets/note-pencil.svg" alt="" />
                Edit role
              </a>
            </li>
            <li>
              <a
                href="#/"
                className="dropdown-item py-3 px-3"
                data-bs-toggle="modal"
                data-bs-target="#deleteRoleModal"
              >
                <img className="me-2" src="/assets/Trash.svg" alt="" />
                Delete role
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default CustomRoleList;
