import React from 'react';
import CommonTopbarHeaderStrip from '../Common/CommonTopbarHeaderStrip';
import InvoiceAndPaymentsSidebar from './InvoiceAndPaymentsSidebar';
import '../../../../styles/scss/pages/campaigns-agent/campaigns-agent.scss';
import '../../../../styles/scss/pages/campaigns/campaign__scroll.scss';
import '../../../../styles/scss/pages/tenant/button.scss';
import '../../../../styles/scss/pages/tenant/tenant.scss';

function InvoiceAndPaymentsLayout({ children, active = null, subPage = null }) {
  return (
    <div
      className="p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit"
      style={{ padding: '16px', paddingTop: '0' }}
    >
      <CommonTopbarHeaderStrip url="/settings" title="Invoices & Payments" />
      <div>
        <div className="row">
          <div className="col-lg-3 d-lg-block d-none" id="sidebar">
            <div
              className="p-4 bg-white rounded shadow-1 scroll-custom1"
              style={{ height: 'calc(100vh - 146px)' }}
            >
              <InvoiceAndPaymentsSidebar active={active} subPage={subPage} />
            </div>
          </div>

          <div className="col-lg-9 ps-lg-1 analytics__main__wrap__outer d-lg-block" id="content">
            <div
              className="p-4 bg-white rounded shadow-1 scroll-custom"
              style={{ height: 'calc(100vh - 146px)' }}
            >
              <div>{children}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InvoiceAndPaymentsLayout;
