import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Tooltip } from 'react-tooltip';

import CountDropUpBadge from '../common/CountDropUpBadge';

function PolicyViewAccordion({ children }) {
  return (
    <div
      className="accordion accordion-flush d-flex flex-column gap-15px"
      id="accordionWrapperPolicyView"
    >
      {children}
    </div>
  );
}

function PolicyViewAccordionItem({ children, className }) {
  return <div className={`accordion-item bg-white shadow-6 rounded ${className}`}>{children}</div>;
}
PolicyViewAccordion.Item = PolicyViewAccordionItem;

function PolicyViewAccordionHeader({
  itemId,
  image,
  title,
  desc,
  setPolicyToDelete,
  isDeleteVisible,
  accounts,
  setLinkAccountOffCanvas,
  domains,
}) {
  const navigate = useNavigate();

  return (
    <h2 className="accordion-header pt-3" id={`flush-heading${itemId}`}>
      <div
        className="accordion-button collapsed bg-white rounded shadow-none pb-0"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target={`#flush-collapsePolicyView${itemId}`}
        aria-expanded="false"
        aria-controls={`flush-collapsePolicyView${itemId}`}
      >
        <div className="d-flex align-items-center w-100">
          <div className="d-flex align-items-center justify-content-center me-3 align-self-start">
            <img src={image} alt="" style={{ width: '40px', height: '40px' }} />
          </div>
          <div className="d-flex flex-column flex-md-row align-items-center justify-content-between w-100 me-1 me-md-5 gap-2">
            <div className="d-flex align-item-center flex-column gap-2">
              <Link
                to="/comm-admin-centre/policy-details"
                className="text-primary fs-13px fw-medium"
                onClick={() => {
                  navigate(`/comm-admin-centre/policy-details/${itemId}`);
                }}
              >
                {title}
              </Link>
              <div className="d-flex gap-3">
                <p className="text-blue-active fs-14px fw-medium text-break mb-0">{desc}</p>
                <div>
                  <CountDropUpBadge accounts={accounts} domains={domains} />
                </div>
              </div>
            </div>
            <div className="d-flex align-items-center ms-auto gap-2">
              <button
                type="button"
                onClick={() => {
                  setLinkAccountOffCanvas({
                    policyName: title,
                    currentPolicyId: parseInt(itemId, 10),
                    isVisible: true,
                  });
                }}
                data-tooltip-id={`tooltip-link-account-${itemId}`}
                className="btn bg-lavender-web d-flex align-items-center justify-content-center w-27px h-27px"
              >
                <img width={20} height={20} src="/svg/icons/link.svg" alt="" />
              </button>
              <Tooltip
                id={`tooltip-link-account-${itemId}`}
                content="Link accounts to custom policy"
                place="top"
              />

              <Link
                data-bs-toggle="tooltip"
                data-bs-placement="top"
                data-tooltip-id={`tooltip-edit-policy-${itemId}`}
                to={`/comm-admin-centre/edit-policy/${itemId}`}
                className="btn bg-lavender-web d-flex align-items-center justify-content-center w-27px h-27px"
              >
                <img width={16} height={16} src="/svg/icons/pencil-gray2.svg" alt="" />
              </Link>
              <Tooltip
                id={`tooltip-edit-policy-${itemId}`}
                content="Edit custom policy"
                place="top"
              />
              {isDeleteVisible ? null : (
                <>
                  <button
                    type="button"
                    className="btn bg-lavender-web d-flex align-items-center justify-content-center w-27px h-27px"
                    data-tooltip-id={`tooltip-delete-policy-${itemId}`}
                    onClick={() => {
                      setPolicyToDelete({
                        isVisible: true,
                        id: itemId,
                        name: title,
                      });
                    }}
                  >
                    <img width={16} height={16} src="/svg/icons/trash-gray-2.svg" alt="" />
                  </button>
                  <Tooltip
                    id={`tooltip-delete-policy-${itemId}`}
                    content="Delete custom policy"
                    place="top"
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </h2>
  );
}
PolicyViewAccordion.Header = PolicyViewAccordionHeader;

function PolicyViewAccordionBody({ itemId, show, children }) {
  return (
    <div className="accordion-body px-3 px-md-4">
      <div
        id={`flush-collapsePolicyView${itemId}`}
        className={`accordion-collapse collapse ms-0 ms-md-0 mb-0 ${show ? 'show' : ''}`}
        aria-labelledby={`flush-headingPolicyView${itemId}`}
        data-bs-parent="#accordionWrapperPolicyView"
      >
        {children}
      </div>
    </div>
  );
}
PolicyViewAccordion.Body = PolicyViewAccordionBody;

export default PolicyViewAccordion;
