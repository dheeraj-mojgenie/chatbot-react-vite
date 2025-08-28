import React from 'react';
import CommonTopbarHeaderStrip from './ReportTopHeaderStrip';
import ReportsAndAnalyticsSidebar from './ReportsAndAnalyticsSidebar';

function ReportsAndAnalyticsLayout({
  children,
  active = null,
  subPage = null,
  isMobile = false,
  activeTab = false,
}) {
  return (
    <div
      className="p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit1"
      style={{ padding: '16px', paddingTop: '0' }}
    >
      <CommonTopbarHeaderStrip url="/settings" title="Reports & Analytics" />
      <div>
        <div className="row">
          <div
            className={`col-lg-3 d-lg-block ${isMobile && activeTab ? 'd-none' : ''}`}
            id="sidebar"
          >
            <div
              className="p-4 bg-white rounded shadow-1 scroll-custom1"
              style={{ height: 'calc(100vh - 140px)' }}
            >
              <ReportsAndAnalyticsSidebar active={active} subPage={subPage} isMobile={isMobile} />
            </div>
          </div>

          <div
            className={`col-lg-9 ps-lg-1 analytics__main__wrap__outer d-lg-block ${
              isMobile && activeTab ? '' : 'd-none'
            }`}
            id="content"
          >
            <div
              className="p-4 bg-white rounded shadow-1 scroll-custom1"
              style={{ height: 'calc(100vh - 140px)' }}
            >
              <div>{children}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReportsAndAnalyticsLayout;
