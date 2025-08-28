import React from 'react';
import {
  isSuperAdminFunction,
  isTenantAdminFunction,
  isTenantUserFunction,
} from '../../../common/helpers/utils';
import AdminDashboard from './AdminDashboard';
import LandingPage from './LandingPage';

function DashboardIndex() {
  const isUser = isTenantUserFunction();
  const isTenantAdmin = isTenantAdminFunction();
  const isSuperAdmin = isSuperAdminFunction();

  if (isUser) {
    return (
      <AdminDashboard
        title="Agent Dashboard"
        favIcon="/assets/favIcons/favicon-voice.ico"
        sideNavIcon="/assets/sidenav/comm-voice-logo.svg"
      />
    );
  }
  if (isTenantAdmin) {
    return (
      <LandingPage
        title="Organization Admin"
        favIcon="/assets/favIcons/organization_admin_fav.ico"
        sideNavIcon="/assets/sidenav/admin-g-logo.svg"
      />
    );
  }
  if (isSuperAdmin) {
    return (
      <AdminDashboard
        title="Gsoft Admin Dashboard"
        favIcon="/assets/favIcons/organization_admin_fav.ico"
        sideNavIcon="/assets/sidenav/admin-image.svg"
      />
    );
  }
}

export default DashboardIndex;
