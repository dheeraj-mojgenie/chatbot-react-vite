import React from 'react';

function DefaultRolesList({ permissionsLink, rolesIcon, title, readCount, writeCount }) {
  return (
    <a href={permissionsLink}>
      <div className="d-flex align-items-center p-4 rounded mt-3 roles-box cursor-pointer shadow-6 flex-wrap mx-lg-0 mx-1 border">
        <div className="col-lg-3 col-sm-3 d-flex gap-3 align-items-center roles-list mb-lg-0 mb-3 mb-sm-0 col-12 col-sm-4">
          <div>
            <img src={rolesIcon} alt="" />
          </div>
          <div>
            <div className="fs-13px fw-500 mb-0 text-dark">{title}</div>
          </div>
        </div>

        <div className="col-lg-3 col-6 col-sm-3">
          <p className="mb-0 text-dark">
            Read: <b>{readCount}</b> | Write: <b>{writeCount}</b>
          </p>
        </div>

        <div className="text-blue-badge col-lg-3 col-6 col-sm-3">View permissions</div>
        <div className="text-blue-badge col-lg-3 col-6 col-sm-3" />
      </div>
    </a>
  );
}

export default DefaultRolesList;
