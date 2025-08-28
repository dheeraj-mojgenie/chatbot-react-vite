import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import AdminSettingsLayout from '../components/common/AdminSettingsLayout';
import VendorPlansAndPackges from './VendorPlansAndPackges';
import VendorLocalSwitch from './VendorLocalSwitch';
import VendorPackages from './VendorPackages';
import VendorCarriers from './VendorCarriers';
import Layout from '../../../common/layout';
import VendorDidPlan from './VendorDidPlan';
import { list1, list2 } from '../data/data';
import VendorBatch from './VendorBatch';
import useStore from '../store/store';
import VendorLot from './VendorLot';
import VendorCarrierPlan from './vendorCarrierPlan';
import ToastSuccess from '../../../common/components/toast/ToastSucess';
import ToastError from '../../../common/components/toast/ToastError';

function VendorManagement() {
  const { details, setDetails, updateCount, toastAction, setToastAction } = useStore();
  const location = useLocation();
  const [activeLocation, setActiveLocation] = useState('#vendor-plans-and-packges');

  const updateState = (hash, list, index) => {
    const selectedItem = list[index];
    setActiveLocation(hash);
    setDetails({
      title1: selectedItem.name,
      title2: selectedItem.sub,
      count: 0,
      active: selectedItem.id,
    });
  };

  useEffect(() => {
    switch (location.hash) {
      case '#vendor-carriers':
        updateState(location.hash, list1, 1);
        break;
      case '#vendor-batch':
        updateState(location.hash, list1, 2);
        break;
      case '#vendor-lot':
        updateState(location.hash, list1, 3);
        break;
      case '#vendor-local-switch':
        updateState(location.hash, list1, 4);
        break;
      case '#vendor-carrier-plan':
        updateState(location.hash, list2, 0);
        break;
      case '#vendor-did-plan':
        updateState(location.hash, list2, 1);
        break;
      case '#vendor-packages':
        updateState(location.hash, list2, 2);
        break;
      default:
        updateState('#vendor-plans-and-packges', list1, 0);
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
      <AdminSettingsLayout
        active={details?.active}
        count={details?.count}
        title1={details?.title1}
        title2={details?.title2}
      >
        {activeLocation === '#vendor-plans-and-packges' && (
          <VendorPlansAndPackges updateCount={updateCount} setToastAction={setToastAction} />
        )}
        {activeLocation === '#vendor-carriers' && (
          <VendorCarriers updateCount={updateCount} setToastAction={setToastAction} />
        )}
        {activeLocation === '#vendor-batch' && (
          <VendorBatch updateCount={updateCount} setToastAction={setToastAction} />
        )}
        {activeLocation === '#vendor-lot' && (
          <VendorLot updateCount={updateCount} setToastAction={setToastAction} />
        )}
        {activeLocation === '#vendor-local-switch' && (
          <VendorLocalSwitch updateCount={updateCount} setToastAction={setToastAction} />
        )}
        {activeLocation === '#vendor-carrier-plan' && (
          <VendorCarrierPlan updateCount={updateCount} setToastAction={setToastAction} />
        )}
        {activeLocation === '#vendor-did-plan' && (
          <VendorDidPlan updateCount={updateCount} setToastAction={setToastAction} />
        )}
        {activeLocation === '#vendor-packages' && (
          <VendorPackages updateCount={updateCount} setToastAction={setToastAction} />
        )}
      </AdminSettingsLayout>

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

export default VendorManagement;
