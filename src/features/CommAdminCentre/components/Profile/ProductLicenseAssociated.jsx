import React from 'react';

function ProductLicenseAssociated({ product }) {
  const products = {
    chat: {
      title: 'Comm Chat',
      icon: '/svg/icons/chat.svg',
      plan: 'Basic',
      agentLicense: 5,
    },
    voice: {
      title: 'Comm Voice',
      icon: '/svg/icons/mic.svg',
      plan: 'Professional',
      agentLicense: 5,
    },
    support: {
      title: 'Comm Support',
      icon: '/svg/icons/headphone.svg',
      plan: 'Professional',
      agentLicense: 5,
    },
  };
  const active = products[`${product}`];
  return (
    <div className="d-flex flex-row flex-md-column justify-content-between justify-content-md-normal align-items-start ws-nowrap">
      <div className="d-flex flex-row flex-md-column ws-nowrap gap-2">
        <img width="38" className="mb-0 mb-md-3" src={active.icon} alt="" />
        <div className="d-flex flex-row flex-column">
          <p className="text-primary fw-medium mb-1">{active.title}</p>
          <p className="text-primary mb-0 mb-md-1">
            Plan: <span className="fw-medium text-blue-active">{active.plan}</span>
          </p>
        </div>
      </div>
      <p className="text-primary align-self-end align-self-md-start mb-0">
        Agent license: <span className="fw-medium text-blue-active">{active.agentLicense}</span>
      </p>
    </div>
  );
}

export default ProductLicenseAssociated;
