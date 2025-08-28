import React from 'react';
import ReportTopHeaderStrip from './ReportTopHeaderStrip';

function ChartPageLayout({ children }) {
  return (
    <div
      className="wrapper d-flex flex-column flex-lg-row gap-0 gap-lg-3 p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit1 flows-pad-mob2 call__summary__height"
      style={{ padding: '16px', paddingTop: '0' }}
    >
      <div className="col-lg-12">
        <ReportTopHeaderStrip url="/settings" title="Reports & Analytics" />
        <div className="row">
          <div className="col-12" style={{ height: 'calc(100vh - 146px)' }}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChartPageLayout;
