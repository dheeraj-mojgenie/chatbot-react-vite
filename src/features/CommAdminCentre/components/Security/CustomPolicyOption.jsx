import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function CustomPolicyOption({ totalLoginPolicies }) {
  const [policyCreated, setPolicyCreated] = useState(false);
  useEffect(() => {
    setPolicyCreated(sessionStorage.getItem('policyCreated'));
  }, []);
  useEffect(() => {}, [policyCreated]);
  return (
    <div className="bg-white rounded shadow-6 p-md-4 p-3">
      <div className="d-flex gap-4">
        <div className="d-none d-md-block">
          <img width="28" height="28" src="/svg/icons/badge-gradient.svg" alt="" />
        </div>
        <div>
          <div className="d-flex align-items-center gap-4 mb-3 mb-md-0">
            <div className="d-block d-md-none">
              <img width="28" height="28" src="/svg/icons/badge-gradient.svg" alt="" />
            </div>
            <p className="text-primary fw-medium fs-15px mb-0 mb-md-2">Custom Policies</p>
          </div>
          <p className="text-secondary fs-14px mb-4">
            Configure custom policies for one or more of your accounts. For these accounts, default
            login method will not apply
          </p>
          <div className="d-none d-md-flex align-items-center gap-4">
            <Link
              to="/comm-admin-centre/manage-policy"
              className="btn bg-black bg-blue-active-hover text-white fw-medium fs-14px"
            >
              Manage Policy
            </Link>
            <p className="text-primary fs-14px mb-0">
              Total policy created: <span className="fw-medium">{totalLoginPolicies}</span>
            </p>
          </div>
          {policyCreated ? (
            <>
              <div className="d-flex d-lg-none bg-white shadow-6 rounded py-3 px-3 flex-column flex-md-row justify-content-between gap-2 mb-4">
                <div className="d-flex align-items-center justify-content-start gap-2">
                  <div>
                    <img src="/images/icons/custom-policy.png" alt="" width="40" height="40" />
                  </div>
                  <div>
                    <p className="text-primary fw-medium mb-0">Custom Policy 1</p>
                    <div className="d-flex gap-1">
                      <p className="text-secondary mb-0">No accounts linked.</p>
                      <button type="button" className="btn text-blue-active p-0">
                        Link account
                      </button>
                    </div>
                  </div>
                </div>
                <div className="d-flex align-items-center ms-auto gap-2">
                  <button
                    type="button"
                    data-bs-toggle="tooltip"
                    data-bs-placement="top"
                    data-bs-title="Link accounts to custom policy"
                    className="btn bg-lavender-web d-flex align-items-center justify-content-center w-27px h-27px"
                  >
                    <img src="/svg/icons/link.svg" alt="" width="20" height="20" />
                  </button>
                  <Link
                    data-bs-toggle="tooltip"
                    data-bs-placement="top"
                    data-bs-title="Edit custom policy"
                    to="/comm-admin-centre/policy-details"
                    className="btn bg-lavender-web d-flex align-items-center justify-content-center w-27px h-27px"
                  >
                    <img src="/svg/icons/pencil-gray2.svg" alt="" width="16" height="16" />
                  </Link>
                  <button
                    type="button"
                    data-bs-toggle="tooltip"
                    data-bs-placement="top"
                    data-bs-title="Delete custom policy"
                    className="btn bg-lavender-web d-flex align-items-center justify-content-center w-27px h-27px"
                  >
                    <img src="/svg/icons/trash-gray-2.svg" alt="" width="16" height="16" />
                  </button>
                </div>
              </div>
              <div className="d-flex d-lg-none align-items-center justify-content-between">
                <Link
                  to="/comm-admin-centre/create-policy"
                  className="btn bg-black text-white fw-medium"
                >
                  Create Policy
                </Link>
                <Link
                  to="/comm-admin-centre/manage-policy"
                  className="btn bg-white text-blue-active d-flex gap-2 align-items-center justify-content-center fs-15px fw-medium p-0"
                >
                  <div>
                    <img width="25" height="25" src="/svg/icons/user-flow.svg" alt="" />
                  </div>
                  <span>Policy overview</span>
                </Link>
              </div>
            </>
          ) : (
            <div className="d-flex flex-column d-md-none gap-3">
              <button
                type="button"
                className="btn bg-bright-gray text-primary rounded-pill d-flex justify-content-center gap-3 w-100 py-2"
              >
                <div>
                  <img src="/svg/icons/info-black.svg" alt="" />
                </div>
                <span>No policy</span>
              </button>
              <div className="d-flex align-items-center justify-content-between">
                <Link
                  to="/comm-admin-centre/create-policy"
                  className="btn bg-black text-white fw-medium"
                >
                  Create Policy
                </Link>
                <Link
                  to="/comm-admin-centre/manage-policy"
                  className="btn bg-white text-blue-active d-flex gap-2 align-items-center justify-content-center fs-15px fw-medium p-0"
                >
                  <div>
                    <img width="25" height="25" src="/svg/icons/user-flow.svg" alt="" />
                  </div>
                  <span>Policy overview</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CustomPolicyOption;
