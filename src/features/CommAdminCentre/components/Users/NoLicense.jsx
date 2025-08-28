import React from 'react';
import { Link } from 'react-router-dom';

function NoLicense() {
  return (
    <div className="bg-ghost-white rounded d-flex flex-column gap-3 p-4">
      <div className="position-relative">
        <img src="/svg/icons/licence-user-gradient.svg" width="32" alt="" />
        <img
          className="position-absolute start-0 bottom-0"
          src="/svg/icons/warning-alert.svg"
          width="16"
          alt=""
        />
      </div>
      <p className="text-primary fw-medium fs-16px mb-0">No license were associated to this user</p>
      <p className="text-secondary fs-14px mb-0">
        You can assign license to this user by clicking the below link
      </p>
      <div className="d-flex align-items-center gap-10px mb-4">
        <img src="/svg/icons/licence.svg" alt="" />
        <Link className="text-decoration-none fs-14px text-blue-active me-1" to="/">
          Manage license
        </Link>
      </div>
    </div>
  );
}

export default NoLicense;
