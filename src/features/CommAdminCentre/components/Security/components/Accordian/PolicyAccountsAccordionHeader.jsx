import React, { useEffect, useRef, useState } from 'react';
import ToolTip from '../../../common/ToolTip';

function PolicyAccountsAccordionHeader({
  show,
  itemId,
  checkBox,
  account,
  showLink,
  hideSub,
  sub,
  children,
  linkedPolicyName,
  handleUnlinkAccount,
  unLinking,
}) {
  const btnRef = useRef(null);
  const [collapsed, setCollapsed] = useState(!show);

  useEffect(() => {
    const targetElement = btnRef.current;

    const observer = new MutationObserver((mutationsList) => {
      for (let i = 0; i < mutationsList.length; i += 1) {
        const mutation = mutationsList[i];
        if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
          // const currentClassList = mutation.target.classList;
          setCollapsed(targetElement.classList.contains('collapsed'));
        }
      }
    });

    observer.observe(targetElement, { attributes: true });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="accordion-header p-0 m-0" id={`flush-heading${itemId}`}>
      <div
        ref={btnRef}
        className="accordion-button collapsed bg-white rounded shadow-none p-0 pt-4 pe-3 m-0"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target={`#flush-collapsePolicyAccounts${itemId}`}
        aria-expanded="false"
        aria-controls={`flush-collapsePolicyAccounts${itemId}`}
      >
        <div className="pb-0 px-4 pe-0 pe-md-4 w-100">
          <div className="d-flex justify-content-between flex-column flex-md-row w-100">
            <div className="d-flex align-items-center gap-2">
              {checkBox ? (
                <div className="form-check m-0 p-0">
                  <input
                    className="form-check-input m-0"
                    type="checkbox"
                    defaultValue=""
                    id={`flexCheckDefault${itemId}`}
                  />
                </div>
              ) : (
                ''
              )}

              <a className="fw-medium fs-14px text-break" href={`mailto:${account}`}>
                {account || ''}
              </a>
              <ToolTip
                id={`account-info-${itemId}`}
                title="This is the Account url. You can click on it to open the product."
                message="clicked"
                icon="/svg/icons/info-gray.svg"
                copyToClipboard={() => {}}
              />
              <ToolTip
                id={`account-copy-${itemId}`}
                title="Click to copy"
                message="clicked"
                icon="/svg/icons/copy-gray.svg"
                copyToClipboard={() => {
                  //   copyToClipboard(account);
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
                      handleUnlinkAccount();
                    }}
                    disabled={unLinking}
                  >
                    {unLinking ? 'Unlinking...' : 'Unlink'}
                  </button>
                </div>
              </>
            ) : (
              ''
            )}
          </div>
          {!hideSub && collapsed && <p className="text-secondary fs-13px mb-0">{sub}</p>}
        </div>
        {children}
      </div>
    </div>
  );
}

export default PolicyAccountsAccordionHeader;
