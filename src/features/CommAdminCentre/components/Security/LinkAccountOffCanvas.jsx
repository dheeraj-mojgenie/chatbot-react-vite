import React, { useEffect, useState } from 'react';
import normalize from 'json-api-normalizer';
import copy from 'copy-to-clipboard';
import { Tooltip } from 'react-tooltip';

import {
  LinkAccountsToLoginPolicy,
  UnlinkAccountFromLoginPolicy,
} from '../../../../common/api-collection/TenantAdmin/LoginPolicies';
import LinkAccounts from './LinkAccounts';
import ToastSuccess from '../../../../common/components/toast/ToastSucess';
import ToastError from '../../../../common/components/toast/ToastError';
import UnlinkAccount from './UnlikAccount';

function LinkAccountOffCanvas({
  currentPolicyId,
  title,
  show,
  accountsList,
  setLinkAccountOffCanvas,
  handleRefresh,
  policyData,
}) {
  const [isSaving, setIsSaving] = useState(false);
  const [selectedAccounts, setSelectedAccounts] = useState([]);
  const [toastAction, setToastAction] = useState({
    isVisible: false,
    type: '',
    message: '',
  });

  const [accountSelectedForUnlinking, setAccountSelectedForUnlinking] = useState({
    id: '',
    loading: false,
    linkedToPolicy: '',
  });
  const [normalizedAccountList, setNormalizedAccountList] = useState();

  const handleToast = (type, message) => {
    if (type === 'success') {
      setToastAction({
        isVisible: true,
        type,
        message,
      });
    } else if (type === 'failed') {
      setToastAction({
        isVisible: true,
        type,
        message,
      });
    }
  };

  const handleLinkAccount = () => {
    setIsSaving(true);
    LinkAccountsToLoginPolicy(currentPolicyId, selectedAccounts)
      ?.then(() => {
        handleToast('success', 'Account Linked Successfully');
        handleRefresh();
      })
      .catch((error) => {
        handleToast(
          'failed',
          error?.response?.data?.message
            ? error?.response?.data?.message
            : 'Error while Linking Account !'
        );
      })
      .finally(() => {
        setIsSaving(false);
      });
  };

  const handleUnlinkAccount = () => {
    setAccountSelectedForUnlinking({ ...accountSelectedForUnlinking, loading: true });
    UnlinkAccountFromLoginPolicy(accountSelectedForUnlinking.linkedToPolicy, [
      accountSelectedForUnlinking.id,
    ])
      ?.then(() => {
        handleToast('success', 'Account Unlinked Successfully');
        handleRefresh();
      })
      .catch((error) => {
        handleToast(
          'failed',
          error?.response?.data?.message
            ? error?.response?.data?.message
            : 'Error while Unlinking Account !'
        );
      })
      .finally(() => {
        setAccountSelectedForUnlinking({ loading: false });
      });
  };

  const handleAccountSelection = (accountId) => {
    if (!selectedAccounts.includes(accountId)) {
      setSelectedAccounts([...selectedAccounts, parseInt(accountId, 10)]);
    } else {
      const updatedArray = selectedAccounts.filter((value) => value !== accountId);
      setSelectedAccounts(updatedArray);
    }
  };

  const getPolicyName = (linkedPolicyId) => {
    if (policyData?.length > 0) {
      const foundItem = policyData.find(
        (policy) => parseInt(policy?.id, 10) === parseInt(linkedPolicyId, 10)
      );
      return foundItem?.attributes?.name;
    }
    return '';
  };

  const copyToClipboard = (url) => {
    copy(url);
  };

  const getAccountUrl = (domainId) => {
    if (domainId) {
      return normalizedAccountList?.domain[domainId]?.attributes;
    }
    return '';
  };

  useEffect(() => {
    const normalizedData = normalize(accountsList);
    setNormalizedAccountList(normalizedData);
  }, [accountsList]);

  if (show) {
    return (
      <>
        <div
          className="offcanvas offcanvas-end top-0 right-0 bottom-0 w-100 max-w-831px show"
          id="offcanvasRightLinkAccount"
          aria-labelledby="offcanvasRightLinkAccountLabel"
          aria-modal="true"
          role="dialog"
        >
          <div className="offcanvas-header pt-3 pt-md-4 px-3 px-md-5">
            <div>
              <p className="offcanvas-title mb-1" id="offcanvasRightLinkAccountLabel">
                <span className="text-primary fw-medium fs-15px"> Link accounts to - </span>
                <span className="text-primary fw-semibold fs-15px">{title}</span>
              </p>
              <p className="text-secondary fs-14px mb-0">
                Select accounts to which custom policy applicable
              </p>
            </div>
            <button
              type="button"
              className="btn-close align-self-start"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
              onClick={() => {
                setSelectedAccounts([]);
                setLinkAccountOffCanvas({ isVisible: false });
              }}
            />
          </div>
          <div className="offcanvas-body px-3 px-md-5">
            <p className="fs-14px text-secondary mb-4">
              <span className="text-primary fw-medium">{selectedAccounts?.length}</span> of{' '}
              <span className="text-primary fw-medium">{accountsList?.data?.length}</span>{' '}
              Account(s) selected
            </p>
            <div
              className="accordion accordion-flush d-flex flex-column gap-15px"
              id="accordionWrapperPolicyAccounts"
            >
              {accountsList?.data?.map((account) => (
                <div
                  className="accordion-item bg-white border-gray border rounded undefined"
                  key={account?.id}
                >
                  <div className="accordion-header p-0 m-0" id="flush-headingcustomPolicyAccount2">
                    <div
                      className="accordion-button collapsed bg-white rounded shadow-none p-0 pt-4 pe-3 m-0"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#flush-collapsePolicyAccountscustomPolicyAccount2"
                      aria-expanded="false"
                      aria-controls="flush-collapsePolicyAccountscustomPolicyAccount2"
                    >
                      <div className="pb-0 px-4 pe-0 pe-md-4 w-100">
                        <div className="d-flex justify-content-between flex-column flex-md-row w-100">
                          <div className="d-flex align-items-center gap-2">
                            <div className="form-check m-0 p-0">
                              <input
                                className="form-check-input m-0"
                                type="checkbox"
                                id="flexCheckDefaultcustomPolicyAccount2"
                                onChange={() => {
                                  handleAccountSelection(account?.id);
                                }}
                              />
                            </div>
                            <a
                              className="fw-medium fs-14px text-break"
                              href={getAccountUrl(account?.relationships?.domain?.data?.id)?.url}
                              onClick={() => {
                                window.open(
                                  getAccountUrl(account?.relationships?.domain?.data?.id)?.url,
                                  '_blank'
                                );
                              }}
                            >
                              {getAccountUrl(account?.relationships?.domain?.data?.id)?.subdomain}
                            </a>
                            <button
                              type="button"
                              className="btn p-0"
                              data-bs-toggle="tooltip"
                              data-bs-placement="top"
                              data-bs-html="true"
                              data-tooltip-id="tooltip-url-info"
                              data-bs-title="This is the Account url. You can <br/> click on it to open the product."
                            >
                              <img className="px-1" src="/svg/icons/info-gray.svg" alt="" />
                              <Tooltip
                                id="tooltip-url-info"
                                content="This is the Account url. You can <br/> click on it to open the product."
                                place="bottom"
                              />
                            </button>
                            <button
                              type="button"
                              className="btn p-0"
                              data-bs-toggle="tooltip"
                              data-bs-placement="top"
                              data-bs-html="true"
                              data-bs-title="Click to copy"
                              onClick={() => {
                                copyToClipboard(
                                  getAccountUrl(account?.relationships?.domain?.data?.id)?.url
                                );
                              }}
                            >
                              <img className="px-1" src="/svg/icons/copy-gray.svg" alt="" />
                            </button>
                          </div>
                          {account?.attributes?.login_policy_id ? (
                            <div className="d-none d-md-flex flex-column justify-content-between">
                              <p className="text-primary mb-0">Linked to policy</p>
                              <p className="text-blue-active fw-medium mb-0">
                                {getPolicyName(account?.attributes?.login_policy_id)}
                              </p>
                            </div>
                          ) : null}

                          {account?.attributes?.login_policy_id ? (
                            <div className="d-flex d-md-block justify-content-between mt-3 mt-md-0">
                              <div className="d-flex d-md-none flex-column justify-content-between">
                                <p className="text-primary mb-0">Linked to policy</p>
                                <p className="text-blue-active fw-medium mb-0">
                                  {account?.attributes?.login_policy_id}
                                </p>
                              </div>
                              <button
                                type="button"
                                className="bg-white bg-black-hover border-gray border text-primary fg-white-hover rounded fw-medium rounded py-2 px-3"
                                data-bs-toggle="modal"
                                data-bs-target="#exampleModalUnlinkAccount"
                                onClick={() => {
                                  setAccountSelectedForUnlinking({
                                    id: parseInt(account?.id, 10),
                                    linkedToPolicy: parseInt(
                                      account?.attributes?.login_policy_id,
                                      10
                                    ),
                                  });
                                }}
                              >
                                {accountSelectedForUnlinking?.loading ? 'Unlinking...' : 'Unlink'}
                              </button>
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="accordion-body pt-0">
                    <div
                      id="flush-collapsePolicyAccountscustomPolicyAccount2"
                      className="accordion-collapse collapse ms-0 ms-md-0 mb-0 "
                      aria-labelledby="flush-headingPolicyAccountscustomPolicyAccount2"
                      data-bs-parent="#accordionWrapperPolicyAccounts"
                    >
                      <div className="">
                        <div className="d-flex flex-column flex-lg-row gap-3 gap-md-4 mt-3">
                          <div className="bg-ghost-white py-3 px-4 d-flex w-100 gap-3">
                            <img src="/svg/icons/chat.svg" alt="" />
                            <div>
                              <p className="text-primary fw-medium mb-1">Comm Chat</p>
                              <p className="text-secondary fs-12px mb-0">
                                Agents : <span className="fw-medium">20</span>
                              </p>
                            </div>
                          </div>
                          <div className="bg-ghost-white py-3 px-4 d-flex w-100 gap-3">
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
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="d-flex gap-4 pt-5">
              <button
                type="button"
                data-bs-toggle="modal"
                data-bs-target="#exampleModalLinkAccount"
                className="btn bg-black text-white fw-medium fs-14px py-2 px-4"
                disabled={isSaving || selectedAccounts?.length === 0}
              >
                {isSaving ? 'Saving...' : 'Save'}
              </button>
              <button
                type="button"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
                className="btn bg-white border-gray border text-black fw-medium fs-14px py-2 px-4"
                onClick={() => {
                  setSelectedAccounts([]);
                  setLinkAccountOffCanvas({ isVisible: false });
                }}
              >
                Cancel
              </button>
            </div>
          </div>

          {toastAction.type === 'success' ? (
            <ToastSuccess
              id="RenameWidgetMsg"
              onClose={() => {
                setToastAction({ isVisible: false, message: '' });
              }}
              showToast={toastAction?.isVisible}
            >
              <span>{toastAction?.message}</span>
            </ToastSuccess>
          ) : (
            <ToastError
              id="RenameWidgetMsg"
              onClose={() => {
                setToastAction({ isVisible: false, message: '' });
              }}
              showToast={toastAction?.isVisible}
              isSuccess={false}
            >
              <span>{toastAction?.message}</span>
            </ToastError>
          )}
        </div>

        <div className="modal-backdrop show" />

        <LinkAccounts
          actionKey="link"
          action={() => {
            handleLinkAccount();
          }}
        />

        <UnlinkAccount
          actionKey="unlink"
          action={() => {
            handleUnlinkAccount();
          }}
        />
      </>
    );
  }
  return null;
}

export default LinkAccountOffCanvas;
