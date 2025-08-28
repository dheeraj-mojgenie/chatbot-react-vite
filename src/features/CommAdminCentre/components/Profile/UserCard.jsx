/* eslint-disable operator-linebreak */
import React from 'react';
import { Link } from 'react-router-dom';
import StatusBadge from '../../../../common/components/badges/StatusBadge';
import GoBack from '../common/GoBack';

function UserCard({ userProfileData, organizationProfileData }) {
  return (
    <>
      <div className="d-flex flex-column flex-sm-row align-items-start align-items-md-center justify-content-between w-100 bg-white rounded shadow-sm pt-28px pb-20px ps-23px pe-25px gap-2">
        <div className="d-flex align-items-center gap-3 gap-md-37px">
          <div className="d-flex align-items-center">
            <div className="d-flex flex-column flex-sm-row gap-3 align-items-center align-self-start">
              <div className="d-md-none align-self-start align-self-sm-center">
                <GoBack />
              </div>
              <img
                className="me-3"
                width="39"
                height="39"
                src={
                  userProfileData?.data?.attributes?.profile_photo_url ||
                  '/svg/icons/user-gradient.svg'
                }
                alt=""
              />
            </div>
            <div className="d-flex flex-column gap-1">
              <p className="fs-13px text-primary mb-0">
                Welcome,{' '}
                <span className="fw-semibold">
                  {userProfileData?.data?.attributes?.first_name}{' '}
                  {userProfileData?.data?.attributes?.last_name}
                </span>
              </p>
              <a className="text-decoration-none fs-13px" href="mailto:steven@example.com">
                {userProfileData?.data?.attributes?.email}
              </a>
              <Link to="/comm-admin-centre/manage-profile" className="d-md-none d-flex gap-2">
                <p className="fs-13px text-blue-active mb-0">Manage Profile</p>
                <img src="/svg/icons/arrow-right-blue.svg" alt="" />
              </Link>
            </div>
          </div>
          <div className="d-flex flex-column gap-1 col-3 col-md-5 align-self-start justify-self-start">
            <StatusBadge title="ADMINISTRATOR" />
            <Link
              to="/comm-admin-centre/manage-profile"
              className="d-none d-md-flex align-items-center gap-2"
            >
              <p className="fs-13px text-blue-active mb-0">Manage Profile</p>
              <img src="/svg/icons/arrow-right-blue.svg" alt="" width="18" height="18" />
            </Link>
          </div>
        </div>
        <div className="d-flex align-items-center justify-content-center">
          <div className="d-none d-sm-flex flex-sm-column flex-lg-row gap-4 gap-sm-2">
            <div className="d-flex">
              <img className="me-3" src="/svg/icons/buildings-gradient.svg" alt="" />
              <div className="d-flex flex-column gap-1">
                <p className="fs-13px text-primary fw-medium mb-0">
                  {organizationProfileData?.data?.attributes?.name}.
                </p>
                <p className="fs-13px text-secondary mb-0">
                  {window.location.hostname.replace(/^app\./, '')}
                </p>
              </div>
            </div>
            <div className="d-flex flex-column align-self-end align-self-sm-start align-self-lg-end ms-sm-46px">
              <Link
                to="/comm-admin-centre/manage-company"
                className="d-flex align-items-center gap-2"
              >
                <p className="fs-13px text-blue-active w-max-content ws-nowrap mb-0">
                  Manage Company
                </p>
                <img src="/svg/icons/arrow-right-blue.svg" alt="" width="18" height="18" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="d-sm-none d-flex flex-column flex-md-row bg-white rounded shadow-sm pt-28px pb-20px ps-23px pe-25px gap-4">
        <div className="d-flex align-items-start">
          <img className="me-3" src="/svg/icons/buildings-gradient.svg" width="30" alt="" />
          <div className="d-flex flex-column">
            <p className="fs-13px text-primary fw-medium mb-1">
              {organizationProfileData?.data?.attributes?.name}.
            </p>
            <p className="fs-13px text-secondary mb-0">
              {window.location.hostname.replace(/^app\./, '')}
            </p>
            <div className="d-flex d-md-none flex-column align-self-start mt-3">
              <Link to="/comm-admin-centre/manage-company" className="d-flex gap-2">
                <p className="fs-13px text-blue-active w-max-content ws-nowrap mb-0">
                  Manage Company
                </p>
                <img src="/svg/icons/arrow-right-blue.svg" alt="" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default UserCard;
