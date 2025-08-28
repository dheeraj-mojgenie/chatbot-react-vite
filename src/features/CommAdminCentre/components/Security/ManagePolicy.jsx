/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import normalize from 'json-api-normalizer';

import PolicyTab from './PolicyTab';
import SearchWithBorder from '../../../../common/components/common/SearchWithBorder';
import AgentViewItem from './AgentViewItem';
import PolicyAccountsAccordion from './PolicyAccountsAccordion';
import PolicyAccounts from './PolicyAccounts';
import AccountCustomPolicy from './AccountCustomPolicy';
import { GetAccounts } from '../../../../common/api-collection/TenantAdmin/Accounts';
import SpinningLoaderSM from '../../../../common/components/Loader/SpinningLoaderSM';
import {
  ListLoginPolicies,
  UnlinkAccountFromLoginPolicy,
} from '../../../../common/api-collection/TenantAdmin/LoginPolicies';
import ToastSuccess from '../../../../common/components/toast/ToastSucess';
import ToastError from '../../../../common/components/toast/ToastError';
import { ListAgents } from '../../../../common/api-collection/TenantAdmin/Agents';
import CommonModal from '../../../../common/components/modals/CommonModal';

function ManagePolicy() {
  const [searchTerm, setSearchTerm] = useState('');
  const [toastAction, setToastAction] = useState({ isVisible: false, message: '', type: '' });

  const [type, setType] = useState({ type: 'policy-view' });

  const [unLinkAccount, setUnLinkAccount] = useState({
    isVisible: false,
    id: '',
    type: 'unlink',
    policyName: '',
    policyId: '',
    loading: '',
    accountId: '',
  });

  const [normalizedAccountList, setNormalizedAccountList] = useState();

  const [agentsList, setAgentsList] = useState({
    data: {},
    included: {},
  });
  const [linkAccountOffCanvas, setLinkAccountOffCanvas] = useState({
    policyName: '',
    currentPolicyId: '',
    isVisible: false,
  });

  const [policyData, setPolicyData] = useState({
    isLoading: false,
    data: {},
    meta: {},
  });

  const [accountList, setAccountList] = useState({
    isLoading: false,
    data: [],
  });

  const [refreshAccount, setRefreshAccount] = useState(false);

  const getPolicyName = (linkedPolicyId) => {
    if (policyData?.data?.data?.length > 0) {
      const foundItem = policyData?.data?.data?.find(
        (policy) => parseInt(policy?.id, 10) === parseInt(linkedPolicyId, 10)
      );
      return foundItem?.attributes?.name;
    }
    return '';
  };

  const listAgents = () => {
    ListAgents('chat')?.then((agents) => {
      setAgentsList({
        data: agents?.data,
      });
    });
  };

  const getDomainForAccount = (accountId) => {
    if (accountId && normalizedAccountList?.accounts) {
      const domainId = normalizedAccountList?.accounts[accountId]?.relationships?.domain?.data?.id;
      if (domainId && normalizedAccountList?.domain) {
        return normalizedAccountList?.domain[domainId];
      }
      return null;
    }
    return null;
  };

  const getPolicyForAccount = (accountId) => {
    if (accountId && normalizedAccountList?.accounts) {
      const loginPolicyId = normalizedAccountList?.accounts[accountId]?.attributes?.loginPolicyId;
      if (loginPolicyId && normalizedAccountList?.loginPolicies) {
        return normalizedAccountList?.loginPolicies[loginPolicyId];
      }
      return null;
    }
    return null;
  };

  const handleUnlinkAccount = () => {
    setUnLinkAccount({ ...unLinkAccount, loading: true });
    UnlinkAccountFromLoginPolicy(unLinkAccount?.policyId, [unLinkAccount?.accountId])
      ?.then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Unlinked',
        });
        setRefreshAccount(!refreshAccount);
      })
      .catch((error) => {
        setToastAction({
          isVisible: true,
          type: 'failed',
          message: error?.response?.data?.message
            ? error?.response?.data?.message
            : 'Error while unlinking!',
        });
      })
      .finally(() => {
        setUnLinkAccount({ ...unLinkAccount, loading: false, isVisible: false });
      });
  };

  useEffect(() => {
    setAccountList({
      isLoading: true,
      data: [],
    });
    GetAccounts()
      ?.then((response) => {
        setAccountList({
          isLoading: false,
          data: response?.data,
          included: response?.included,
        });
      })
      .catch(() => {
        setAccountList({
          isLoading: false,
          data: [],
        });
      });
  }, [searchTerm, refreshAccount]);

  useEffect(() => {
    setPolicyData({
      isLoading: true,
      data: {},
    });
    ListLoginPolicies('', '')
      .then((response) => {
        setPolicyData({
          isLoading: false,
          data: response,
          meta: response?.meta?.pagination,
        });
      })
      .catch(() => {
        setPolicyData({
          isLoading: false,
          data: {},
        });
      });
    listAgents();
  }, []);

  useEffect(() => {
    // Normalize the API response
    if (type?.type === 'policy-view') {
      const normalizedData = normalize(policyData?.data);
      setNormalizedAccountList(normalizedData);
    } else if (type?.type === 'account-view') {
      const normalizedData = normalize(accountList);
      setNormalizedAccountList(normalizedData);
    }
  }, [accountList, policyData, type]);

  return (
    <>
      <div className="d-flex gap-4">
        <Link className="d-none d-lg-block" to="/comm-admin-centre/security-settings">
          <img width="30" height="30" src="/svg/icons/arrow-back.svg" alt="" />
        </Link>
        <div className="w-100">
          <div className="d-flex flex-column flex-md-row justify-content-between mb-3 mb-md-0">
            <div>
              <div className="d-flex gap-3 align-items-center mb-3 mb-md-0">
                <Link to="/comm-admin-centre/security-settings" className="d-block d-lg-none">
                  <img src="/svg/icons/arrow-backward.svg" alt="" />
                </Link>
                <p className="text-primary fw-medium fs-16px mb-0 mb-lg-2">Manage Policy</p>
              </div>
              <p className="text-secondary fw-400 fs-13px mb-2 mb-md-30px">
                List of policy created and manage them
              </p>
            </div>
            <div>
              <Link
                to="/comm-admin-centre/create-policy"
                className="btn bg-black bg-blue-active-hover fg-white fw-medium fs-14px w-100 w-md-auto "
              >
                Create Policy
              </Link>
            </div>
          </div>
          <div className="max-w-851px mx-auto">
            <ul
              className="nav nav-tabs mb-4 flex-nowrap overflow-auto pb-1px"
              id="myTab"
              role="tablist"
            >
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link w-max-content pt-0 active"
                  id="policy-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#policy-tab-pane"
                  type="button"
                  role="tab"
                  aria-controls="policy-tab-pane"
                  aria-selected="true"
                  onClick={() => {
                    setType({ type: 'policy-view' });
                  }}
                >
                  Policy view
                </button>
              </li>
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link w-max-content pt-0"
                  id="account-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#account-tab-pane"
                  type="button"
                  role="tab"
                  aria-controls="account-tab-pane"
                  aria-selected="false"
                  onClick={() => {
                    setType({ type: 'account-view' });
                  }}
                >
                  Account view
                </button>
              </li>
              <li className="nav-item" role="presentation">
                <button
                  className="nav-link w-max-content pt-0"
                  id="agent-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#agent-tab-pane"
                  type="button"
                  role="tab"
                  aria-controls="agent-tab-pane"
                  aria-selected="false"
                  onClick={() => {
                    setType({ type: 'agent-view' });
                  }}
                >
                  Agent view
                </button>
              </li>
            </ul>
            <div className="tab-content" id="myTabContent">
              <div
                className="tab-pane fade show active"
                id="policy-tab-pane"
                role="tabpanel"
                aria-labelledby="policy-tab"
                // tabIndex="0"
              >
                <PolicyTab refreshAccount={refreshAccount} setRefreshAccount={setRefreshAccount} />
              </div>
              <div
                className="tab-pane fade"
                id="account-tab-pane"
                role="tabpanel"
                aria-labelledby="account-tab"
                // tabIndex="1"
              >
                <div>
                  <div className="col-12 col-md-5 mb-3">
                    <SearchWithBorder
                      placeholderText="Search account"
                      onChange={(e) => {
                        setSearchTerm(e?.target?.value);
                      }}
                      clearBtn={() => {
                        setSearchTerm('');
                      }}
                      searchTerm={searchTerm}
                    />
                  </div>
                  {accountList?.isLoading && (
                    <div className="d-flex align-items-center justify-content-center">
                      <SpinningLoaderSM />
                    </div>
                  )}
                  <div className="d-flex flex-column gap-3 mb-4 w-100">
                    <PolicyAccountsAccordion className="d-flex flex-column gap-3">
                      {accountList?.data?.map((account) => (
                        <PolicyAccounts
                          key={account?.id}
                          accountId={account?.id}
                          subdomain={
                            getDomainForAccount(account?.id)?.attributes?.subdomain
                              ? getDomainForAccount(account?.id)?.attributes?.subdomain
                              : ''
                          }
                          policyName={
                            getPolicyForAccount(account?.id)
                              ? getPolicyForAccount(account?.id)?.attributes?.name
                              : ''
                          }
                          loginPolicyId={
                            getPolicyForAccount(account?.id)
                              ? getPolicyForAccount(account?.id)?.id
                              : ''
                          }
                          setUnLinkAccount={setUnLinkAccount}
                        >
                          {account?.attributes?.login_policy_id && (
                            <AccountCustomPolicy
                              policyName={getPolicyName(account?.attributes?.login_policy_id)}
                              policyId={account?.attributes?.login_policy_id}
                              setLinkAccountOffCanvas={setLinkAccountOffCanvas}
                              handleRefresh={() => {
                                setRefreshAccount(!refreshAccount);
                              }}
                              setToastAction={setToastAction}
                            />
                          )}
                        </PolicyAccounts>
                      ))}
                    </PolicyAccountsAccordion>
                  </div>
                </div>
              </div>
              <div
                className="tab-pane fade"
                id="agent-tab-pane"
                role="tabpanel"
                aria-labelledby="agent-tab"
                // tabIndex="2"
              >
                <div className="w-100">
                  <div className="col-12 col-md-5 mb-3">
                    <SearchWithBorder
                      placeholderText="Search agent"
                      onChange={() => {}}
                      clearBtn={() => {}}
                    />
                  </div>
                  <div className="d-flex flex-column gap-3 mb-3">
                    {agentsList?.data?.length > 0 &&
                      agentsList?.data?.map((agent, index) => (
                        <AgentViewItem
                          key={index}
                          title={agent?.attributes?.display_name}
                          desc="Extn.3456"
                          policy="Custom Policy 11"
                          chat
                          mic
                          connect
                        />
                      ))}
                  </div>
                  <div className="d-flex flex-column flex-md-row gap-4 justify-content-between mt-4">
                    <div className="d-flex justify-content-between justif-content-md-start align-items-center gap-3">
                      <input
                        type="text"
                        className="form-control bg-white w-50px h-50px text-center"
                        id="exampleFormControlInput1"
                        placeholder=""
                        defaultValue="4"
                      />
                      <p className="fs-12px mb-0 d-flex">
                        <span className="text-secondary ms-1"> Records per page</span>
                      </p>
                    </div>
                    <div className="d-flex align-items-center gap-3">
                      <button
                        type="button"
                        className="btn btn-lavender-web o-50 d-flex align-items-center justify-content-center w-26px h-26px w-md-40px h-md-40px me-auto me-md-0"
                      >
                        <img src="/svg/icons/CaretLeft.svg" alt="" />
                      </button>
                      <button
                        type="button"
                        className="btn fw-semibold fg-blue-active d-flex align-items-center justify-content-center w-26px h-26px w-md-40px h-md-40px"
                      >
                        1
                      </button>

                      <button
                        type="button"
                        className="btn btn-lavender-web border d-flex align-items-center justify-content-center w-26px h-26px w-md-40px h-md-40px ms-auto ms-md-0"
                      >
                        <img src="/svg/icons/CaretRight.svg" alt="" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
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

      <CommonModal
        isVisible={unLinkAccount?.isVisible}
        title="Unlink account"
        actionType={unLinkAccount?.type}
        text={` accounts from the custom policy ${unLinkAccount?.policyName}`}
        label={`To confirm this action please type “${unLinkAccount?.type}”`}
        btnLabel="Unlink"
        onClose={() => {
          setUnLinkAccount({
            isVisible: false,
            id: '',
            type: 'unlink',
            policyName: '',
            loading: '',
          });
        }}
        actionKey={unLinkAccount?.type}
        isProcessing={unLinkAccount?.loading}
        handleAction={() => {
          handleUnlinkAccount();
        }}
      />
    </>
  );
}

export default React.memo(ManagePolicy);
