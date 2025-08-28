import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AuthPopup from './AuthPopup';
import {
  getFormErrorMessage,
  handleKeyPressForNumber,
  isFormFieldValid,
} from '../../../common/helpers/utils';

function SignInWith2FA({
  user,
  email,
  logo,
  application,
  formik,
  isLoading,
  setIsRememberMeEnabled,
  isRememberMeEnabled = false,
  show,
  setShow,
  loginPolicy,
}) {
  const [verifyUser, setVerifyUser] = useState(false);

  const [showPassword, setShowPassword] = useState(true);

  const roundBorderStyle = {
    padding: '0',
    left: '50%',
    transform: 'translateX(-50%)',
    width: 'calc(100% - 19.5px)',
  };

  const roundBorderStyleError = {
    padding: '0',
    left: '50%',
    transform: 'translateX(-50%)',
    width: 'calc(100% - 19.5px)',
    border: '1px solid red',
    outline: 'none',
  };

  useEffect(() => {
    if (user !== undefined && email !== undefined) {
      setShow({ isVisible: true, type: 'multi-options' });
    } else if (user === undefined && email === undefined) {
      setShow({ isVisible: true, type: 'sign-in-with-different-account' });
    }
  }, [user, email]);

  useEffect(() => {
    if (verifyUser) {
      formik.setFieldValue('email', email);
    } else {
      formik.setFieldValue('email', '');
    }
  }, [verifyUser]);

  return (
    <div className="col-10 col-lg-5 h-100 mx-auto pt-5">
      <div className="d-flex align-items-center col-12 gap-3 pb-4 mb-2 mt-2 d-block d-lg-none">
        <img alt="" className="mobile-logo" src={`/assets/${logo}`} />
        <p className="text-primary fw-bolder my-3 fs-18px">{application}</p>
      </div>
      {/* sign in without 2fa user start */}
      <div
        id="signUpUserName"
        className={`m-auto pt-0 pt-lg-5 gs-form ${
          show?.isVisible && show?.type === 'multi-options' ? 'd-block' : 'd-none'
        }`}
      >
        <p className="text-primary fs-20px fw-semibold mb-3">Hello Again!</p>
        <p className="text-primary fs-13px mb-5">
          Welcome to Gsoftcomm Omnichannel experiance. Click on the user icon to Sign In.
        </p>
        <div
          className={`d-flex justify-content-center mt-5 ${
            verifyUser === false ? 'd-block' : 'd-none'
          }`}
        >
          <div
            id="userName2FA"
            role="button"
            className="p-3 px-4 bg-light-blue rounded-4 d-flex align-items-center gap-3"
            onClick={(e) => {
              e.preventDefault();
              setVerifyUser(true);
            }}
          >
            <div
              role="button"
              className="bg-wild-blue d-flex align-items-center justify-content-center text-white h-6 w-6 rounded-circle"
            >
              <img alt="" src="/assets/user-icon.svg" />
            </div>
            <div>
              <p className="mb-0 text-primary fw-medium">{user}</p>
            </div>
          </div>
        </div>
        <div
          id="user2FALogin"
          className={`d-flex justify-content-center ${verifyUser ? 'd-block' : 'd-none'}`}
        >
          <div className="d-flex align-items-center">
            <div className="d-flex flex-column align-items-center gap-2">
              <div
                role="button"
                className="bg-wild-blue d-flex align-items-center justify-content-center text-white h-6 w-6 rounded-circle"
              >
                <img alt="" src="/assets/user-icon.svg" />
              </div>
              <div>
                <p className="mb-0 text-primary fw-medium">{user}</p>
              </div>

              <div className="d-flex align-items-center gap-3 mt-2 ">
                <div
                  className="gs-form-control"
                  style={isFormFieldValid(formik, 'password') ? { border: '1px solid red' } : {}}
                >
                  <input
                    id="confirmPassword"
                    required
                    type={`${showPassword ? 'password' : 'text'}`}
                    name="password"
                    value={formik?.values?.password}
                    onChange={formik.handleChange}
                    autoComplete="off"
                  />
                  <label>Password </label>
                  <span className="confirm-password-showhide">
                    <i
                      className={`fa ${
                        showPassword ? 'fa-eye-slash' : 'fa-eye'
                      } trigger-password pwd-toggle field-icon`}
                      aria-hidden="true"
                      style={{ width: '15px' }}
                      onClick={() => setShowPassword((pre) => !pre)}
                    />
                  </span>

                  <div
                    className={`border-around ${
                      isFormFieldValid(formik, 'password') ? 'd-none' : ''
                    }`}
                  />
                </div>

                <a
                  role="button"
                  id="goBtn2Step"
                  className="bg-black fs-11px d-flex align-items-center justify-content-center text-white h-5 w-5 rounded-circle"
                  href="/#"
                  onClick={(e) => {
                    e.preventDefault();
                    formik.handleSubmit();
                  }}
                >
                  {!isLoading ? (
                    'Go'
                  ) : (
                    <div
                      id="signIn2LoaderGoBtn"
                      className=" d-flex justify-content-center justify-content-md-start"
                    >
                      <img
                        className="sign-loader"
                        src="/svg/icons/sign-up-loading.svg"
                        alt=""
                        style={{ height: '32px' }}
                      />
                    </div>
                  )}
                </a>
              </div>
              <div style={{ width: '100%' }}>{getFormErrorMessage(formik, 'password')}</div>
            </div>
          </div>
        </div>
        <div className="sign-footer d-flex flex-column justify-content-center mt-5 mb-4">
          <div className="strike">
            <span>OR </span>
          </div>
          <div className="mt-4">
            <a
              id="readyGo"
              href="/#"
              onClick={(e) => {
                e.preventDefault();
                formik.setFieldValue('email', '');
                formik.setFieldValue('password', '');
                formik.resetForm();
                setVerifyUser(false);
                setShow({ isVisible: true, type: 'sign-in-with-different-account' });
              }}
            >
              Sign In with different account
            </a>
          </div>
          <div className="mt-4">
            <img alt="" src="/assets/g-dots.svg" />
          </div>
          <div className="mt-3">
            <p className="text-primary mb-0 ">
              By clicking the Sign Up button You agree to the
              <a
                className="text-blue-active fw-medium ps-2"
                href="/#"
                onClick={(e) => e.preventDefault()}
              >
                Terms and Conditions
              </a>{' '}
              of Gsoftcomm.{' '}
            </p>
          </div>
          <div className="mt-3">
            <p className="text-primary mb-0 ">
              New to Gsoftcomm?
              <a
                className="text-blue-active fw-medium ps-2"
                href="/#"
                onClick={(e) => {
                  e.preventDefault();
                  window.open(
                    `http://auth.${import.meta.env.VITE_DOMAIN}/app/login-methods/comm-chat`,
                    '_blank'
                  );
                }}
              >
                Sign Up for free
              </a>{' '}
            </p>
          </div>
        </div>
      </div>
      {/* sign in without 2fa user end */}

      {/* sign in different account screen start */}
      <div
        id="signInAccount"
        className={`m-auto pt-0 pt-lg-5 gs-form ${
          show?.isVisible && show?.type === 'sign-in-with-different-account' ? 'd-block' : 'd-none'
        }`}
      >
        <p className="text-primary fs-20px fw-semibold mb-3">Sign In with different account</p>
        <p className="text-secondary fs-13px mb-5">
          You can sign in with another Gsoftcomm account. Click on the user icon to Sign In.
        </p>
        <div className="mt-4">
          <div id="user2FALogin" className="">
            <div className="container-fluid different-account-form">
              <div className="row">
                <div className="gs-form-control col-sm-6">
                  <input
                    required
                    type="text"
                    name="email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                  />
                  <label>Email </label>
                  <div
                    className="border-around"
                    style={
                      isFormFieldValid(formik, 'email') ? roundBorderStyleError : roundBorderStyle
                    }
                  />
                  {getFormErrorMessage(formik, 'email')}
                </div>
                <div className="gs-form-control col-sm-6 mt-sm-0 ">
                  <input
                    id="confirmPassword2"
                    required
                    type={`${showPassword ? 'password' : 'text'}`}
                    name="password"
                    className="pe-5 "
                    value={formik.values.password}
                    onChange={formik.handleChange}
                  />
                  <label>Password </label>
                  <span className="confirm-password-showhide2">
                    <i
                      className={`fa ${
                        showPassword ? 'fa-eye-slash' : 'fa-eye'
                      } trigger-password pwd-toggle field-icon`}
                      aria-hidden="true"
                      style={{ width: '15px' }}
                      onClick={() => setShowPassword((pre) => !pre)}
                    />
                  </span>
                  <div
                    className="border-around"
                    style={
                      isFormFieldValid(formik, 'password')
                        ? roundBorderStyleError
                        : roundBorderStyle
                    }
                  />
                  {getFormErrorMessage(formik, 'password')}
                </div>
              </div>
            </div>
            <div className="container-fluid">
              <div className="d-flex justify-content-between align-items-center mt-4">
                <div className="col-6 ">
                  <div className="check-box remember-wrap d-flex gap-2 align-items-center">
                    <input
                      type="checkbox"
                      id="remember"
                      checked={isRememberMeEnabled}
                      onChange={() => {}}
                    />
                    <label
                      className="text-primary mb-0 d-flex align-items-center m-n1"
                      htmlFor="remember"
                      onClick={() => {
                        setIsRememberMeEnabled(!isRememberMeEnabled);
                      }}
                    >
                      Remember me
                    </label>
                  </div>
                </div>
                <div className="col-6 ">
                  <a
                    href="/#"
                    className="text-blue-active float-end"
                    onClick={(e) => e.preventDefault()}
                  >
                    Forgot Password
                  </a>
                </div>
              </div>
            </div>
            <div className="mt-3 mb-4">
              <div className="container-fluid">
                {!isLoading ? (
                  <button
                    id="signInBtn"
                    type="button"
                    className="login-btn btn bg-black d-flex align-items-center justify-content-center text-white px-5 py-12px ms-n1"
                    onClick={(e) => {
                      e.preventDefault();
                      formik.handleSubmit();
                    }}
                  >
                    Sign In
                  </button>
                ) : (
                  <div
                    id="signIn2LoaderGoBtn"
                    className=" d-flex justify-content-center justify-content-md-start"
                  >
                    <img className="sign-loader" src="/svg/icons/sign-up-loading.svg" alt="" />
                  </div>
                )}
              </div>
              <div className="mt-3 p-2">
                <p className="mb-0 text-sm text-gray-600">
                  Don&#39;t have a Gsoftcomm account ?
                  <Link
                    to="/login-methods/comm-chat"
                    className="text-blue-600 hover:text-blue-800 font-medium ml-2"
                  >
                    {' '}
                    Sign Up
                  </Link>
                </p>
              </div>
              {/* <div className="container-fluid">
                <div id="signInLoaderBtn" className=" d-flex">
                  <img alt="" className="sign-loader" src="/assets/sign-up-loading.svg" />
                </div>
              </div> */}
            </div>
          </div>
        </div>
        <div
          className={`sign-footer d-flex flex-column justify-content-center mb-4  ${
            loginPolicy?.google_login_enabled ? '' : 'd-none'
          }`}
        >
          <div className="strike">
            <span>Or Continue with </span>
          </div>
          <div className="mt-3">
            <a href="/#" onClick={(e) => e.preventDefault()}>
              {' '}
              <img alt="" className="google-signin-image" src="/assets/google-ico.svg" />
            </a>
          </div>
          <div>
            <img alt="" src="/assets/g-dots.svg" />
          </div>
          <div className="mt-3">
            <p className="text-primary mb-0 ">
              By clicking the Sign Up button You agree to the
              <a
                className="text-blue-active fw-medium ps-2"
                href="/#"
                onClick={(e) => e.preventDefault()}
              >
                Terms and Conditions
              </a>{' '}
              of Gsoftcomm.{' '}
            </p>
          </div>
          <div className="mt-3">
            <p className="text-primary mb-0 ">
              Already have a Gsoftcomm account?
              <a
                className="text-blue-active fw-medium ps-2"
                href="/#"
                onClick={(e) => e.preventDefault()}
              >
                Sign In
              </a>{' '}
            </p>
          </div>
        </div>
      </div>

      {/* sign in different account end */}

      {/* two step verification start */}
      <div
        id="signIn2Step"
        className={`m-auto  gs-pt-0 pt-lg-5 form ${
          show?.isVisible && show?.type === '2FA-verification' ? 'd-block' : 'd-none'
        }`}
      >
        <p className="text-primary fs-20px fw-semibold mb-3">2 Step Verification</p>
        <p className="text-secondary fs-13px mb-4">
          Enter the verification code generated by your Google Authenticator app.
        </p>
        <div className="mt-4 d-flex gap-3 align-items-center">
          <div className="bg-white shadow-3 d-flex align-items-center justify-content-center text-white h-5 w-5 rounded-circle">
            <img alt="" src="/bot-admin/auth-icon.svg" />
          </div>
          <p className="mb-0 text-primary fw-medium">Google Authenticator </p>
          <a
            href="/#"
            data-bs-toggle="modal"
            data-bs-target="#auth-modal"
            className="text-blue-active"
            onClick={(e) => {
              e.preventDefault();
            }}
          >
            Change
          </a>
        </div>
        <div id="user2FALogin" role="button" className="mt-4">
          <div className="d-flex  gap-3 align-items-center col-lg-8">
            <div
              className="gs-form-control  w-100"
              style={isFormFieldValid(formik, 'otp') ? { border: '1px solid red' } : {}}
            >
              <input
                required
                type="text"
                name="otp"
                value={formik.values.otp}
                onChange={formik.handleChange}
                onKeyPress={handleKeyPressForNumber}
              />
              <label>Verification code </label>
              <div className={`border-around ${isFormFieldValid(formik, 'otp') ? 'd-none' : ''}`} />
            </div>
          </div>
          {getFormErrorMessage(formik, 'otp')}
          <div className="mt-5 mb-4">
            {!isLoading ? (
              <button
                id="signInVerifyBtn"
                type="button"
                className="login-btn btn bg-black d-flex align-items-center justify-content-center text-white px-5 py-12px"
                onClick={() => {
                  formik.handleSubmit();
                }}
              >
                Verify
              </button>
            ) : (
              <div
                id="signIn2LoaderGoBtn"
                className=" d-flex justify-content-center justify-content-md-start"
              >
                <img className="sign-loader" src="/svg/icons/sign-up-loading.svg" alt="" />
              </div>
            )}
            {/* <div
              id="signInVerifyLoaderBtn"
              className="d-flex justify-content-center justify-content-md-start"
            >
              <img alt="" className="sign-loader" src="/assets/sign-up-loading.svg" />
            </div> */}
          </div>
        </div>
      </div>
      {/* two step verification end */}
      <AuthPopup />
    </div>
  );
}

export default SignInWith2FA;
