import React, { useEffect, useState } from 'react';
import Accordion from './Accordion';
import ManagePolicyOffCanvas from '../Security/ManagePolicyOffCanvas';
import { GetActiveLoginPolicy } from '../../../../common/api-collection/TenantAdmin/LoginPolicies';

function LoginMethods() {
  const [activeLoginPolicy, setActiveLoginPolicy] = useState();
  const [policyState, setPolicyState] = useState({
    normalLogin: false,
    googleLogin: false,
    passwordlessLogin: false,
  });

  useEffect(() => {
    GetActiveLoginPolicy().then((response) => {
      setActiveLoginPolicy(response);
    });
  }, []);

  useEffect(() => {
    if (activeLoginPolicy) {
      setPolicyState({
        normalLogin: activeLoginPolicy?.data?.attributes?.normal_login_enabled,
        googleLogin: activeLoginPolicy?.data?.attributes?.google_login_enabled,
        passwordlessLogin: activeLoginPolicy?.data?.attributes?.passwordless_login_enabled,
      });
    }
  }, [activeLoginPolicy]);

  return (
    <>
      <Accordion.Header
        itemId="One"
        image="/svg/icons/key-gradient.svg"
        title="Login method"
        desc="Configure default login methods to be applied to all accounts in the organization."
        hideOnCollapse={false}
      >
        <div className="cursor-pointer d-flex flex-column flex-md-row gap-3 hideOnCollapse">
          {activeLoginPolicy?.data?.attributes?.normal_login_enabled && (
            <div className="bg-ghost-white rounded-pill d-flex align-items-center gap-3 px-4 py-2">
              <img src="/svg/icons/admin-logo.svg" alt="" width="14" height="14" />
              <p className="text-primary fw-medium mb-0">Comm login</p>
            </div>
          )}

          {activeLoginPolicy?.data?.attributes?.google_login_enabled && (
            <div className="bg-ghost-white rounded-pill d-flex align-items-center gap-3 px-4 py-2">
              <img src="/svg/logos/google-g.svg" alt="" width="14" height="14" />
              <p className="text-primary fw-medium mb-0">Google login</p>
            </div>
          )}

          {activeLoginPolicy?.data?.attributes?.passwordless_login_enabled && (
            <div className="bg-ghost-white rounded-pill d-flex align-items-center gap-3 px-4 py-2">
              <img src="/svg/icons/lock-open-gradient.svg" alt="" width="14" height="14" />
              <p className="text-primary fw-medium mb-0">Passwordless login</p>
            </div>
          )}
        </div>
      </Accordion.Header>
      <Accordion.Body itemId="One">
        <div className="cursor-pointer d-flex flex-column gap-3">
          <div className="d-flex flex-column flex-md-row row gap-3">
            <div className="bg-ghost-white rounded p-4 col">
              <div className="d-flex justify-content-between mb-3">
                <img src="/svg/icons/admin-logo.svg" alt="" />
                <label className="form-switch">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="checkboxNoLabel"
                    defaultValue=""
                    aria-label="..."
                    checked={policyState?.normalLogin}
                    onClick={() => {
                      setPolicyState({ ...policyState, normalLogin: !policyState?.normalLogin });
                    }}
                    onChange={() => {}}
                  />
                </label>
              </div>
              <p className="text-primary fw-medium mb-2">Comm login</p>
              <p className="text-secondary mb-3">Login with users gsoftcomm account</p>
              <div className="d-flex flex-column justify-content-between">
                <div className="d-flex flex-row align-items-center justify-content-between">
                  <p className="text-secondary mb-2">Password policy</p>
                  <p className="text-blue-badge mb-0">Low</p>
                </div>
                <div className="d-flex flex-row align-items-center justify-content-between">
                  <p className="text-secondary mb-2 mt-2">2FA Policy</p>
                  {activeLoginPolicy?.data?.attributes?.two_factor_authentication_enabled ? (
                    <div className="bg-yellow-bisque rounded text-yellow-600 fw-semibold fs-9px py-1 px-2">
                      ENABLED
                    </div>
                  ) : (
                    <div className="bg-yellow-bisque rounded text-yellow-600 fw-semibold fs-9px py-1 px-2">
                      DISABLED
                    </div>
                  )}
                </div>
                <a
                  data-bs-toggle="offcanvas"
                  href="#offcanvasExample"
                  role="button"
                  aria-controls="offcanvasExample"
                  className="text-blue-active text-decoration-none mt-auto"
                >
                  Manage policy
                </a>
              </div>
            </div>
            <div className="bg-ghost-white d-flex flex-column rounded p-4 col">
              <div className="d-flex justify-content-between mb-3">
                <img src="/svg/logos/google-g.svg" width="26" height="26" alt="" />
                <label className="form-switch">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="checkboxNoLabel"
                    defaultValue=""
                    aria-label="..."
                    checked={policyState?.googleLogin}
                    onClick={() => {
                      setPolicyState({ ...policyState, googleLogin: !policyState?.googleLogin });
                    }}
                    onChange={() => {}}
                  />
                </label>
              </div>
              <p className="text-primary fw-medium mb-2">Google login</p>
              <p className="text-secondary mb-3">
                Login with users google account Google login enabled
              </p>
              <a
                data-bs-toggle="offcanvas"
                href="#offcanvasExample"
                role="button"
                aria-controls="offcanvasExample"
                className="text-blue-active text-decoration-none mt-auto"
              >
                Manage policy
              </a>
            </div>
            <div className="bg-ghost-white d-flex flex-column rounded p-4 col">
              <div className="d-flex justify-content-between mb-3">
                <img src="/svg/icons/lock-open-gradient.svg" width="26" height="26" alt="" />
                <label className="form-switch">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="checkboxNoLabel"
                    defaultValue=""
                    aria-label="..."
                    checked={policyState?.passwordlessLogin}
                    onClick={() => {
                      setPolicyState({
                        ...policyState,
                        passwordlessLogin: !policyState?.passwordlessLogin,
                      });
                    }}
                    onChange={() => {}}
                  />
                </label>
              </div>
              <p className="text-primary fw-medium mb-2">Passwordless login</p>
              <p className="text-secondary mb-3">Login with an email link shared</p>
            </div>
            <div className="col d-none d-xxl-block" />
          </div>
          <div className="d-flex gap-3 mt-4">
            <button
              type="button"
              className="btn btn-black fw-medium fs-14px px-4"
              data-bs-toggle="collapse"
              data-bs-target="#flush-collapseTwo"
            >
              Save
            </button>
            <button
              type="button"
              className="btn btn-outline-black border fw-medium fs-14px px-4"
              data-bs-toggle="collapse"
              data-bs-target="#flush-collapseTwo"
            >
              Cancel
            </button>
          </div>
        </div>
      </Accordion.Body>
      <ManagePolicyOffCanvas />
    </>
  );
}

export default LoginMethods;
