import React from 'react';

import CreatePlanSubHead from './CreatePlanSubHead';

import '../../../styles/scss/pages/subscription/stepper.scss';
import '../../../styles/scss/pages/subscription/create-plan.scss';
import '../../../styles/scss/pages/subscription/subscription.scss';
import '../../../styles/scss/pages/campaigns/campaign__scroll.scss';
import Stepper from './CreatePlan/Stepper';

function CreatePlan({ planId = '' }) {
  return (
    <div
      className="bg-white rounded create__plan__outer p-md-4 p-3 scroll-custom"
      style={{ height: 'calc(100vh - 148px)' }}
    >
      <CreatePlanSubHead planId={planId} />
      <Stepper planId={planId} />
    </div>
  );
}

export default CreatePlan;
