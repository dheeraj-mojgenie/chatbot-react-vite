import { Link, useNavigate } from 'react-router-dom';
import React from 'react';

import SidebarMenuList from './SidebarMenuList';

function AdminSettingsLayout({ active = null, count = 0, title1 = '', title2 = '', children }) {
  const navigate = useNavigate();

  return (
    <div className="wrapper">
      <div className="bg-gray-bright w-100">
        <div
          className="gap-3 p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit p-16px-none"
          style={{ padding: '1rem' }}
        >
          <div className="bg-white shadow-1 rounded pt-20px pb-20px ps-20px pe-20px scrollbox-content h-100 roles-mobile-padding">
            <div className="d-flex gap-2 left-mob vendor-left-mob mb-0 mb-lg-4 mb-sm-4 mb-md-4 mb-xl-4 align-items-center">
              <div className="roles-top">
                <h5 className="fs-16px fw-500 d-flex gap-2 mb-0 align-items-lg-center justify-content-lg-between">
                  <div
                    className="bg-dark-gray-color left-widget d-none d-lg-block"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/settings');
                    }}
                  >
                    <a
                      href="/comm-voice-admin/"
                      className="d-flex justify-content-center"
                      onClick={(e) => e.preventDefault()}
                    >
                      <img src="/assets/leftback.svg" alt="" />
                    </a>
                  </div>
                  <Link to="/settings" className="d-block d-lg-none">
                    <img src="/assets/left-arrow-black.svg" className="me-2" alt="" />
                  </Link>
                  Vendor Management
                </h5>
              </div>
            </div>

            <div className="pb-3 mt-1">
              <div className="row">
                <SidebarMenuList count={count} active={active} />
                <div className=" col-lg-9 col-sm-12">
                  <div className="scroll-custom scroll-carrier carrier-pad">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h6 className="mb-0 fs-15px">{title1}</h6>
                      <p className="mb-0 fs-13px">
                        <span className="fw-bolder">{count}</span> {title2}
                      </p>
                    </div>
                    {children}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminSettingsLayout;
