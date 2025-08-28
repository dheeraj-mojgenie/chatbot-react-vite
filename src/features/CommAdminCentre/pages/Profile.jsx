import React, { useEffect, useState } from 'react';
import { useQuery } from 'react-query';

import UserCard from '../components/Profile/UserCard';
import SuccessAlert from '../../../common/components/alerts/SuccessAlert';
import AlertClose from '../../../common/components/alerts/AlertClose';
import MigrationRequest from '../components/Profile/MigrationRequest';
import ProgressBarOverlay from '../components/Profile/ProgressBarOverlay';
import Product from '../components/Profile/Product';
import CountBadge from '../../../common/components/badges/CountBadge';
import Contact from '../components/Profile/Contact';
import PlanBadge from '../components/Profile/badges/PlanBadge';
import CircularProgressBlue from '../components/Profile/CircularProgressBlue';
import WarningBadge from '../../../common/components/badges/WarningBadge';
import CommMigrate from '../components/Profile/CommMigrate';
import OtherProducts from '../components/Profile/OtherProducts';
import CommAdminCentre from '../components/layout/CommAdminCentre';
import { GetUserProfile } from '../../../common/api-collection/TenantUser/Profile';
import {
  GetOrganizationProfile,
  GetSassAdminProfile,
} from '../../../common/api-collection/TenantAdmin/Organization Profile';
import { isSuperAdminFunction } from '../../../common/helpers/utils';

function Profile() {
  const [userProfileData, setUserProfileData] = useState();
  const [organizationProfileData, setOrganizationProfileData] = useState();
  const isSuperAdmin = isSuperAdminFunction();

  const userDetails = useQuery({
    queryKey: ['userdetails'],
    queryFn: () => GetUserProfile(),
  });

  const ProfileHandler = isSuperAdmin ? GetSassAdminProfile : GetOrganizationProfile;

  const organizationDetails = useQuery({
    queryKey: ['organizationrdetails'],
    queryFn: () => ProfileHandler(),
  });

  useEffect(() => {
    setUserProfileData(userDetails?.data);
  }, [userDetails]);

  useEffect(() => {
    setOrganizationProfileData(organizationDetails?.data);
  }, [organizationDetails]);

  return (
    <CommAdminCentre>
      <div id="tabsItem" className="scrollbox w-100">
        <div className="scrollbox-content gap-3 w-100 d-flex flex-column h-100">
          <UserCard
            userProfileData={userProfileData}
            organizationProfileData={organizationProfileData}
          />
          <div className="bg-white rounded shadow-7 pt-28px pb-20px ps-16px ps-md-23px pe-16px pe-md-25px">
            <p className="mb-1 fs-14px text-primary fw-medium">Subscriptions</p>
            <p className="mb-4 fs-14px text-secondary">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce porta lectus.
            </p>
            <SuccessAlert>
              <div className="gap-3 d-flex">
                <img src="/svg/icons/check-green.svg" alt="" />
                <p className="mb-0 fs-14px">
                  Account <span className="fw-medium">abcinternational.comm.com</span> has been
                  migrated <span className="fw-medium">successfully.</span>
                </p>
              </div>
              <AlertClose />
            </SuccessAlert>

            <MigrationRequest />

            <div className="position-relative">
              <ProgressBarOverlay active={false} />
              <p className="mb-1 fs-12px text-secondary">Account</p>
              <div className="mb-4 d-flex align-items-center gap-10px">
                <a
                  className="text-decoration-none fw-medium fs-14px text-blue-active me-1"
                  href="/"
                >
                  abcinternational.comm.com
                </a>
                <button
                  type="button"
                  className="btn p-0"
                  data-bs-toggle="tooltip"
                  data-bs-placement="top"
                  data-bs-html="true"
                  data-bs-title="This is the Account url. You can <br/> click on it to open the product."
                >
                  <img
                    className="cursor-pointer o-85-hover"
                    src="/svg/icons/info-gray.svg"
                    alt=""
                  />
                </button>
                <button
                  type="button"
                  className="btn p-0"
                  data-bs-toggle="tooltip"
                  data-bs-placement="top"
                  data-bs-html="true"
                  data-bs-title="Click to copy"
                >
                  <img
                    className="cursor-pointer o-85-hover"
                    src="/svg/icons/copy-gray.svg"
                    alt=""
                  />
                </button>
              </div>
              <div className="d-flex align-items-center justify-content-between">
                <Product icon="/svg/icons/mic.svg" title="Comm Voice" status="Active" />
                <div className="d-flex align-items-center gap-11px btn-group dropup">
                  <div className="cursor-pointer" data-bs-toggle="dropdown" aria-expanded="false">
                    <CountBadge from="6" to="8" />
                  </div>
                  <div className="dropdown-menu py-18px px-20px">
                    <p className="mb-2 text-primary fw-semibold">Comm Voice</p>
                    <p className="text-secondary mb-20px">6 of 8 License assigned</p>
                    <div className="d-flex flex-column gap-9px">
                      <Contact
                        avatar="/images/users/rodha.png"
                        name="Rhoda Report"
                        email="Rhoda@123.com"
                        phone="+914527353637"
                      />
                      <Contact
                        avatar="/images/users/augusta.png"
                        name="Augusta Wind"
                        email="Augusta@123.com"
                        phone="+914527353637"
                      />
                      <Contact
                        avatar="/images/users/william.png"
                        name="William Stock"
                        email="William@123.com"
                        phone="+914527353637"
                      />
                      <Contact
                        avatar="/images/users/margret.png"
                        name="Margret Rowlt"
                        email="Margret@123.com"
                        phone="+914527353637"
                      />
                    </div>
                  </div>
                  <p className="mb-0 fs-13px text-primary me-2">license assigned</p>
                  <div className="d-none d-sm-block">
                    <PlanBadge plan="Enterprise" />
                  </div>
                </div>
              </div>
              <div className="mt-4 d-sm-none d-block">
                <PlanBadge plan="Enterprise" />
              </div>
              <hr className="border-blue-shade" />
              <div className="d-flex align-items-center justify-content-between">
                <div className="gap-3 d-flex flex-column">
                  <Product icon="/svg/icons/chat.svg" title="Comm Chat" status="Active" />
                  <div className="d-flex d-md-none">
                    <CircularProgressBlue value="8" dataPercentage="50" />
                  </div>
                </div>
                <div className="d-flex align-items-center gap-18px">
                  <div className="d-none d-md-block">
                    <CircularProgressBlue value="6" dataPercentage="30" />
                  </div>
                  <button type="button" className="text-white btn btn-black fw-medium">
                    Purchase
                  </button>
                </div>
              </div>
              <hr className="border-blue-shade" />
              <div className="mb-4 d-flex align-items-center justify-content-between">
                <div className="gap-3 d-flex flex-column">
                  <Product
                    icon="/svg/icons/headphone.svg"
                    title="Comm Support"
                    status="Last active: 2min ago"
                  />
                  <div className="d-md-none d-flex">
                    <CircularProgressBlue value="8" dataPercentage="50" />
                  </div>
                </div>
                <div className="d-flex align-items-center gap-18px">
                  <div className="d-none d-md-block">
                    <CircularProgressBlue value="8" dataPercentage="50" />
                  </div>

                  <button type="button" className="text-white btn btn-black fw-medium">
                    Purchase
                  </button>
                </div>
              </div>
            </div>
            <p className="mt-5 mb-1 fs-12px text-secondary">Account</p>
            <div className="mb-4 d-flex align-items-center gap-10px">
              <a className="text-decoration-none fw-medium fs-14px text-blue-active me-1" href="/">
                abcinternational_prod1.comm.com
              </a>
              <button
                type="button"
                className="btn p-0"
                data-bs-toggle="tooltip"
                data-bs-placement="top"
                data-bs-html="true"
                data-bs-title="This is the Account url. You can <br/> click on it to open the product."
              >
                <img className="cursor-pointer o-85-hover" src="/svg/icons/info-gray.svg" alt="" />
              </button>
              <button
                type="button"
                className="btn p-0"
                data-bs-toggle="tooltip"
                data-bs-placement="top"
                data-bs-html="true"
                data-bs-title="Click to copy"
              >
                <img className="cursor-pointer o-85-hover" src="/svg/icons/copy-gray.svg" alt="" />
              </button>
            </div>
            <div className="d-flex align-items-center justify-content-between">
              <Product icon="/svg/icons/mic.svg" title="Comm Voice" status="Active" />
              <div className="d-flex align-items-center gap-11px btn-group dropup">
                <div className="cursor-pointer" data-bs-toggle="dropdown" aria-expanded="false">
                  <CountBadge from="6" to="8" />
                </div>
                <div className="dropdown-menu py-18px px-20px">
                  <p className="mb-2 text-primary fw-semibold">Comm Voice</p>
                  <p className="text-secondary mb-20px">6 of 8 License assigned</p>
                  <div className="d-flex flex-column gap-9px">
                    <Contact
                      avatar="/images/users/rodha.png"
                      name="Rhoda Report"
                      email="Rhoda@123.com"
                      phone="+914527353637"
                    />
                    <Contact
                      avatar="/images/users/augusta.png"
                      name="Augusta Wind"
                      email="Augusta@123.com"
                      phone="+914527353637"
                    />
                    <Contact
                      avatar="/images/users/william.png"
                      name="William Stock"
                      email="William@123.com"
                      phone="+914527353637"
                    />
                    <Contact
                      avatar="/images/users/margret.png"
                      name="Margret Rowlt"
                      email="Margret@123.com"
                      phone="+914527353637"
                    />
                  </div>
                </div>
                <p className="mb-0 fs-13px text-primary me-2">license assigned</p>
                <div className="d-none d-sm-block">
                  <PlanBadge plan="Enterprise" />
                </div>
              </div>
            </div>
            <div className="mt-4 d-sm-none d-block">
              <PlanBadge plan="Enterprise" />
            </div>
            <hr className="border-blue-shade" />
            <div className="d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between">
              <div className="d-flex justify-content-between w-100 w-md-max-content">
                <Product icon="/svg/icons/chat.svg" title="Comm Chat" status="Active" />
                <div className="d-md-none d-block">
                  <WarningBadge
                    title="Trial period expired"
                    pill={false}
                    icon="/svg/icons/warning-alert.svg"
                    className=""
                  />
                </div>
              </div>
              <div className="mt-2 d-flex justify-content-between justify-content-md-start w-100 w-md-max-content align-items-center gap-18px mt-md-0">
                <div className="d-none d-md-block">
                  <WarningBadge
                    title="Trial period expired"
                    pill={false}
                    icon="/svg/icons/warning-alert.svg"
                    className=""
                  />
                </div>

                <CircularProgressBlue value="0" dataPercentage="0" />
                <button type="button" className="text-white btn btn-black fw-medium">
                  Purchase
                </button>
              </div>
            </div>
          </div>
          <div className="bg-white rounded shadow-sm d-flex flex-column flex-md-row">
            <CommMigrate />
          </div>
          <div className="bg-white rounded shadow-sm d-flex flex-column flex-md-row">
            <OtherProducts />
          </div>
        </div>
      </div>
    </CommAdminCentre>
  );
}

export default Profile;
