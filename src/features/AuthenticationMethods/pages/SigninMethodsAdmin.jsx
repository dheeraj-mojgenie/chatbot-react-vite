import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';

import LayoutWithoutMenu from '../components/LayoutWithoutMenu';
import SignUpBanner from '../components/SignUpBanner';
import SignInWith2FA from '../components/SignInWith2FA';
import ToastSuccess from '../../../common/components/toast/ToastSucess';
import ToastError from '../../../common/components/toast/ToastError';
import {
  getDeviceMeta,
  getLogedUserDetails,
  getOperatingSystem,
  isSuperAdminFunction,
  isTenantAdminFunction,
  isTenantUserFunction,
  setCustomDataToLS,
  setDataToLS,
} from '../../../common/helpers/utils';
import {
  Verify2FAForUser,
  handleAdminLogin,
  handleLogin,
} from '../../../common/api-collection/Auth';
import '../../../styles/formvalidation.css';
import {
  GetPublicLoginPolicy,
  GetPublicLoginAdminPolicy,
} from '../../../common/api-collection/Public';

function SigninMethodsAdmin() {
  const isSuperAdmin = isSuperAdminFunction();
  const [show, setShow] = useState({ isVisible: false, type: 'multi-options' });
  const [toastAction, setToastAction] = useState({ isVisible: false, message: '', type: '' });
  const [logedUserDetails, setLogedUserDetails] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const [isRememberMeEnabled, setIsRememberMeEnabled] = useState(false);

  const validate = (data) => {
    const errors = {};

    if (show?.type === '2FA-verification') {
      if (!data.otp) {
        errors.otp = 'otp is required';
      }
    } else {
      if (!data.email) {
        errors.email = 'email is required';
      } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(data.email)) {
        errors.email = 'email is invalid';
      }

      if (!data.password) {
        errors.password = 'password is required';
      }
    }

    return errors;
  };

  const Verify2FA = (formik) => {
    Verify2FAForUser(formik.values.otp)
      .then(() => {
        const isTenantUSer = isTenantUserFunction();
        const isTenantAdmin = isTenantAdminFunction();
        if (isSuperAdmin) {
          window.location.href = '/app/gsoft-admin/live-dashboard';
        } else if (isTenantAdmin) {
          window.location.href = '/app/landing-page';
        } else if (isTenantUSer) {
          window.location.href = '/app/comm-telephony/call-log';
        }
      })
      .catch((error) => {
        if (error?.response?.status === 500) {
          setToastAction({
            isVisible: true,
            type: 'failed',
            message: 'Something went wrong.',
          });
        } else if (error?.response?.status === 401) {
          if (error?.response?.data?.message) {
            setToastAction({
              isVisible: true,
              type: 'failed',
              message: error?.response?.data?.message,
            });
          } else {
            setToastAction({
              isVisible: true,
              type: 'failed',
              message: 'Authentication Error',
            });
          }
        }
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const handleLoginMethod = (formik) => {
    const data = {
      email: formik.values.email,
      password: formik.values.password,
      device_meta: {
        type: getDeviceMeta().type,
        name: getDeviceMeta().platform,
        os: getOperatingSystem(),
        browser: getDeviceMeta().userAgent,
        user_agent: getDeviceMeta().userAgent,
      },
    };
    const loginHandler = isSuperAdmin ? handleAdminLogin : handleLogin;

    loginHandler(data)
      ?.then((response) => {
        setCustomDataToLS('isRememberMeEnabled', isRememberMeEnabled);
        if (
          response?.is_2fa_configured_by_user === false &&
          response?.is_2fa_enabled_under_organization === false
        ) {
          // set the authentication details to local storage
          setDataToLS(response).then(() => {
            formik.resetForm();
            const isTenantUSer = isTenantUserFunction();
            const isTenantAdmin = isTenantAdminFunction();
            if (isSuperAdmin) {
              window.location.href = '/app/gsoft-admin/live-dashboard';
            } else if (isTenantAdmin) {
              window.location.href = '/app/landing-page';
            } else if (isTenantUSer) {
              window.location.href = '/app/comm-telephony/call-log';
            }
            return null;
          });
        } else {
          setDataToLS(response).then(() => {
            formik.resetForm();
          });
          setShow({ isVisible: true, type: '2FA-verification' });
        }
      })
      .catch((error) => {
        if (error?.response?.status === 500) {
          setToastAction({
            isVisible: true,
            type: 'failed',
            message: 'Something went wrong.',
          });
        } else if (error?.response?.status === 422) {
          if (error?.response?.data?.message) {
            setToastAction({
              isVisible: true,
              type: 'failed',
              message: error?.response?.data?.message,
            });
          } else {
            setToastAction({
              isVisible: true,
              type: 'failed',
              message: 'Authentication Error',
            });
          }
        }
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
      otp: '',
    },
    validate,
    onSubmit: () => {
      setIsLoading(true);
      if (show?.type === '2FA-verification') {
        Verify2FA(formik);
      } else {
        handleLoginMethod(formik);
      }
    },
  });

  useEffect(() => {
    setLogedUserDetails(getLogedUserDetails()?.data);
  }, []);

  const [loginPolicy, setLoginPolicy] = useState();
  const loginHandler = isSuperAdmin ? GetPublicLoginAdminPolicy : GetPublicLoginPolicy;
  useEffect(() => {
    loginHandler()?.then((response) => {
      setLoginPolicy(response);
    });
  }, []);

  return (
    <LayoutWithoutMenu title="Login" favIcon="/assets/favIcons/favicon-admin.ico">
      <main className="h-auto">
        <div className="d-flex col-12 h-100">
          <SignUpBanner
            background="comm-chat"
            logo="sign-up-comm-admin.svg"
            application="Comm Admin"
            description="Lorem Ipsum is simply dummy text of the printing and type setting industry."
            textColor="pink"
          />
          <SignInWith2FA
            user={logedUserDetails?.attributes?.display_name}
            email={logedUserDetails?.attributes?.email}
            logo="sign-up-comm-admin.svg"
            application="Comm Admin"
            formik={formik}
            isLoading={isLoading}
            setIsRememberMeEnabled={setIsRememberMeEnabled}
            isRememberMeEnabled={isRememberMeEnabled}
            show={show}
            setShow={setShow}
            loginPolicy={loginPolicy}
          />
        </div>
      </main>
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
    </LayoutWithoutMenu>
  );
}

export default SigninMethodsAdmin;
