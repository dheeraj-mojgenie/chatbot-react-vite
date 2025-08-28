import React from 'react';

function PolicyAccountsAccordionItem({ className, children }) {
  return (
    <div className={`accordion-item bg-white border-gray border rounded ${className}`}>
      {children}
    </div>
  );
}

export default PolicyAccountsAccordionItem;
