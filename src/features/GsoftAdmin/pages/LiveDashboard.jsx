import React, { useState, useEffect } from 'react';
import Layout from '../../../common/layout';
import CommonHeaderStrip from '../components/LiveDashboard/CommonHeaderStrip';
import DashboardHeader from '../components/LiveDashboard/DashboardHeader';
import CallsSuccessRate from '../components/LiveDashboard/dashboardCards/CallsSuccessRate';
import RecentTransaction from '../components/LiveDashboard/dashboardCards/RecentTransaction';
import RevenueByMedium from '../components/LiveDashboard/dashboardCards/RevenueByMedium';
import CallFrequency from '../components/LiveDashboard/dashboardCards/CallFrequency';
import RecentSubscriptions from '../components/LiveDashboard/dashboardCards/RecentSubscriptions';
import SubscriptionTrend from '../components/LiveDashboard/dashboardCards/SubscriptionTrend';
import AccountInformations from '../components/LiveDashboard/dashboardCards/AccountInformations';
import { initializeApexChartsConfig } from '../../../common/utils/apexChartsConfig';
import '../../../styles/scss/pages/campaigns-agent/campaigns-agent.scss';
import '../../../styles/scss/pages/campaigns/campaign__scroll.scss';
import '../../../styles/scss/pages/tenant/button.scss';
import '../../../styles/scss/pages/live-dashboard/style.scss';

function LiveDashboard() {
  const [dashboardFilter, setDashboardFilter] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleDashboardFilterChange = (value) => {
    setDashboardFilter(value);
  };

  const handleDashboardRefresh = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  };

  useEffect(() => {
    initializeApexChartsConfig();
    handleDashboardRefresh();
    const intervalId = setInterval(() => {
      handleDashboardRefresh();
    }, 300000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <Layout
      title="Gsoft Admin Dashboard"
      sideNavIcon="/assets/sidenav/admin-image.svg"
      favIcon="/assets/favIcons/favicon-admin.ico"
      headerTitle="Gsoft Admin Dashboard"
    >
      <div
        className="p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit"
        style={{ padding: '16px', paddingTop: '0' }}
      >
        <CommonHeaderStrip url="/gsoft-admin/invoice-and-payments" title="Dashboard" />
        <div>
          <div className="row">
            <div className="col-lg-12" id="content">
              <div
                className="scroll-custom container-fluid"
                style={{ height: 'calc(100vh - 140px)', paddingLeft: 0 }}
              >
                <div className="row align-items-center">
                  <DashboardHeader
                    dashboardFilter={dashboardFilter}
                    onDashboardFilterChange={(value) => handleDashboardFilterChange(value)}
                    onDashboardRefresh={handleDashboardRefresh}
                  />
                  <AccountInformations dashboardFilter={dashboardFilter} isLoading={isLoading} />
                  <SubscriptionTrend dashboardFilter={dashboardFilter} isLoading={isLoading} />
                </div>

                <div className="row">
                  <div className="col-lg-8 mt-3">
                    <div className="row">
                      <CallFrequency dashboardFilter={dashboardFilter} isLoading={isLoading} />
                      <CallsSuccessRate dashboardFilter={dashboardFilter} isLoading={isLoading} />
                    </div>
                  </div>
                  <RecentTransaction dashboardFilter={dashboardFilter} isLoading={isLoading} />
                  <RevenueByMedium dashboardFilter={dashboardFilter} isLoading={isLoading} />
                  <RecentSubscriptions dashboardFilter={dashboardFilter} isLoading={isLoading} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default LiveDashboard;
