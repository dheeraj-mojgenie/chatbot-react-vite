import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Layout from '../../../../common/layout';
import useStore from '../../store';
import ToastSuccess from '../../../../common/components/toast/ToastSucess';
import ToastError from '../../../../common/components/toast/ToastError';
import { AllTenantTableData } from '../../components/tenant/data';
import ChannelDidNumber from './ChannelDidNumber';
import ChannelVerificationHistory from './ChannelVerificationHistory';
import CannelManagementLayout from '../../components/channels/CannelManagementLayout';
import '../../../../styles/scss/pages/campaigns-agent/campaigns-agent.scss';
import '../../../../styles/scss/pages/campaigns/campaign__scroll.scss';
import '../../../../styles/scss/pages/tenant/button.scss';
import '../../../../styles/scss/pages/tenant/tenant.scss';
import '../../../../styles/scss/components/custom-toast.scss';
import '../../../../styles/scss/pages/channels/channels.scss';

function ChannelManagement() {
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
      case '#verification-history':
        updateState(location.hash, AllTenantTableData, 1);
        break;
      default:
        updateState('', AllTenantTableData, 0);
        break;
    }
  }, [location.hash]);

  return (
    <Layout
      headerTitle="Gsoft admin"
      favIcon="/assets/favIcons/favicon-voice.ico"
      title="comm voice"
      sideNavIcon="/assets/comm-voice-logo.svg"
      active="/app/comm-telephony/vendor-management"
    >
      <CannelManagementLayout active={managementDetails?.active}>
        {activeLocation === '' && <ChannelDidNumber setToastAction={setToastAction} />}
        {activeLocation === '#verification-history' && (
          <ChannelVerificationHistory setToastAction={setToastAction} />
        )}
      </CannelManagementLayout>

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

export default ChannelManagement;
