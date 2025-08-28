/* eslint-disable operator-linebreak */
import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import moment from 'moment/moment';

import NoAccount from './NoAccount';
import PolicyAccountsAccordion from './PolicyAccountsAccordion';
import PolicyAccounts from './PolicyAccounts';
import DeletePolicy from './DeletePolicy';
import { DeleteLoginPolicy } from '../../../../common/api-collection/TenantAdmin/LoginPolicies';
import ToastSuccess from '../../../../common/components/toast/ToastSucess';
import ToastError from '../../../../common/components/toast/ToastError';

function CustomPolicyDetails({ loginPolicyDetails }) {
  const navigate = useNavigate();
  const params = useParams();

  const [linked, setLinked] = useState();
  const [isDeleting, setIsDeleting] = useState(false);
  const [toastAction, setToastAction] = useState({
    isVisible: false,
    type: '',
    message: '',
  });
  const [policyToDelete, setPolicyToDelete] = useState({
    isVisible: false,
    id: '',
    name: '',
  });

  const handleDelete = () => {
    setIsDeleting(true);

    DeleteLoginPolicy(policyToDelete?.id)
      ?.then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Policy deleted successfully!',
        });
      })
      .catch((error) => {
        setToastAction({
          isVisible: true,
          type: 'failed',
          message: error?.response?.data?.message
            ? error?.response?.data?.message
            : 'Error while deleting policy!',
        });
      })
      .finally(() => {
        setIsDeleting(false);
        setPolicyToDelete({ isVisible: false });
      });
  };
  return (
    <>
      <div className="d-flex gap-4">
        <Link className="d-none d-lg-block" to="/comm-admin-centre/manage-policy">
          <img width="30" height="30" src="/svg/icons/arrow-back.svg" alt="" />
        </Link>
        <div className="w-100">
          <div className="d-flex justify-content-between">
            <div>
              <div className="d-flex gap-3 align-items-center mb-3 mb-md-0">
                <Link to="/comm-admin-centre/security-settings" className="d-block d-lg-none">
                  <img src="/svg/icons/arrow-backward.svg" alt="" />
                </Link>
                <p className="text-primary fw-medium fs-16px mb-0 mb-lg-2">
                  {loginPolicyDetails?.data?.attributes?.name}
                </p>
              </div>
              <p className="text-secondary fw-400 fs-13px mb-30px">
                created on:{' '}
                {moment(loginPolicyDetails?.data?.attributes?.created_at).format('DD MMMM YYYY')}
              </p>
            </div>
          </div>
          <div className="max-w-851px mx-auto">
            <div className="d-flex flex-column gap-3">
              <div className="bg-white shadow-6 rounded py-4 px-3 d-flex gap-4 w-100">
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 gap-md-4 w-100">
                  <div className="d-flex gap-4 w-100 w-md-auto">
                    <div>
                      <img
                        src={
                          loginPolicyDetails?.data?.attributes?.media_url ||
                          '/images/icons/custom-policy.png'
                        }
                        alt=""
                        style={{ maxHeight: '50px', maxWidth: '50px' }}
                      />
                    </div>
                    <div className="d-flex flex-column justify-content-between">
                      <p className="text-primary fw-medium fs-14px mb-1">
                        {loginPolicyDetails?.data?.attributes?.name}
                      </p>
                      <p className="text-secondary fs-14px mb-0">Created by:</p>
                    </div>
                  </div>
                  <div className="d-flex gap-2 align-self-end align-self-md-auto">
                    <button
                      type="button"
                      className="btn bg-lavender-web d-flex align-items-center justify-content-center w-27px h-27px"
                      onClick={() => {
                        navigate(`/comm-admin-centre/edit-policy/${loginPolicyDetails?.data?.id}`);
                      }}
                    >
                      <img width={16} height={16} src="/svg/icons/pencil-gray2.svg" alt="" />
                    </button>
                    {loginPolicyDetails?.data?.attributes?.is_default ? null : (
                      <button
                        type="button"
                        className="btn bg-lavender-web d-flex align-items-center justify-content-center w-27px h-27px"
                        onClick={() => {
                          setPolicyToDelete({
                            isVisible: true,
                            id: params?.id,
                            name: loginPolicyDetails?.data?.attributes?.name,
                          });
                        }}
                      >
                        <img width={16} height={16} src="/svg/icons/trash-gray-2.svg" alt="" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
              {!linked ? (
                <NoAccount
                  btnClick={() => {
                    setLinked(true);
                  }}
                />
              ) : null}
              {linked ? (
                <div className="bg-white shadow-6 rounded px-4 py-5 w-100 d-flex flex-column align-items-center gap-0">
                  <p className="text-primary fw-medium align-self-start fs-15px mb-4">Accounts</p>
                  <div className="d-flex flex-column gap-3 mb-4 w-100">
                    <PolicyAccountsAccordion className="d-flex flex-column gap-3">
                      <PolicyAccounts
                        account="abcinternational.comm.com"
                        id="customPolicyAccount1"
                        hideSub
                      />
                      <PolicyAccounts
                        account="abcbanglore.comm.com"
                        id="customPolicyAccount2"
                        hideSub
                      />
                    </PolicyAccountsAccordion>
                  </div>
                </div>
              ) : null}
              <div className="bg-white shadow-6 rounded p-md-3 p-5 w-100">
                <p className="text-primary fs-14px fw-medium mb-0">Login method</p>

                <p className="text-secondary fs-14px mb-4">
                  Configure default login methods to be applied to all accounts in the organization.
                </p>
                <div className="d-flex flex-column flex-md-row gap-3 mb-30px">
                  {loginPolicyDetails?.data?.attributes?.normal_login_enabled ? (
                    <div className="bg-ghost-white rounded p-4 col">
                      <div className="d-flex justify-content-between mb-3">
                        <img src="/svg/icons/admin-logo.svg" alt="" />
                      </div>
                      <p className="text-primary fw-medium mb-2">Comm login</p>
                      <p className="text-secondary mb-3">Login with users gsoftcomm account</p>
                      <div className="d-flex justify-content-between">
                        <div className="d-flex flex-column">
                          <p className="text-secondary mb-2">Password policy</p>
                          <p className="text-blue-badge mb-4">Low</p>
                          <Link to="/" className="text-blue-active text-decoration-none">
                            Manage policy
                          </Link>
                        </div>
                        <div className="d-flex flex-column">
                          <p className="text-secondary mb-2 mt-2">2FA Policy</p>
                          <div className="bg-yellow-bisque rounded text-yellow-600 fw-semibold fs-9px py-1 px-2">
                            {loginPolicyDetails?.data?.attributes?.two_factor_authentication_enabled
                              ? 'ENABLED'
                              : 'DISABLED'}
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : null}

                  {loginPolicyDetails?.data?.attributes?.google_login_enabled ? (
                    <div className="bg-ghost-white d-flex flex-column rounded p-4 col">
                      <div className="d-flex justify-content-between mb-3">
                        <img src="/svg/logos/google-g.svg" width="26" height="26" alt="" />
                      </div>
                      <p className="text-primary fw-medium mb-2">Google login</p>
                      <p className="text-secondary mb-3">
                        Login with users google account Google login enabled
                      </p>
                      <Link to="/" className="text-blue-active text-decoration-none mt-auto">
                        Manage policy
                      </Link>
                    </div>
                  ) : null}

                  <div className="col" />
                </div>
                <div className="bg-white shadow-6 rounded p-md-3 p-5">
                  <p className="text-primary fw-medium fs-14px mb-4">
                    How the custom policy apply to the accounts
                  </p>
                  <div className="d-flex gap-3 w-100">
                    <div
                      className="d-flex gap-3 form-check-label border border-2 border-border-gray rounded p-2 p-md-4 w-100 w-md-50"
                      htmlFor="onNextLogin"
                    >
                      <div>
                        <p className="text-primary fw-medium fs-13px mb-1">
                          {loginPolicyDetails?.data?.attributes?.is_applied_immediately
                            ? 'Immediately'
                            : 'On next login'}
                        </p>
                        <p className="text-primary fs-12px mb-0">
                          {loginPolicyDetails?.data?.attributes?.is_applied_immediately ? (
                            <span>
                              New login policy will be applied to the users immediately after the
                              creation. All the logged in accounts will be forcefully logged out
                            </span>
                          ) : (
                            <span>
                              New login policy will be applied to the users and will be applied to
                              the accounts on next login.
                            </span>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <DeletePolicy
        isVisible={policyToDelete?.isVisible}
        name={policyToDelete?.name}
        id={policyToDelete?.id}
        handleDelete={handleDelete}
        isDeleting={isDeleting}
        setPolicyToDelete={setPolicyToDelete}
      />

      {toastAction.type === 'success' ? (
        <ToastSuccess
          id="RenameWidgetMsg"
          onClose={() => {
            setToastAction({ isVisible: false, message: '' });
            navigate('/comm-admin-centre/manage-policy');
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
    </>
  );
}

export default CustomPolicyDetails;
