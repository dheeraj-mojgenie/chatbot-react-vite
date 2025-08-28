import React, { useEffect, useState } from 'react';
import {
  GetPublicLoginPolicy,
  GetPublicLoginAdminPolicy,
} from '../../common/api-collection/Public';
import { isSuperAdminFunction } from '../../common/helpers/utils';

function PublicLoginPolicy() {
  const isSuperAdmin = isSuperAdminFunction();
  const [loginPolicy, setLoginPolicy] = useState();

  const loginPolicyHandler = isSuperAdmin ? GetPublicLoginAdminPolicy : GetPublicLoginPolicy;

  useEffect(() => {
    loginPolicyHandler()?.then((response) => {
      setLoginPolicy(response);
    });
  }, []);

  return (
    <div
      style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}
    >
      <div className="d-flex flex-column flex-md-row row gap-3">
        <div className="bg-ghost-white rounded p-4 col">
          <div className="d-flex justify-content-between mb-3">
            <img src="/svg/icons/admin-logo.svg" alt="" />
            <label className="form-switch">
              <input
                className="form-check-input"
                type="checkbox"
                id="checkboxNoLabel"
                checked={loginPolicy?.normal_login_enabled || false}
                readOnly
              />
            </label>
          </div>
          <p className="text-primary fw-medium mb-2">Comm login</p>
          <p className="text-secondary mb-3">Login with users gsoftcomm account</p>
        </div>
        <div className="bg-ghost-white d-flex flex-column rounded p-4 col">
          <div className="d-flex justify-content-between mb-3">
            <img src="/svg/logos/google-g.svg" width="26" height="26" alt="" />
            <label className="form-switch">
              <input
                className="form-check-input"
                type="checkbox"
                id="checkboxNoLabel"
                checked={loginPolicy?.google_login_enabled || false}
                readOnly
              />
            </label>
          </div>
          <p className="text-primary fw-medium mb-2">Google login</p>
          <p className="text-secondary mb-3">
            Login with users google account Google login enabled
          </p>
        </div>
        <div className="bg-ghost-white d-flex flex-column rounded p-4 col">
          <div className="d-flex justify-content-between mb-3">
            <img src="/svg/icons/lock-open-gradient.svg" width="26" height="26" alt="" />
            <label className="form-switch">
              <input
                className="form-check-input"
                type="checkbox"
                id="checkboxNoLabel"
                checked={loginPolicy?.passwordless_login_enabled || false}
                readOnly
              />
            </label>
          </div>
          <p className="text-primary fw-medium mb-2">Passwordless login</p>
          <p className="text-secondary mb-3">Login with an email link shared</p>
        </div>
        <div className="col d-none d-xxl-block" />
      </div>
    </div>
  );
}

export default PublicLoginPolicy;
