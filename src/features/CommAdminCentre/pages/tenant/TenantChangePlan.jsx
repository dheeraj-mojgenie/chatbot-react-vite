import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Layout from '../../../../common/layout';
import CommonTopbarHeaderStrip from '../../components/tenant/CommonTopbarHeaderStrip';
import TenantDetailSubHeader from '../../components/tenant/tenant-deails/TenantDetailSubHeader';
import ChangePlanDetails from '../../components/tenant/ChangePlanDetails';
import SelectNewPlan from '../../components/tenant/SelectNewPlan';
import ExtendedValidity from '../../components/tenant/ExtendedValidity';
import PlanUpdatedModal from '../../components/tenant/modal/PlanUpdatedModal';
import ChangePlanModal from '../../components/tenant/modal/ChangePlanModal';
import '../../../../styles/scss/pages/campaigns-agent/campaigns-agent.scss';
import '../../../../styles/scss/pages/campaigns/campaign__scroll.scss';
import '../../../../styles/scss/pages/tenant/button.scss';
import '../../../../styles/scss/pages/tenant/tenant.scss';
import '../../../../styles/scss/pages/bill-and-sub/bill-and-sub.scss';

function TenantChangePlan() {
  const [isModalVisible, setIsModalVisible] = useState({ isVisible: false, type: '' });
  const [isLoading, setIsLoading] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();

  const handleChangePlan = (planId) => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsModalVisible({ isVisible: false, type: '' });
      setIsModalVisible({ isVisible: true, type: 'plan-updated', id: planId });
    }, 2000);
  };

  return (
    <Layout>
      <div
        className="p-16px-none p-md-18px mt-66px ms-md-0 ms-lg-65px"
        style={{ padding: '16px', paddingTop: '0' }}
      >
        <CommonTopbarHeaderStrip />
        <div>
          <TenantDetailSubHeader />
        </div>

        <div
          className="white-bg-wrapper-outer-tenant"
          style={{ paddingTop: '16px', paddingLeft: '0', paddingRight: '0' }}
        >
          <div
            className="p-4 rounded border shadow-1 bg-white scroll-custom"
            style={{ height: 'calc(100vh - 240px)' }}
          >
            <div className="d-flex align-items-center gap-3 mb-4">
              <a
                href="/comm-voice-admin/"
                className="bg-lavender-web rounded subscription-back-btn-outer d-flex align-items-center justify-content-center cursor-pointer"
                onClick={(e) => {
                  e.preventDefault();
                  navigate(-1);
                }}
              >
                <img src="/assets/leftback.svg" alt="" />
              </a>
              <h4 className="m-0 fs-15px fw-500">Change Plan</h4>
            </div>

            <div className="comm-voice-content">
              <ChangePlanDetails />

              <div className="mt-4">
                <SelectNewPlan upgradeHeading id={id} setIsModalVisible={setIsModalVisible} />
              </div>
            </div>
            <div className="comm-chat-content d-none">
              <ChangePlanDetails setIsModalVisible={setIsModalVisible} />
              <div className="mt-4">
                <ExtendedValidity
                  id1="sub-radio-4"
                  id2="sub-radio-5"
                  id3="sub-radio-6"
                  name="sub-radio-2"
                />
              </div>
              <div className="mt-4">
                <SelectNewPlan />
              </div>
            </div>
            <div className="comm-desk-content d-none">
              <ChangePlanDetails />
              <div className="mt-4">
                <ExtendedValidity
                  id1="sub-radio-7"
                  id2="sub-radio-8"
                  id3="sub-radio-9"
                  name="sub-radio-3"
                />
              </div>
              <div className="mt-4">
                <SelectNewPlan />
              </div>
            </div>
          </div>
        </div>
      </div>

      <ChangePlanModal
        isVisible={isModalVisible.isVisible && isModalVisible.type === 'change-plan'}
        onClose={() => setIsModalVisible({ isVisible: false, type: '' })}
        actionKey={handleChangePlan}
        existingPlan="Essential"
        newPlan="Growth"
        isLoading={isLoading}
        planId={isModalVisible.id}
      />

      <PlanUpdatedModal
        isVisible={isModalVisible.isVisible && isModalVisible.type === 'plan-updated'}
        onClose={() => setIsModalVisible({ isVisible: false, type: '' })}
        planId={isModalVisible.id}
      />
    </Layout>
  );
}

export default TenantChangePlan;
