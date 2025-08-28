import React from 'react';
import SettingsTab from '../components/SettingsTab';
import Layout from '../../../common/layout';
import useStore from '../store';
import '../../../styles/scss/pages/subscription/subscription.scss';

function SettingsSuperAdmin() {
  const { activeTab, setActiveTab } = useStore();

  return (
    <Layout
      title="Gsoft Admin"
      sideNavIcon="/assets/sidenav/admin-image.svg"
      favIcon="/assets/favIcons/favicon-admin.ico"
      headerTitle="Settings"
    >
      <div
        className="wrapper p-16px-none p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit"
        style={{ padding: '1rem' }}
      >
        <div className="h-100 scroll-custom">
          <div className="container">
            <h4 className="fs-15px fw-500 my-4">Gsoft Admin Settings</h4>
            <div>
              <SettingsTab setActiveTab={setActiveTab} activeTab={activeTab} />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default SettingsSuperAdmin;
