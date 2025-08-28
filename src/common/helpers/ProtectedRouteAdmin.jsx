import React from 'react';
import { Navigate } from 'react-router-dom';

import { getToken, isTenantAdminFunction } from './utils';

function ProtectedRouteAdmin({ element: Element }) {
  const isTenantAdmin = isTenantAdminFunction();

  if (getToken()) {
    if (isTenantAdmin) {
      return <Element />;
    }
    return <Navigate to="/comm-telephony" />;
  }

  return <Navigate to="/login-methods/comm-chat/sign-in" />;
}

export default ProtectedRouteAdmin;
