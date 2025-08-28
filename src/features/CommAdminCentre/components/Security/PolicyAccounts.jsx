import React from 'react';

import PolicyAccountsAccordion from './PolicyAccountsAccordion';

function PolicyAccounts({
  accountId,
  subdomain,
  policyName,
  loginPolicyId,
  setUnLinkAccount,
  children,
}) {
  return (
    <PolicyAccountsAccordion.Item>
      <PolicyAccountsAccordion.Header
        subdomain={subdomain}
        showLink={policyName}
        linkedPolicyName={policyName}
        loginPolicyId={loginPolicyId}
        setUnLinkAccount={setUnLinkAccount}
        accountId={accountId}
      />
      <PolicyAccountsAccordion.Body show={false} accountId={accountId}>
        <div className="">
          <p className="text-primary fw-medium fs-14px my-3">Products</p>
          <div className="d-flex flex-column flex-lg-row gap-3 gap-md-4 ">
            <div className="bg-ghost-white py-3 px-4 d-flex w-100 gap-3">
              <img src="/svg/icons/chat.svg" alt="" />
              <div>
                <p className="text-primary fw-medium mb-1">Comm Chat</p>
                <p className="text-secondary fs-12px mb-0">
                  Agents : <span className="fw-medium">20</span>
                </p>
              </div>
            </div>
            {/* <div className="bg-ghost-white py-3 px-4 d-flex w-100 gap-3">
                <img src="/svg/icons/mic.svg" alt="" />
                <div>
                  <p className="text-primary fw-medium mb-1">Comm Voice</p>
                  <p className="text-secondary fs-12px mb-0">
                    Agents : <span className="fw-medium">10</span>
                  </p>
                </div>
              </div>
              <div className="bg-ghost-white py-3 px-4 d-flex w-100 gap-3">
                <img src="/svg/icons/connect.svg" alt="" />
                <div>
                  <p className="text-primary fw-medium mb-1">Comm Support</p>
                  <p className="text-secondary fs-12px mb-0">
                    Agents : <span className="fw-medium">10</span>
                  </p>
                </div>
              </div> */}
          </div>
        </div>
        {children}
      </PolicyAccountsAccordion.Body>
    </PolicyAccountsAccordion.Item>
  );
}

export default PolicyAccounts;
