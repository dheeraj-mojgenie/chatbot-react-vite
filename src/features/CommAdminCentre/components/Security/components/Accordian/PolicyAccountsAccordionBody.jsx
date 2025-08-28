import React from 'react';

function PolicyAccountsAccordionBody({ itemId, show, children }) {
  return (
    <div className="accordion-body pt-0">
      <div
        id={`flush-collapsePolicyAccounts${itemId}`}
        className={`accordion-collapse collapse ms-0 ms-md-0 mb-0 ${show ? 'show' : ''}`}
        aria-labelledby={`flush-headingPolicyAccounts${itemId}`}
        data-bs-parent="#accordionWrapperPolicyAccounts"
      >
        {children}
      </div>
    </div>
  );
}
export default PolicyAccountsAccordionBody;
