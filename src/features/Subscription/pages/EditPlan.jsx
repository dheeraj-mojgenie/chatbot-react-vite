import { useLocation, useNavigate, useParams } from 'react-router-dom';
import React, { useEffect } from 'react';

import SubscriptionSubhead from '../components/SubscriptionSubhead';
import CreatePlan from '../components/CreatePlan';
import Layout from '../../../common/layout';

function EditPlan() {
  const params = useParams();

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.hash === '#plans') {
      navigate(`/comm-telephony/plans-billing/subscription/plan-details/${params.id}`);
    }
  }, [location]);

  return (
    <Layout
      title="Gsoft Admin"
      headerTitle="Settings"
      favIcon="/assets/favIcons/favicon-admin.ico"
      sideNavIcon="/assets/sidenav/admin-image.svg"
      active="/app/comm-telephony/plans-billing/subscription/edit-new-plan"
    >
      <div className="wrapper p-16px p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit-sub pt-0px">
        <SubscriptionSubhead />
        <CreatePlan planId={params.id} />
      </div>
    </Layout>
  );
}

export default EditPlan;
