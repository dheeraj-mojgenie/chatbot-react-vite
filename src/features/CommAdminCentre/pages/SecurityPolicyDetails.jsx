import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';

import CustomPolicyDetails from '../components/Security/CustomPolicyDetails';
import { GetLoginPolicy } from '../../../common/api-collection/TenantAdmin/LoginPolicies';

function SecurityPolicyDetails() {
  const params = useParams();

  const [loginPolicyDetails, setLoginPolicyDetails] = useState();

  useEffect(() => {
    GetLoginPolicy(params?.id)?.then((response) => {
      setLoginPolicyDetails(response);
    });
  }, []);

  return (
    <div className="bg-white rounded shadow-7 p-10px pt-md-28px pb-md-20px ps-md-23px pe-md-25px m-3">
      <CustomPolicyDetails loginPolicyDetails={loginPolicyDetails} />
    </div>
  );
}

export default SecurityPolicyDetails;
