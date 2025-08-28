import React from 'react';
import { Link } from 'react-router-dom';
import Breadcrumb from '../components/common/BreadCrumb';
import GoBack from '../components/common/GoBack';
import AddUser from '../components/License/AddUsers';
import LicenseRow from '../components/License/LicenseRow';
import CommAdminCentre from '../components/layout/CommAdminCentre';

function LicenseUsers() {
  const path = {
    items: [{ name: 'License Management', url: '/comm-admin-centre/license' }],
    current: 'Users',
  };
  return (
    <CommAdminCentre>
      <div id="tabsItem" className="scrollbox w-100">
        <div className="scrollbox-content w-100 d-lg-flex flex-column gap-3 h-100">
          <div className="bg-white rounded shadow-7 pt-28px pb-20px ps-10px ps-md-23px pe-10px pe-md-25px">
            <div className="d-none d-md-flex">
              <Breadcrumb data={path} />
            </div>
            <div className="d-flex d-md-none gap-2 align-items-center mb-22px">
              <div>
                <GoBack />
              </div>
              <p className="text-primary fw-medium fs-14px mb-0">Users</p>
            </div>
            <p className="text-secondary mb-4">
              Define how your agents, admins and employees are authenticated into their accounts.
              Also perform other security settings.
            </p>
            <div className="bg-white shadow-6 rounded d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between gap-3 p-4 mb-4">
              <div className="d-flex gap-3">
                <img src="/svg/icons/chat.svg" alt="" />
                <div className="d-flex flex-column">
                  <p className="fs-12px text-secondary mb-1">Account</p>
                  <div className="d-flex justify-content-between">
                    <div className="d-flex align-items-center gap-10px">
                      <Link
                        className="text-decoration-none fw-medium fs-13px text-blue-active me-1"
                        to="/"
                      >
                        abcinternational.comm.com
                      </Link>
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
                  </div>
                </div>
              </div>
              <div className="d-flex.flex-column">
                <div className="d-flex gap-4 mb-2">
                  <p className="text-secondary mb-0">
                    Plan: <span className="text-blue-badge fw-medium">Enterprise</span>
                  </p>
                  <Link to="/" className="text-blue-active">
                    Change plan
                  </Link>
                </div>
                <p className="text-secondary mb-0">Plan expires on July 2023</p>
              </div>
              <div className="d-flex align-items-center gap-3">
                <p className="text-primary mb-0">
                  Agent licenses: <span className="fw-semibold"> 5</span>
                </p>
                <div
                  className="circle-wrap align-self-end"
                  data-bs-toggle="tooltip"
                  data-bs-placement="top"
                  data-bs-title="1 of 5 agent license were used"
                >
                  <div className="circle position-relative">
                    <div className="mask full">
                      <div className="fill" />
                    </div>
                    <div className="mask half">
                      <div className="fill" />
                    </div>
                    <div className="inside-circle">1/5</div>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-primary fw-medium mb-3">3 License applied</p>
            <AddUser />
            <div className="d-flex flex-column gap-2">
              <LicenseRow />
              <LicenseRow />
              <LicenseRow />
            </div>
            <div className="d-flex flex-column flex-md-row gap-3 justify-content-between mt-4">
              <p className="fs-12px mb-0">
                <span className="text-primary fw-semibold"> 3</span>
                <span className="text-secondary"> Record(s) available</span>
              </p>
              <div className="d-flex align-items-center gap-3">
                <p className="text-secondary mb-0">Show</p>
                <input
                  type="text"
                  className="form-control bg-white w-50px h-50px text-center"
                  id="exampleFormControlInput1"
                  placeholder=""
                  defaultValue="10"
                />
                <p className="text-secondary mb-0 me-3">records</p>
                <button
                  type="button"
                  className="btn btn-roman-silver o-50 d-flex align-items-center justify-content-center w-40px h-40px"
                >
                  <img src="/svg/icons/prev-white.svg" alt="" />
                </button>
                <button
                  type="button"
                  className="btn btn-ghost-white d-flex align-items-center justify-content-center w-40px h-40px"
                >
                  1
                </button>
                <button
                  type="button"
                  className="btn btn-white border d-flex align-items-center justify-content-center w-40px h-40px"
                >
                  <img src="/svg/icons/next-gray.svg" alt="" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CommAdminCentre>
  );
}

export default LicenseUsers;
