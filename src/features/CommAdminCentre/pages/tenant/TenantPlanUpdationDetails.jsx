import React, { useState } from 'react';
import TenantSubLayout from '../../components/tenant/TenantSubLayout';
import PlanUpdationTableDetailsCompleted from '../../components/tenant/PlanUpdationTableDetailsCompleted';
import useStore from '../../store';
import PlanUpdationTableDetailsPending from '../../components/tenant/PlanUpdationTableDetailsPending';
import SubscriptionApprovalPaymentPendingModal from '../../components/tenant/modal/SubscriptionApprovalPaymentPendingModal';
import '../../../../styles/scss/pages/campaigns-agent/campaigns-agent.scss';
import '../../../../styles/scss/pages/campaigns/campaign__scroll.scss';
import '../../../../styles/scss/pages/tenant/button.scss';
import '../../../../styles/scss/components/custom-toast.scss';
import '../../../../styles/scss/pages/tenant/tenant.scss';

function TenantPlanUpdationDetails() {
  const { ActivityLogPlanUpdationDetails } = useStore();
  const [isModalOpen, setIsModalOpen] = useState({ isVisible: false, type: '' });
  return (
    <TenantSubLayout>
      <div
        className="p-4 bg-white rounded shadow-1 scroll-custom"
        style={{ height: 'calc(100vh - 140px)' }}
      >
        <div>
          {ActivityLogPlanUpdationDetails.status === 'completed' ? (
            <PlanUpdationTableDetailsCompleted />
          ) : (
            <PlanUpdationTableDetailsPending setIsModalOpen={setIsModalOpen} />
          )}
        </div>
      </div>
      <SubscriptionApprovalPaymentPendingModal
        isVisible={isModalOpen.isVisible}
        onClose={() => setIsModalOpen({ isVisible: false, type: '' })}
      />
    </TenantSubLayout>
  );
}

export default TenantPlanUpdationDetails;
