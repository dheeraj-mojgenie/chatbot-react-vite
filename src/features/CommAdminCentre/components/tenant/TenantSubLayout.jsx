import React from 'react';
import TenantHeaderStrip from './CommonTopbarHeaderStrip';
import Layout from '../../../../common/layout';

import '../../../../styles/scss/pages/campaigns-agent/campaigns-agent.scss';
import '../../../../styles/scss/pages/campaigns/campaign__scroll.scss';
import '../../../../styles/scss/pages/tenant/button.scss';
import '../../../../styles/scss/components/custom-toast.scss';
import '../../../../styles/scss/pages/tenant/tenant.scss';

import '../../../../styles/scss/pages/subscription/stepper.scss';
import '../../../../styles/scss/pages/subscription/create-plan.scss';

function TenantSubLayout({ children }) {
  return (
    <Layout
      headerTitle="Gsoft admin"
      title="comm voice"
      favIcon="/assets/favIcons/favicon-voice.ico"
      sideNavIcon="/assets/comm-voice-logo.svg"
      active="/app/comm-admin-centre/tenant-details"
    >
      <div
        className="wrapper p-16px1 p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit tenant-content-padding"
        style={{ padding: '16px', paddingTop: '0' }}
      >
        <TenantHeaderStrip />
        {children}
      </div>
    </Layout>
  );
}

export default TenantSubLayout;
