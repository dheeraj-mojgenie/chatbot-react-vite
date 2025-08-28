import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SuccessBadge from '../../../../common/components/badges/SuccessBadge';

function UserRow({ user, setShowDeleteModal, setChangeUserState, type = '' }) {
  const navigate = useNavigate('');

  return (
    <div className="bg-light bg-white-azurish-hover rounded d-flex flex-column flex-md-row gap-4 justify-content-between w-100 px-17px py-14px">
      <div className="d-flex align-items-center gap-66px">
        <div className="d-flex align-items-center gap-2 w-100">
          <img
            src={user?.attributes?.profile_photo_url || '/svg/icons/user-gradient.svg'}
            width="34"
            height="34"
            alt=""
          />
          <div className="d-flex gap-2 flex-column w-100">
            <Link
              to={`/comm-admin-centre/users-details/${user?.id}`}
              className="text-primary cursor-pointer d-flex flex-row align-items-center justify-content-between gap-3 fw-medium mb-0"
            >
              {user?.attributes?.first_name} {user?.attributes?.last_name}
              <div className="d-md-none d-block">
                <SuccessBadge title="PUBLISHED" />
              </div>
            </Link>
            <p className="text-primary ws-nowrap mb-0">
              <span className="text-blue-badge"> {user?.attributes?.email} ,</span>
              {user?.attributes?.phone}
            </p>
          </div>
        </div>
        <div className="d-none d-md-block">
          {user?.attributes?.is_active ? <SuccessBadge title="PUBLISHED" /> : null}
        </div>
      </div>
      <div className="bg-lavender rounded-pill d-flex align-items-center py-2 ps-2 pe-4 gap-3">
        <div className="bg-white rounded-circle p-2">
          <img src="/svg/icons/users-three-gray.svg" width="16" height="16" alt="" />
        </div>
        <div className="form-switch form-check-reverse align-items-center pe-0 d-flex flex-row-reverse">
          <button
            className="btn p-0"
            type="button"
            data-bs-toggle="tooltip"
            data-bs-placement="top"
            data-bs-html="true"
            data-bs-title="Click to toggle.1"
            onClick={() => {
              if (!user?.attributes?.is_organization_admin) {
                setChangeUserState({
                  id: user?.id,
                  isVisible: true,
                  type: user?.attributes?.is_active ? 'disable' : 'enable',
                });
              }
            }}
          >
            <input
              className="form-check-input cursor-pointer m-0"
              type="checkbox"
              id="flexSwitchCheckReverse"
              checked={user?.attributes?.is_active}
              readOnly
            />
          </button>
          <div
            className="form-check-label d-flex gap-2 me-2"
            // htmlFor="flexSwitchCheckReverse"
          >
            <span className="d-flex align-items-center text-primary ws-nowrap mb-0">
              Active user
            </span>
            <button
              type="button"
              className="btn p-0"
              data-bs-toggle="tooltip"
              data-bs-placement="top"
              data-bs-html="true"
              data-bs-title="User can control admin <br/> settings of this products"
            >
              <img width="18px" height="18" src="/svg/icons/info-gray-alt.svg" alt="" />
            </button>
          </div>
        </div>
        {type === 'delete' ? null : (
          <div
            type="button"
            className="bg-white rounded p-2 ms-auto ms-md-0 cursor-pointer o-85-hover"
            data-bs-toggle="tooltip"
            data-bs-placement="top"
            data-bs-html="true"
            data-bs-title="Click to edit"
            onClick={() => {
              navigate(`/comm-admin-centre/users-edit/${user?.id}`);
            }}
          >
            <div className="p-0">
              <img src="/svg/icons/pencil-gray.svg" width="16" height="16" alt="" />
            </div>
          </div>
        )}

        {type === 'delete' || user?.attributes?.is_organization_admin ? null : (
          <div
            type="button"
            className="bg-white rounded p-2 cursor-pointer o-85-hover"
            onClick={() => {
              // remove();
              setShowDeleteModal({
                visible: true,
                id: user?.id,
              });
            }}
            data-bs-toggle="tooltip"
            data-bs-placement="top"
            data-bs-html="true"
            data-bs-title="Click to delete"
          >
            <div className="p-0">
              <img src="/svg/icons/trash-gray.svg" width="16" height="16" alt="" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default UserRow;
