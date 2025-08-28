import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../../../../common/layout';
import CurrentPlanDetails from '../../components/sub-and-billing/CurrentPlanDetails';
import ExtendedValidity from '../../components/sub-and-billing/ExtendedValidity';
import UpgradePlanSection from '../../components/sub-and-billing/UpgradePlanSection';
import BillingAddressModal from '../../components/sub-and-billing/SubBillingModals';
import UpgradeModal from '../../components/sub-and-billing/UpgradeModal';
import DowngradeModal from '../../components/sub-and-billing/DowngradeModal';
import '../../../../styles/scss/pages/bill-and-sub/bill-and-sub.scss';
import '../../../../styles/scss/pages/tenant/button.scss';

function SubscriptionAndBilling() {
  const navigate = useNavigate();
  return (
    <Layout>
      <div className="white-bg-wrapper-outer">
        <div className="subscription-white-bg-wrap scroll-custom bg-white rounded p-3 p-md-4 position-relative">
          <div className="d-flex align-items-center gap-2 mb-4">
            <Link
              to="/settings"
              className="d-block d-lg-none"
              onClick={(e) => {
                e.preventDefault();
                navigate(-1);
              }}
            >
              <img alt="" src="/assets/left-arrow-black.svg" className="me-2" />
            </Link>
            <Link
              to="/settings"
              className="bg-dark-gray-color left-widget d-none d-lg-block"
              onClick={(e) => {
                e.preventDefault();
                navigate(-1);
              }}
            >
              <span className="d-flex justify-content-center" onClick={(e) => e.preventDefault()}>
                <img alt="" src="/assets/leftback.svg" />
              </span>
            </Link>
            <h4 className="m-0 fs-15px fw-500">Subscription And Billing</h4>
          </div>

          <div className="comm-voice-content">
            <CurrentPlanDetails />
            <div className="mt-4">
              <ExtendedValidity
                id1="sub-radio-1"
                id2="sub-radio-2"
                id3="sub-radio-3"
                name="sub-radio-1"
              />
            </div>
            <div className="mt-2">
              <UpgradePlanSection upgradeHeading />
            </div>
          </div>
          <div className="comm-chat-content d-none">
            <CurrentPlanDetails />
            <div className="mt-4">
              <ExtendedValidity
                id1="sub-radio-4"
                id2="sub-radio-5"
                id3="sub-radio-6"
                name="sub-radio-2"
              />
            </div>
            <div className="mt-4">
              <UpgradePlanSection />
            </div>
          </div>
          <div className="comm-desk-content d-none">
            <CurrentPlanDetails />
            <div className="mt-4">
              <ExtendedValidity
                id1="sub-radio-7"
                id2="sub-radio-8"
                id3="sub-radio-9"
                name="sub-radio-3"
              />
            </div>
            <div className="mt-4">
              <UpgradePlanSection />
            </div>
          </div>
        </div>
      </div>
      <BillingAddressModal />
      <UpgradeModal />
      <DowngradeModal />
    </Layout>
  );
}

export default SubscriptionAndBilling;
