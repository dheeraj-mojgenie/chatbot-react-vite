import React from 'react';

import ToolTip from '../common/ToolTip';
import { copyToClipboard } from '../../../../common/helpers/utils';

function PolicyAccountsAccordion({ children }) {
  return (
    <div
      className="accordion accordion-flush d-flex flex-column gap-15px"
      id="accordionWrapperPolicyAccounts"
    >
      {children}
    </div>
  );
}

function PolicyAccountsAccordionItem({ className, children }) {
  return (
    <div className={`accordion-item bg-white border-gray border rounded ${className}`}>
      {children}
    </div>
  );
}
PolicyAccountsAccordion.Item = PolicyAccountsAccordionItem;

function PolicyAccountsAccordionHeader({
  subdomain,
  showLink,
  linkedPolicyName,
  loginPolicyId,
  setUnLinkAccount,
  accountId,
  children,
}) {
  return (
    <div className="accordion-header p-0 m-0" id={`flush-heading${accountId}`}>
      <div
        className="accordion-button collapsed bg-white rounded shadow-none p-0 pt-4 pe-3 m-0"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target={`#flush-collapsePolicyAccounts${accountId}`}
        aria-expanded="false"
        aria-controls={`flush-collapsePolicyAccounts${accountId}`}
      >
        <div className="pb-0 px-4 pe-0 pe-md-4 w-100">
          <div className="d-flex justify-content-between flex-column flex-md-row w-100">
            <div className="d-flex align-items-center gap-2">
              <a className="fw-medium fs-14px text-break" href={`mailto:${subdomain}`}>
                {subdomain || ''}
              </a>
              <ToolTip
                id={`account-info-${accountId}`}
                title="This is the Account url. You can click on it to open the product."
                message="clicked"
                icon="/svg/icons/info-gray.svg"
                copyToClipboard={() => {}}
              />
              <ToolTip
                id={`account-copy-${accountId}`}
                title="Click to copy"
                message="clicked"
                icon="/svg/icons/copy-gray.svg"
                copyToClipboard={() => {
                  copyToClipboard(subdomain);
                }}
              />
            </div>
            {showLink ? (
              <>
                <div className="d-none d-md-flex flex-column justify-content-between">
                  <p className="text-primary mb-0">Linked to policy</p>
                  <p className="text-blue-active fw-medium mb-0">{linkedPolicyName}</p>
                </div>
                <div className="d-flex d-md-block justify-content-between mt-3 mt-md-0">
                  <div className="d-flex d-md-none flex-column justify-content-between">
                    <p className="text-primary mb-0">Linked to policy</p>
                    <p className="text-blue-active fw-medium mb-0">Custom Policy 23</p>
                  </div>
                  <button
                    type="button"
                    className="bg-white bg-black-hover border-gray border text-primary fg-white-hover rounded fw-medium rounded py-2 px-3"
                    // data-bs-toggle="modal"
                    // data-bs-target="#exampleModalUnlinkAccount"
                    onClick={() => {
                      setUnLinkAccount({
                        isVisible: true,
                        id: parseInt(loginPolicyId, 10),
                        type: 'unlink',
                        policyName: linkedPolicyName,
                        policyId: parseInt(loginPolicyId, 10),
                        loading: '',
                        accountId: parseInt(accountId, 10),
                      });
                    }}
                  >
                    Unlink
                  </button>
                </div>
              </>
            ) : (
              ''
            )}
          </div>
          <p className="text-secondary fs-13px mb-0">{linkedPolicyName}</p>
        </div>
        {children}
      </div>
    </div>
  );
}
PolicyAccountsAccordion.Header = PolicyAccountsAccordionHeader;

function PolicyAccountsAccordionBody({ accountId, show, children }) {
  return (
    <div className="accordion-body pt-0">
      <div
        id={`flush-collapsePolicyAccounts${accountId}`}
        className={`accordion-collapse collapse ms-0 ms-md-0 mb-0 ${show ? 'show' : ''}`}
        aria-labelledby={`flush-headingPolicyAccounts${accountId}`}
        data-bs-parent="#accordionWrapperPolicyAccounts"
      >
        {children}
      </div>
    </div>
  );
}
PolicyAccountsAccordion.Body = PolicyAccountsAccordionBody;

export default PolicyAccountsAccordion;
