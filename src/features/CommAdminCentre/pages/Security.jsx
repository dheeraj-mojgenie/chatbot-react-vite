/* eslint-disable operator-linebreak */
import React, { useEffect, useState } from 'react';

import CommAdminCentre from '../components/layout/CommAdminCentre';
import GoBack from '../components/common/GoBack';
import Accordion from '../components/common/Accordion';
import LoginMethods from '../components/common/LoginMethods';
import CustomPolicyOption from '../components/Security/CustomPolicyOption';
import SessionsAndTimeout from '../components/Security/SessionsAndTimeout';
import UserPermission from '../components/Security/UserPermission';
import { GetOrganizationSettings } from '../../../common/api-collection/TenantAdmin/OrganizationSettings';
import ToastSuccess from '../../../common/components/toast/ToastSucess';
import ToastError from '../../../common/components/toast/ToastError';
import { ListLoginPolicies } from '../../../common/api-collection/TenantAdmin/LoginPolicies';

function Security() {
  const [organizationSettings, setOrganizationSettings] = useState();
  const [refresh, setRefresh] = useState(false);
  const [totalLoginPolicies, setTotalLoginPolicies] = useState();
  const [toastAction, setToastAction] = useState({
    isVisible: false,
    type: '',
    message: '',
  });

  useEffect(() => {
    GetOrganizationSettings().then((response) => {
      setOrganizationSettings(response);
    });
  }, [refresh]);

  useEffect(() => {
    ListLoginPolicies({})?.then((response) => {
      setTotalLoginPolicies(response?.data?.length);
    });
  }, []);

  return (
    <>
      <CommAdminCentre>
        <div id="tabsItem" className="scrollbox w-100">
          <div className="scrollbox-content w-100 d-lg-flex flex-column gap-3 h-100">
            <div className="bg-white rounded shadow-7 p-10px pt-md-28px pb-md-20px ps-md-23px pe-md-25px">
              <div className="d-flex align-items-center gap-2 mb-22px">
                <div>
                  <GoBack />
                </div>
                <p className="text-primary fw-medium fs-14px mb-0">Security Settings</p>
              </div>
              <p className="text-secondary mb-4">
                Define how your agents, admins and employees are authenticated into their accounts.
                Also perform other security settings.
              </p>
              <Accordion className="d-flex flex-column gap-3">
                <Accordion.Item>
                  <LoginMethods />
                </Accordion.Item>
                <CustomPolicyOption totalLoginPolicies={totalLoginPolicies} />
                <Accordion.Item>
                  <Accordion.Header
                    itemId="Three"
                    image="/svg/icons/tabs-gradient.svg"
                    title="Session Management"
                    desc="Everytime you login to gsoftcomm on a device, a session is created. Configure various settings like sessioninactivity timeout, session timeout, and the number of active sessions q user can have at a time"
                    hideOnCollapse={false}
                  >
                    <div className="d-flex flex-column flex-md-row gap-3 hideOnCollapse col-12 col-md-9">
                      <div className="bg-ghost-white rounded d-flex flex-column align-items-start justify-content-between gap-3 px-3 py-3 col-12 col-md-5">
                        <p className="text-regular fw-medium mb-0">Number of Parallel sessions</p>
                        <div className="d-flex gap-2">
                          <img src="/svg/icons/time-user.svg" alt="" />
                          <p className="text-blue-badge fs-14px ws-nowrap mb-0">
                            {organizationSettings?.data?.attributes?.number_of_parallel_sessions
                              ? organizationSettings?.data?.attributes?.number_of_parallel_sessions
                              : 0}{' '}
                            sessions
                          </p>
                        </div>
                      </div>
                      <div className="bg-ghost-white rounded d-flex flex-column align-items-start justify-content-between gap-3 px-3 py-3 col-12 col-md-5">
                        <p className="text-regular fw-medium mb-0">Sessions Timeout</p>
                        <div className="d-flex gap-2">
                          <img src="/svg/icons/time-connect.svg" alt="" />
                          <p className="text-blue-badge fs-14px ws-nowrap mb-0">
                            {organizationSettings?.data?.attributes?.session_timeout_hours} Hours
                          </p>
                        </div>
                      </div>
                      <div className="bg-ghost-white rounded d-flex flex-column align-items-start justify-content-between gap-3 px-3 py-3 col-12 col-md-5">
                        <p className="text-regular fw-medium mb-0">Idle Sessions Timeout</p>
                        <div className="d-flex gap-2">
                          <img src="/svg/icons/stopwatch.svg" alt="" />
                          <p className="text-blue-badge fs-14px ws-nowrap mb-0">
                            {organizationSettings?.data?.attributes?.idle_session_timeout_minutes
                              ? organizationSettings?.data?.attributes?.idle_session_timeout_minutes
                              : 0}{' '}
                            minutes
                          </p>
                        </div>
                      </div>
                    </div>
                  </Accordion.Header>
                  <Accordion.Body itemId="Three">
                    <SessionsAndTimeout
                      organizationSettings={organizationSettings}
                      onUpdate={(type, error) => {
                        setRefresh(!refresh);
                        if (type === 'success') {
                          setToastAction({
                            isVisible: true,
                            type: 'success',
                            message: 'Saved successfully!',
                          });
                        } else {
                          setToastAction({
                            isVisible: true,
                            type: 'failed',
                            message: error,
                          });
                        }
                      }}
                    />
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item>
                  <Accordion.Header
                    itemId="Four"
                    image="/svg/icons/user-chat-gradient.svg"
                    title="Users Permissions for profile edit"
                    desc="Select the profile fields that the users are alLowed to edit."
                    hideOnCollapse={false}
                  >
                    {organizationSettings?.data?.attributes?.user_profile_edit_policy ||
                      (organizationSettings?.data?.attributes?.user_profile_edit_policy ===
                        null && (
                        <div className="d-flex justify-content-end justify-content-md-start gap-3 hideOnCollapse">
                          <div className="bg-green-200 rounded-pill d-flex align-items-center justify-content-center gap-2 px-4 py-2">
                            <img src="/svg/icons/check-green-dark.svg" alt="" />
                            <p className="text-green-700 fs-14px ws-nowrap mb-0">
                              {organizationSettings?.data?.attributes?.user_profile_edit_policy ===
                                'all' ||
                              organizationSettings?.data?.attributes.user_profile_edit_policy ===
                                null
                                ? 'Allow edit all the fields'
                                : null}

                              {organizationSettings?.data?.attributes?.user_profile_edit_policy ===
                              'none'
                                ? 'Do not allow edit any fields'
                                : null}
                            </p>
                          </div>
                        </div>
                      ))}
                  </Accordion.Header>
                  <Accordion.Body itemId="Four">
                    <UserPermission
                      organizationSettings={organizationSettings}
                      type={organizationSettings?.data?.attributes?.user_profile_edit_policy}
                      onUpdate={(type, error) => {
                        setRefresh(!refresh);
                        if (type === 'success') {
                          setToastAction({
                            isVisible: true,
                            type: 'success',
                            message: 'Saved successfully!',
                          });
                        } else {
                          setToastAction({
                            isVisible: true,
                            type: 'failed',
                            message: error?.response?.data?.message
                              ? error?.response?.data?.message
                              : 'Error while Saving!',
                          });
                        }
                      }}
                    />
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>
            </div>
          </div>
        </div>
      </CommAdminCentre>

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
    </>
  );
}

export default Security;
