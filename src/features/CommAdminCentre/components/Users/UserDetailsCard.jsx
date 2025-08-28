import React from 'react';
import { useNavigate } from 'react-router';

import SuccessBadge from '../../../../common/components/badges/SuccessBadge';

function UserDetailsCard({ userDetails, setShowDeleteModal, setChangeUserState }) {
  const navigate = useNavigate('');

  return (
    <div className="bg-white rounded-3 shadow-6 d-flex flex-column flex-md-row justify-content-between py-3 px-4 col-12 col-xl-8 mb-4 gap-3">
      <div className="d-flex gap-3 align-items-center">
        <img
          src={userDetails?.attributes?.profile_photo_url || '/svg/icons/user-gradient.svg'}
          width="36"
          height="36"
          alt=""
        />
        <div className="d-flex flex-column gap-2">
          <div className="d-flex gap-2 justify-content-between">
            <p className="fs-14px fw-medium mb-0">
              {userDetails?.data?.attributes?.first_name} {userDetails?.data?.attributes?.last_name}
            </p>
            <div className="d-flex align-items-center justify-content-center w-50">
              {userDetails?.data?.attributes?.is_active && <SuccessBadge title="PUBLISHED" />}
            </div>
          </div>
          <p className="text-secondary mb-0">
            {userDetails?.data?.attributes?.email} | {userDetails?.data?.attributes?.phone}
          </p>
        </div>
      </div>
      <div className="d-flex flex-row flex-md-column align-items-center justify-content-between w-83 w-md-auto align-self-end align-self-md-end gap-2">
        <div className="form-switch form-check-reverse cursor-pointer">
          <input
            className="form-check-input"
            type="checkbox"
            id="flexSwitchCheckReverse"
            checked={userDetails?.data?.attributes?.is_active}
            onClick={() => {
              setChangeUserState({
                id: userDetails?.data?.id,
                isVisible: true,
                type: userDetails?.data?.attributes?.is_active ? 'disable' : 'enable',
              });
            }}
            disabled={userDetails?.data?.attributes?.is_organization_admin}
          />
          <label className="form-check-label" htmlFor="flexSwitchCheckReverse">
            Active user
          </label>
        </div>
        <div className="d-flex align-self-start align-self-md-end gap-2 gap-md-4">
          <div
            type="button"
            className="bg-ghost-white rounded p-2 cursor-pointer"
            data-bs-toggle="tooltip"
            data-bs-placement="top"
            data-bs-html="true"
            data-bs-title="Click to edit"
          >
            <div
              className="p-0"
              onClick={() => {
                navigate(`/comm-admin-centre/users-edit/${userDetails?.data?.id}`);
              }}
            >
              <img src="/svg/icons/pencil-gray.svg" width="16" height="16" alt="" />
            </div>
          </div>
          <div
            type="button"
            className={
              userDetails?.data?.attributes?.is_organization_admin
                ? 'd-none'
                : 'bg-ghost-white rounded p-2 cursor-pointer'
            }
            data-bs-toggle="tooltip"
            data-bs-placement="top"
            data-bs-html="true"
            data-bs-title="Click to delete"
          >
            <div
              className="p-0"
              onClick={() => {
                setShowDeleteModal({
                  visible: true,
                  id: userDetails?.data?.id,
                });
              }}
            >
              <img src="/svg/icons/trash-gray.svg" width="16" height="16" alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserDetailsCard;
