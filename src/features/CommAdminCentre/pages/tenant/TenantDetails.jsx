import React from 'react';
import { useParams } from 'react-router-dom';
import TenantSubLayout from '../../components/tenant/TenantSubLayout';
import '../../../../styles/scss/pages/campaigns-agent/campaigns-agent.scss';
import '../../../../styles/scss/pages/campaigns/campaign__scroll.scss';
import '../../../../styles/scss/pages/tenant/button.scss';
import '../../../../styles/scss/pages/tenant/tenant.scss';
import TenantDetailSubHeader from '../../components/tenant/tenant-deails/TenantDetailSubHeader';
import useStore from '../../store';
import TenantBasicDetails from '../../components/tenant/tenant-deails/TenantBasicDetails';
import TenantSubscriptionDetails from '../../components/tenant/tenant-deails/TenantSubscriptionDetails';
import TenantUserDetails from '../../components/tenant/tenant-deails/TenantUserDetails';
import TenantVirtualNumber from '../../components/tenant/tenant-deails/TenantVirtualNumber';
import TenantTransactions from '../../components/tenant/tenant-deails/TenantTransactions';
import TenantDetailTabHeader from '../../components/tenant/tenant-deails/TenantDetailTabHeader';
import ToastSuccess from '../../../../common/components/toast/ToastSucess';
import ToastError from '../../../../common/components/toast/ToastError';

const TABS = {
  BASIC_DETAILS: 'basic-details',
  SUBSCRIPTIONS: 'subscriptions',
  USER_DETAILS: 'user-details',
  VIRTUAL_NUMBER: 'virtual-number',
  INVOICE: 'invoice',
  ACTIVITY_LOG: 'activity-log',
};

function TenantDetails() {
  const { toastAction, setToastAction, tenantDetailTab, setTenantDetailTab } = useStore();
  const { id } = useParams();

  const renderTabContent = () => {
    switch (tenantDetailTab) {
      case TABS.BASIC_DETAILS:
        return <TenantBasicDetails tenantId={id} />;
      case TABS.SUBSCRIPTIONS:
        return <TenantSubscriptionDetails id={id} />;
      case TABS.USER_DETAILS:
        return <TenantUserDetails id={id} />;
      case TABS.VIRTUAL_NUMBER:
        return <TenantVirtualNumber id={id} />;
      case TABS.INVOICE:
        return <TenantTransactions id={id} />;
      default:
        return null;
    }
  };
  return (
    <TenantSubLayout>
      <div className="scroll-custom" style={{ height: 'calc(100vh - 140px)' }}>
        <div>
          <TenantDetailSubHeader tenantId={id} />
        </div>
        <div className="mt-3">
          <div
            className="p-4 rounded border shadow-1 bg-white"
            style={{ minHeight: 'calc(100vh - 234px)' }}
          >
            <div>
              <TenantDetailTabHeader activeTab={tenantDetailTab} onTabChange={setTenantDetailTab} />
            </div>
            <div className="mt-4">{renderTabContent()}</div>
          </div>
        </div>
      </div>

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
    </TenantSubLayout>
  );
}

export default TenantDetails;
