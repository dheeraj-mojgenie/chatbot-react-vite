import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';

import EditPolicy from '../components/Security/EditPolicy';
import { GetLoginPolicy } from '../../../common/api-collection/TenantAdmin/LoginPolicies';

function SecurityEditPolicy() {
  const params = useParams();
  const [loginPolicyDetails, setLoginPolicyDetails] = useState();
  useEffect(() => {
    if (params?.id) {
      GetLoginPolicy(params?.id)?.then((response) => {
        setLoginPolicyDetails(response);
      });
    }
  }, [params?.id]);

  return (
    <div className="bg-white rounded shadow-7 p-10px pt-md-28px pb-md-20px ps-md-23px pe-md-25px m-3">
      <EditPolicy loginPolicyDetails={loginPolicyDetails} />
    </div>
  );
}

export default SecurityEditPolicy;
