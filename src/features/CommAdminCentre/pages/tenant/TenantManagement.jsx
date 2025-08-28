import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import ToastSuccess from '../../../../common/components/toast/ToastSucess';
import ToastError from '../../../../common/components/toast/ToastError';
import { AllTenantTableData } from '../../components/tenant/data';
import Layout from '../../../../common/layout';
import TenantManagementLayout from '../../components/tenant/TenantManagementLayout';
import useStore from '../../store';
import Tenant from './Tenant';
import TenantUsers from './TenantUsers';
import TenantKycApproval from './TenantKycApproval';
import TenantUsageSummary from './TenantUsageSummary';
import TenantSubscriptionApproval from './TenantSubscriptionApproval';
import '../../../../styles/scss/pages/campaigns-agent/campaigns-agent.scss';
import '../../../../styles/scss/pages/campaigns/campaign__scroll.scss';
import '../../../../styles/scss/pages/tenant/button.scss';
import '../../../../styles/scss/components/custom-toast.scss';
import '../../../../styles/scss/pages/tenant/tenant.scss';

function TenantManagement() {
  const { managementDetails, setManagementDetails, toastAction, setToastAction } = useStore();
  const location = useLocation();
  const [activeLocation, setActiveLocation] = useState('');

  const updateState = (hash, list, index) => {
    const selectedItem = list[index];
    setActiveLocation(hash);
    setManagementDetails({
      active: selectedItem.id,
    });
  };

  useEffect(() => {
    switch (location.hash) {
      case '#users':
        updateState(location.hash, AllTenantTableData, 1);
        break;
      case '#kyc-approval':
        updateState(location.hash, AllTenantTableData, 2);
        break;
      case '#usage-summary':
        updateState(location.hash, AllTenantTableData, 3);
        break;
      case '#subscription-approval':
        updateState(location.hash, AllTenantTableData, 4);
        break;
      case '#configuration':
        updateState(location.hash, AllTenantTableData, 5);
        break;
      default:
        updateState('', AllTenantTableData, 0);
        break;
    }
  }, [location.hash]);

  return (
    <Layout
      headerTitle="Gsoft admin"
      title="comm voice"
      favIcon="/assets/favIcons/favicon-voice.ico"
      sideNavIcon="/assets/comm-voice-logo.svg"
      active="/app/comm-admin-centre/tenant-details"
    >
      <TenantManagementLayout active={managementDetails?.active}>
        {activeLocation === '' && <Tenant setToastAction={setToastAction} />}
        {activeLocation === '#users' && <TenantUsers setToastAction={setToastAction} />}
        {activeLocation === '#kyc-approval' && (
          <TenantKycApproval setToastAction={setToastAction} />
        )}
        {activeLocation === '#usage-summary' && (
          <TenantUsageSummary setToastAction={setToastAction} />
        )}
        {activeLocation === '#subscription-approval' && (
          <TenantSubscriptionApproval setToastAction={setToastAction} />
        )}
        {/* {activeLocation === '#configuration' && (
          <TenantConfiguration setToastAction={setToastAction} />
        )} */}
      </TenantManagementLayout>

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

export default TenantManagement;
