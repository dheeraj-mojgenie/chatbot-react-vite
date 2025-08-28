import React from 'react';
import PolicyViewAccordion from './PolicyViewAccordion';
import PolicyAccountsAccordion from './PolicyAccountsAccordion';
import PolicyAccounts from './PolicyAccounts';
import NoAccount from './NoAccount';

function CustomPolicyItem({
  policy,
  desc,
  setPolicyToDelete,
  setLinkAccountOffCanvas,
  domains,
  normalizedLoginPolicies,
  setUnLinkAccount,
}) {
  const getDomainForAccount = (accountId) => {
    if (accountId && normalizedLoginPolicies?.accounts) {
      const domainId =
        normalizedLoginPolicies?.accounts[accountId]?.relationships?.domain?.data?.id;

      return normalizedLoginPolicies?.domain[domainId];
    }
    return '';
  };

  const getPolicyForAccount = (accountId) => {
    if (normalizedLoginPolicies?.accounts) {
      const loginPolicyId = normalizedLoginPolicies?.accounts[accountId]?.attributes?.loginPolicyId;
      return normalizedLoginPolicies?.loginPolicies[loginPolicyId];
    }
    return '';
  };

  return (
    <PolicyViewAccordion.Item>
      <PolicyViewAccordion.Header
        itemId={policy?.id}
        image={policy?.attributes?.media_url || '/images/icons/custom-policy.png'}
        title={policy?.attributes?.name}
        desc={desc}
        hideOnCollapse={false}
        setPolicyToDelete={setPolicyToDelete}
        isDeleteVisible={policy?.attributes?.is_default}
        accounts={policy?.relationships?.accounts}
        setLinkAccountOffCanvas={setLinkAccountOffCanvas}
        domains={domains}
      />
      <PolicyViewAccordion.Body itemId={policy?.id}>
        <p className="d-none d-md-block text-primary fw-medium fs-14px mb-3">Accounts</p>
        {policy?.relationships?.accounts?.data?.length === 0 ? (
          <div className="mt-4 mb-5">
            <NoAccount
              hideTitle
              title={policy?.attributes?.name}
              itemId={policy?.id}
              setLinkAccountOffCanvas={setLinkAccountOffCanvas}
            />
          </div>
        ) : null}

        {policy?.relationships?.accounts?.data?.length > 0 ? (
          <div className="d-flex flex-column gap-3 mb-4">
            <PolicyAccountsAccordion className="d-flex flex-column gap-3">
              {policy?.relationships?.accounts?.data?.map((account) => (
                <PolicyAccounts
                  key={account?.id}
                  accountId={account?.id}
                  subdomain={getDomainForAccount(account?.id)?.attributes?.subdomain}
                  policyName={getPolicyForAccount(account?.id)?.attributes?.name}
                  loginPolicyId={getPolicyForAccount(account?.id)?.id}
                  setUnLinkAccount={setUnLinkAccount}
                />
              ))}
            </PolicyAccountsAccordion>
          </div>
        ) : (
          ''
        )}

        <p className="text-primary fw-medium fs-14px mb-3">login Methods</p>
        <div className="border-gray border rounded d-flex flex-column gap-3 py-3 py-md-4 px-3 px-md-4">
          {policy?.attributes?.normal_login_enabled ? (
            <div className="bg-ghost-white rounded d-flex flex-column flex-md-row align-items-center py-3 py-md-4 px-3 px-md-5 gap-4">
              <div className="d-none d-md-block">
                <img height={26} src="/svg/icons/admin-logo.svg" alt="" />
              </div>
              <div className="d-flex justify-content-start justify-content-md-between align-items-center gap-4 w-100">
                <div className="d-block d-md-none">
                  <img height={26} src="/svg/icons/admin-logo.svg" alt="" />
                </div>
                <div>
                  <p className="text-primary fw-medium mb-1">Comm login</p>
                  <p className="text-secondary mb-0">Login with users gsoftcomm account</p>
                </div>
              </div>
              <div className="d-flex justify-content-between w-100">
                <div className="d-block">
                  <p className="text-primary mb-1">Password policy</p>
                  <p className="text-blue-badge mb-0">Low</p>
                </div>
                <div className="d-block">
                  <p className="text-primary mb-1">2FA Policy</p>
                  <div className="bg-caramel text-dark-bronze fw-semibold rounded d-flex align-items-center justify-content-center fs-9px py-1 px-2">
                    {policy?.attributes?.two_factor_authentication_enabled ? 'ENABLED' : 'DISABLED'}
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {policy?.attributes?.google_login_enabled ? (
            <div className="bg-ghost-white rounded d-flex justify-content-start  align-items-center py-3 py-md-4 px-3 px-md-5 gap-4">
              <div>
                <img height={26} src="/svg/logos/google-g.svg" alt="" />
              </div>
              <div className="d-flex justify-content-between align-items-center gap-4 w-100">
                <div>
                  <p className="text-primary fw-medium mb-1">Google login</p>
                  <p className="text-secondary mb-0">Login with users google account</p>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </PolicyViewAccordion.Body>
    </PolicyViewAccordion.Item>
  );
}

export default CustomPolicyItem;
