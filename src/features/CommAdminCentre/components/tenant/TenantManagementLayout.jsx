import React from 'react';
import CommonTopbarHeaderStrip from './CommonTopbarHeaderStrip';
import CommonTenantManageSidebar from './CommonTenantManageSidebar';

function TenantManagementLayout({ children, active = null }) {
  return (
    <div
      className="p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit"
      style={{ padding: '16px', paddingTop: '0' }}
    >
      <CommonTopbarHeaderStrip />
      <div>
        <div className="row">
          <div className="col-lg-3 d-lg-block d-none" id="sidebar">
            <div
              className="p-4 bg-white rounded shadow-1 scroll-custom"
              style={{ height: 'calc(100vh - 142px)' }}
            >
              <CommonTenantManageSidebar active={active} />
            </div>
          </div>
          <div className="col-lg-9 d-lg-block" id="content">
            <div
              className="p-4 bg-white rounded shadow-1 scroll-custom"
              style={{ height: 'calc(100vh - 142px)' }}
            >
              <div>{children}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TenantManagementLayout;
