import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ReportsMenuList, ChartsPagesList } from '../data';
import Layout from '../../../common/layout';
import useStore from '../store';
import ToastError from '../../../common/components/toast/ToastError';
import ToastSuccess from '../../../common/components/toast/ToastSucess';
import ReportsAndAnalyticsLayout from '../components/ReportsAndAnalytics/components/ReportsAndAnalyticsLayout';
import ChartPageLayout from '../components/ReportsAndAnalytics/components/ChartPageLayout';
import '../../../styles/scss/pages/campaigns-agent/campaigns-agent.scss';
import '../../../styles/scss/pages/campaigns/campaign__scroll.scss';
import '../../../styles/scss/pages/reports/style.scss';
import '../../../styles/scss/pages/tenant/button.scss';
import '../../../styles/scss/pages/analytics-dashboard/analytics_graph.scss';
import '../../../styles/scss/pages/gsoft-admin-invoice-and-payment/style.scss';
import '../../../styles/scss/pages/analytics-dashboard/call-report-list-item.scss';
import '../../../styles/scss/components/subhead.scss';

import Calling from '../components/ReportsAndAnalytics/calling/Calling';
import Kyc from '../components/ReportsAndAnalytics/kyc/Kyc';
import VendorOperations from '../components/ReportsAndAnalytics/vendorOperations/VendorOperations';
import CallFlowBuilder from '../components/ReportsAndAnalytics/callFlowBuilder/CallFlowBuilder';
import Subscription from '../components/ReportsAndAnalytics/subscription/Subscription';
import TenantManagement from '../components/ReportsAndAnalytics/tenantManagement/TenantManagement';
import InvoicesPayments from '../components/ReportsAndAnalytics/invoicesPayments/InvoicesPayments';
import Wallet from '../components/ReportsAndAnalytics/wallet/Wallet';
import System from '../components/ReportsAndAnalytics/system/System';
import Favorites from '../components/ReportsAndAnalytics/favorites/Favorites';
import CustomerUsage from '../components/ReportsAndAnalytics/calling/customer-usage/CustomerUsage';
import CallQualityMetrics from '../components/ReportsAndAnalytics/calling/call-quality-metrics/CallQualityMetrics';
import CallTrafficAnalysis from '../components/ReportsAndAnalytics/calling/call-traffic-analysis/CallTrafficAnalysis';
import KycStatusByTenants from '../components/ReportsAndAnalytics/kyc/kyc-status-by-tenants/KycStatusByTenants';
import KycStatusOverview from '../components/ReportsAndAnalytics/kyc/ kyc-status-overview/KycStatusOverview';
import VendorUtilization from '../components/ReportsAndAnalytics/vendorOperations/vendor-utilization/VendorUtilization';
import VendorPerformance from '../components/ReportsAndAnalytics/vendorOperations/vendor-performance/VendorPerformance';
import VendorCost from '../components/ReportsAndAnalytics/vendorOperations/vendor-cost/VendorCost';
import CallFlowUtilization from '../components/ReportsAndAnalytics/callFlowBuilder/call-flow-utilization/CallFlowUtilization';
import ActiveSubscriptions from '../components/ReportsAndAnalytics/subscription/active-subscriptions/ActiveSubscriptions';
import PlanPerformance from '../components/ReportsAndAnalytics/subscription/plan-performance/PlanPerformance';
import TenantSummary from '../components/ReportsAndAnalytics/tenantManagement/tenant-summary/TenantSummary';
import TenantGrowth from '../components/ReportsAndAnalytics/tenantManagement/tenant-growth/TenantGrowth';
import ResourceUsageByTenants from '../components/ReportsAndAnalytics/tenantManagement/resource-usage-by-tenants/ResourceUsageByTenants';
import VendorUtilizationByTenants from '../components/ReportsAndAnalytics/tenantManagement/vendor-utilization-by-tenants/VendorUtilizationByTenants';
import VendorPerformanceByTenants from '../components/ReportsAndAnalytics/tenantManagement/vendor-performanc-by-tenants/VendorPerformanceByTenants';
import VendorCostByTenants from '../components/ReportsAndAnalytics/tenantManagement/vendor-cost-by-tenants/VendorCostByTenants';
import WalletBalanceByTenants from '../components/ReportsAndAnalytics/tenantManagement/wallet-balance-by-tenants/WalletBalanceByTenants';
import UsageReport from '../components/ReportsAndAnalytics/invoicesPayments/usage-report/UsageReport';
import PaymentHistory from '../components/ReportsAndAnalytics/invoicesPayments/payment-history/PaymentHistory';
import TaxSummary from '../components/ReportsAndAnalytics/invoicesPayments/tax-summary/TaxSummary';
import RevenueSummary from '../components/ReportsAndAnalytics/invoicesPayments/revenue-summary/RevenueSummary';
import AgingReport from '../components/ReportsAndAnalytics/invoicesPayments/aging-report/AgingReport';
import SubscriptionPlanChange from '../components/ReportsAndAnalytics/invoicesPayments/subscription-plan-change/SubscriptionPlanChange';
import WalletBalanceOverview from '../components/ReportsAndAnalytics/wallet/wallet-balance-overview/WalletBalanceOverview';
import WalletRechargeTrends from '../components/ReportsAndAnalytics/wallet/wallet-recharge-trends/WalletRechargeTrends';
import SpendingPatterns from '../components/ReportsAndAnalytics/wallet/spending-patterns/SpendingPatterns';
import AlertReports from '../components/ReportsAndAnalytics/system/alert-reports/AlertReports';
import UsageTrends from '../components/ReportsAndAnalytics/system/usage-trends/UsageTrends';
import SystemHealth from '../components/ReportsAndAnalytics/system/system-health/SystemHealth';

function ReportsAndAnalytics() {
  const { managementDetails, setManagementDetails, toastAction, setToastAction } = useStore();
  const location = useLocation();
  const [isMobile, setIsMobile] = useState(window.innerWidth < 991);

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 991;
      setIsMobile(mobile);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const { hash } = location;
    const selectedListItem = ReportsMenuList.find((item) => item.href.endsWith(hash));
    const selectedChartPage = ChartsPagesList.find((item) => item.href.endsWith(hash));

    if (selectedListItem) {
      setManagementDetails({
        active: selectedListItem.name,
        activeLocation: hash || '',
        layout: 'list',
      });
    } else if (selectedChartPage) {
      setManagementDetails({
        active: selectedChartPage.name,
        activeLocation: hash || '',
        layout: 'chart',
      });
    } else {
      setManagementDetails({
        active: 'Calling',
        activeLocation: hash || '',
        layout: 'list',
      });
    }
  }, [location.hash, setManagementDetails]);

  const handleMobileViewClose = () => {
    setManagementDetails({ ...managementDetails, activeTab: false });
  };

  return (
    <Layout
      title="Gsoft Admin"
      headerTitle={managementDetails?.layout === 'list' ? 'Settings' : 'Analytic Reports'}
      active="/app/gsoft-admin/reports"
      // sideNavIcon="/assets/sidenav/admin-image.svg"
      // favIcon="/assets/favIcons/favicon-admin.ico"
    >
      {managementDetails?.layout === 'list' && (
        <ReportsAndAnalyticsLayout
          active={managementDetails?.active}
          subPage={managementDetails?.subPage}
          isMobile={isMobile}
          activeTab={managementDetails?.activeTab}
        >
          {managementDetails?.activeLocation === '' && (
            <Calling setToastAction={setToastAction} onClose={handleMobileViewClose} />
          )}
          {managementDetails?.activeLocation === '#kyc' && (
            <Kyc setToastAction={setToastAction} onClose={handleMobileViewClose} />
          )}
          {managementDetails?.activeLocation === '#vendor-operations' && (
            <VendorOperations setToastAction={setToastAction} onClose={handleMobileViewClose} />
          )}
          {managementDetails?.activeLocation === '#call-flow-builder' && (
            <CallFlowBuilder setToastAction={setToastAction} onClose={handleMobileViewClose} />
          )}
          {managementDetails?.activeLocation === '#subscription' && (
            <Subscription setToastAction={setToastAction} onClose={handleMobileViewClose} />
          )}
          {managementDetails?.activeLocation === '#tenant-management' && (
            <TenantManagement setToastAction={setToastAction} onClose={handleMobileViewClose} />
          )}
          {managementDetails?.activeLocation === '#invoice-payments' && (
            <InvoicesPayments setToastAction={setToastAction} onClose={handleMobileViewClose} />
          )}
          {managementDetails?.activeLocation === '#wallet' && (
            <Wallet setToastAction={setToastAction} onClose={handleMobileViewClose} />
          )}
          {managementDetails?.activeLocation === '#system' && (
            <System setToastAction={setToastAction} onClose={handleMobileViewClose} />
          )}
          {managementDetails?.activeLocation === '#favorites' && (
            <Favorites setToastAction={setToastAction} onClose={handleMobileViewClose} />
          )}
        </ReportsAndAnalyticsLayout>
      )}

      {managementDetails?.layout === 'chart' && (
        <ChartPageLayout>
          {managementDetails?.activeLocation === '#call-traffic-analysis' && (
            <CallTrafficAnalysis setToastAction={setToastAction} />
          )}
          {managementDetails?.activeLocation === '#call-quality-metrics' && (
            <CallQualityMetrics setToastAction={setToastAction} />
          )}
          {managementDetails?.activeLocation === '#customer-usage' && (
            <CustomerUsage setToastAction={setToastAction} />
          )}
          {managementDetails?.activeLocation === '#kyc-status-overview' && (
            <KycStatusOverview setToastAction={setToastAction} />
          )}
          {managementDetails?.activeLocation === '#kyc-status-by-tenants' && (
            <KycStatusByTenants setToastAction={setToastAction} />
          )}
          {managementDetails?.activeLocation === '#vendor-utilization' && (
            <VendorUtilization setToastAction={setToastAction} />
          )}
          {managementDetails?.activeLocation === '#vendor-performance' && (
            <VendorPerformance setToastAction={setToastAction} />
          )}
          {managementDetails?.activeLocation === '#vendor-cost' && (
            <VendorCost setToastAction={setToastAction} />
          )}
          {managementDetails?.activeLocation === '#applet-utilization' && (
            <CallFlowUtilization setToastAction={setToastAction} />
          )}
          {managementDetails?.activeLocation === '#active-subscription' && (
            <ActiveSubscriptions setToastAction={setToastAction} />
          )}
          {managementDetails?.activeLocation === '#plan-performance' && (
            <PlanPerformance setToastAction={setToastAction} />
          )}
          {managementDetails?.activeLocation === '#tenant-summary' && (
            <TenantSummary setToastAction={setToastAction} />
          )}
          {managementDetails?.activeLocation === '#tenant-growth' && (
            <TenantGrowth setToastAction={setToastAction} />
          )}
          {managementDetails?.activeLocation === '#tenant-resources' && (
            <ResourceUsageByTenants setToastAction={setToastAction} />
          )}
          {managementDetails?.activeLocation === '#tenant-vendor-utilization' && (
            <VendorUtilizationByTenants setToastAction={setToastAction} />
          )}
          {managementDetails?.activeLocation === '#tenant-vendor-performance' && (
            <VendorPerformanceByTenants setToastAction={setToastAction} />
          )}
          {managementDetails?.activeLocation === '#tenant-vendor-cost' && (
            <VendorCostByTenants setToastAction={setToastAction} />
          )}
          {managementDetails?.activeLocation === '#tenant-wallet' && (
            <WalletBalanceByTenants setToastAction={setToastAction} />
          )}
          {managementDetails?.activeLocation === '#usage-report' && (
            <UsageReport setToastAction={setToastAction} />
          )}
          {managementDetails?.activeLocation === '#payment-history' && (
            <PaymentHistory setToastAction={setToastAction} />
          )}
          {managementDetails?.activeLocation === '#tax-summary' && (
            <TaxSummary setToastAction={setToastAction} />
          )}
          {managementDetails?.activeLocation === '#revenue-summary' && (
            <RevenueSummary setToastAction={setToastAction} />
          )}
          {managementDetails?.activeLocation === '#aging-report' && (
            <AgingReport setToastAction={setToastAction} />
          )}
          {managementDetails?.activeLocation === '#subscription-plan-change' && (
            <SubscriptionPlanChange setToastAction={setToastAction} />
          )}
          {managementDetails?.activeLocation === '#wallet-balance' && (
            <WalletBalanceOverview setToastAction={setToastAction} />
          )}
          {managementDetails?.activeLocation === '#wallet-recharge' && (
            <WalletRechargeTrends setToastAction={setToastAction} />
          )}
          {managementDetails?.activeLocation === '#spending-pattern' && (
            <SpendingPatterns setToastAction={setToastAction} />
          )}
          {managementDetails?.activeLocation === '#system-health' && (
            <SystemHealth setToastAction={setToastAction} />
          )}
          {managementDetails?.activeLocation === '#usage-trends' && (
            <UsageTrends setToastAction={setToastAction} />
          )}
          {managementDetails?.activeLocation === '#alert-reports' && (
            <AlertReports setToastAction={setToastAction} />
          )}
        </ChartPageLayout>
      )}

      {toastAction.type === 'success' ? (
        <ToastSuccess
          id="smsSendButtonMsg"
          onClose={() => {
            setToastAction({ isVisible: false });
          }}
          showToast={toastAction?.isVisible}
        >
          <span>{toastAction?.message}</span>
        </ToastSuccess>
      ) : (
        <ToastError
          id="RenameWidgetMsg"
          onClose={() => {
            setToastAction({ isVisible: false, message: '' });
          }}
          showToast={toastAction?.isVisible}
          isSuccess={false}
        >
          <span>{toastAction?.message}</span>
        </ToastError>
      )}
    </Layout>
  );
}

export default ReportsAndAnalytics;
