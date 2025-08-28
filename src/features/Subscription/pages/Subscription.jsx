import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import SubscriptionSubhead from '../components/SubscriptionSubhead';
import CreatePlan from '../components/CreatePlan';
import Layout from '../../../common/layout';
import useStore from '../store/store';
import SideNav from '../components/SideNav';
import PlansTab from '../components/PlansTab';
import AddonsTab from '../components/AddonsTab';
import PlanupdationLogTab from '../components/PlanupdationLogTab';
import '../../../styles/scss/pages/subscription/subscription.scss';
import '../../../styles/scss/pages/campaigns/campaign__scroll.scss';
import ToastSuccess from '../../../common/components/toast/ToastSucess';
import ToastError from '../../../common/components/toast/ToastError';

const listOptions = [
  { id: 1, text: 'Plans', pathId: '#plans' },
  { id: 2, text: 'Add-Ons', pathId: '#addons' },
  { id: 3, text: 'Plan Updation Log', pathId: '#planupdationlog' },
];

function Subscription() {
  const location = useLocation();
  const { setIsMobile, toastAction, setToastAction } = useStore();
  const [activeLocation, setActiveLocation] = useState({ hash: '#plans' });

  useEffect(() => {
    const currentHash = location.hash || '#plans';
    setActiveLocation({ hash: currentHash });
  }, [location.hash]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 991);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const currentHash = activeLocation.hash || '#plans';

  return (
    <>
      <Layout
        title="Gsoft Admin"
        headerTitle="Settings"
        favIcon="/assets/favIcons/favicon-admin.ico"
        sideNavIcon="/assets/sidenav/admin-image.svg"
      >
        <div
          className="wrapper p-16px-none p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit-sub pt-0px"
          style={{ padding: '16px', paddingTop: '0' }}
        >
          <SubscriptionSubhead />
          {currentHash !== '#create-new-plan' && (
            <div className="row h-100">
              <SideNav listOptions={listOptions} hash={currentHash} />
              {currentHash === '#plans' && currentHash !== '#mobile-sidenav' && <PlansTab />}
              {currentHash === '#addons' && currentHash !== '#mobile-sidenav' && <AddonsTab />}
              {currentHash === '#planupdationlog' && currentHash !== '#mobile-sidenav' && (
                <PlanupdationLogTab />
              )}
            </div>
          )}

          {currentHash === '#create-new-plan' && <CreatePlan />}
        </div>
      </Layout>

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
    </>
  );
}

export default Subscription;
