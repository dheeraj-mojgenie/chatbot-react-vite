import React from 'react';
import { Link } from 'react-router-dom';
import CommAdminCentre from '../components/layout/CommAdminCentre';
import GoBack from '../components/common/GoBack';
import Product from '../components/Profile/Product';
import PlanDetails from '../components/License/PlanDetails';
import Breadcrumb from '../components/common/BreadCrumb';

function License() {
  return (
    <CommAdminCentre>
      <div id="tabsItem" className="scrollbox w-100">
        <div className="scrollbox-content w-100 d-lg-flex flex-column gap-3 h-100">
          <div className="bg-white rounded shadow-7 p-10px pt-md-28px pb-md-20px ps-md-23px pe-md-25px">
            <div className="d-flex gap-2 align-items-center">
              <div>
                <GoBack />
              </div>
              <div>
                <Breadcrumb data={{ current: 'License Management' }} />
              </div>
            </div>

            <p className="text-secondary mb-4">
              Define how your agents, admins and employees are authenticated into their accounts.
              Also perform other security settings.
            </p>
            <div className="bg-white rounded shadow-6 px-4 py-3 mb-5">
              <p className="text-primary fw-medium fs-14px mb-0">Purchase new products</p>
              <p className="text-secondary mb-3">5 items avaialble</p>

              <div className="d-flex flex-column flex-md-row mb-0 mb-md-3 col-12">
                <div className="col-12 col-md-4 col-lg-3 px-0 px-md-2 py-2 py-md-0 cursor-pointer">
                  <div className="border border-blue-ucla-40 border-opacity-25 rounded p-3 d-flex align-items-center h-100 d-flex align-items-center h-100">
                    <Product
                      icon="/svg/icons/headphone-sm.svg"
                      iconWidth="29"
                      status=""
                      title="Comm Support"
                    />
                  </div>
                </div>
                <div className="col-12 col-md-4 col-lg-3 px-0 px-md-2 py-2 py-md-0 cursor-pointer">
                  <div className="border border-blue-ucla-40 border-opacity-25 rounded p-3 d-flex align-items-center h-100">
                    <Product
                      icon="/svg/icons/chat-sm.svg"
                      iconWidth="29"
                      status=""
                      title="Comm Chat"
                    />
                  </div>
                </div>
                <div className="col-12 col-md-4 col-lg-3 px-0 px-md-2 py-2 py-md-0 cursor-pointer">
                  <div className="border border-blue-ucla-40 border-opacity-25 rounded p-3 d-flex align-items-center h-100">
                    <Product
                      icon="/svg/icons/mic-sm.svg"
                      iconWidth="29"
                      status=""
                      title="Comm Voice"
                    />
                  </div>
                </div>
                <div className="col-12 col-md-4 col-lg-3 px-0 px-md-2 py-2 py-md-0 cursor-pointer">
                  <div className="border border-blue-ucla-40 border-opacity-25 rounded p-3 d-flex align-items-center h-100">
                    <Product
                      icon="/svg/icons/connect-sm.svg"
                      status=""
                      iconWidth="29"
                      title="Comm Omnichannel"
                    />
                  </div>
                </div>
              </div>
              <div className="d-flex flex-column flex-md-row mb-4">
                <div className="col-12 col-md-4 col-lg-3 px-0 px-md-2 py-2 py-md-0 cursor-pointer">
                  <div className="border border-blue-ucla-40 border-opacity-25 rounded p-3 d-flex align-items-center h-100">
                    <Product
                      icon="/svg/icons/headphone-and-mic.svg"
                      iconWidth="34"
                      status=""
                      title="Comm Support + Voice"
                    />
                  </div>
                </div>
                <div className="col-12 col-md-4 col-lg-3 px-0 px-md-2 py-2 py-md-0 cursor-pointer">
                  <div className="border border-blue-ucla-40 border-opacity-25 rounded p-3 d-flex align-items-center h-100">
                    <Product
                      icon="/svg/icons/headphone-and-mic.svg"
                      iconWidth="34"
                      status=""
                      title="Comm Support + Voice"
                    />
                  </div>
                </div>
                <div className="col-12 col-md-4 col-lg-3 px-0 px-md-2 py-2 py-md-0 cursor-pointer">
                  <div className="border border-blue-ucla-40 border-opacity-25 rounded p-3 d-flex align-items-center h-100">
                    <Product
                      iconWidth="34"
                      icon="/svg/icons/headphone-and-mic.svg"
                      status=""
                      title="Comm Support + Voice"
                    />
                  </div>
                </div>
              </div>
            </div>
            <p className="text-primary fw-medium fs-15px">Existing Plan Details</p>
            <p className="fs-12px text-secondary mb-1">Account</p>
            <div className="d-flex justify-content-between">
              <div className="d-flex align-items-center gap-10px mb-4">
                <Link
                  className="text-decoration-none fw-medium fs-14px text-blue-active me-1"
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
            <div className="d-flex flex-column flex-md-row gap-4 mb-5">
              <PlanDetails
                title="Comm Chat"
                plan="Enterprise"
                license="5"
                used="1"
                expiry="July 2023"
                icon="/svg/icons/chat-sm.svg"
              />
              <PlanDetails
                title="Comm Voice"
                plan="Professional"
                license="5"
                used="3"
                expiry="July 2023"
                icon="/svg/icons/mic-sm.svg"
              />
              <PlanDetails
                title="Comm Support"
                plan="Professional"
                license="5"
                used="1"
                expiry="July 2023"
                icon="/svg/icons/headphone-sm.svg"
              />
            </div>
            <p className="fs-12px text-secondary mb-1">Account</p>
            <div className="d-flex justify-content-between mb-4">
              <div className="d-flex align-items-center gap-10px">
                <Link
                  className="text-decoration-none fw-medium fs-14px text-blue-active me-1"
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
            <div className="d-flex flex-column flex-md-row gap-4 mb-4">
              <PlanDetails
                title="Comm Chat"
                plan="Enterprise"
                license="5"
                used="1"
                expiry="July 2023"
                icon="/svg/icons/chat-sm.svg"
              />
              <PlanDetails
                title="Comm Voice"
                plan="Professional"
                license="5"
                used="3"
                expiry="July 2023"
                icon="/svg/icons/mic-sm.svg"
              />
              <PlanDetails
                title="Comm Support"
                plan="Professional"
                license="5"
                used="1"
                expiry="July 2023"
                icon="/svg/icons/headphone-sm.svg"
              />
            </div>
          </div>
        </div>
      </div>
    </CommAdminCentre>
  );
}

export default License;
