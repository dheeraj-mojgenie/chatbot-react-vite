import { useFormik } from 'formik';
import React, { useState } from 'react';
import { getFormErrorMessage, isFormFieldValid } from '../../../common/helpers/utils';

function SignUpWithout2FA({ logo, application, user }) {
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(true);
  const [isLoading, setIsLodading] = useState(false);
  const [handleReLogin, setHandleReLogin] = useState({ isReLogin: false, isDifAccount: false });

  const updateHandleReLogin = (prev, isReLogin, isDifAccount) => ({
    ...prev,
    isReLogin,
    isDifAccount,
  });

  const handleReLoginChange = (pagename) => {
    let newState;
    switch (pagename) {
      case 'relogin':
        newState = updateHandleReLogin(handleReLogin, true, false);
        break;
      case 'different':
        newState = updateHandleReLogin(handleReLogin, true, true);
        break;
      default:
        newState = updateHandleReLogin(handleReLogin, true, false);
        break;
    }
    setHandleReLogin(() => newState);
  };

  const validate = (data) => {
    const errors = {};
    if (!data.email) {
      errors.email = 'Email is required';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(data.email)) {
      errors.email = 'Email is invalid';
    }
    if (!data.password) {
      errors.password = 'password is required';
    }
    return errors;
  };
  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validate,
    onSubmit: () => {
      setIsLodading(true);
    },
  });

  const getFormStyle = () => ({
    marginBottom:
      formik.errors.firstname ||
      formik.errors.lastname ||
      formik.errors.phone ||
      formik.errors.email ||
      formik.errors.password ||
      formik.errors.organization
        ? '20px'
        : '13px',
  });

  const roundBorderStyle = {
    padding: '0',
    left: '50%',
    transform: 'translateX(-50%)',
    width: 'calc(100% - 19.5px)',
    border: '1px solid #ced4da',
    outline: 'none',
  };

  const roundBorderStyleError = {
    padding: '0',
    left: '50%',
    transform: 'translateX(-50%)',
    width: 'calc(100% - 19.5px)',
    border: '1px solid red',
    outline: 'none',
  };

  const onSubmit = () => {
    if (passwordInput === '') return;
    setIsLodading(true);
  };
  return (
    <div className="col-10 col-lg-5 h-100 mx-auto pt-5">
      <div className="d-flex align-items-center col-12 gap-3 pb-4 mb-2 mt-2 d-block d-lg-none">
        <img className="mobile-logo" src={`/assets/${logo}`} alt="" />
        <p className="text-primary fw-bolder my-3 fs-18px">{application}</p>
      </div>
      {/* sign in without 2fa user starts */}
      <div
        id="signUpUserName"
        className={`m-auto pt-0 pt-lg-5 gs-form  ${
          handleReLogin.isDifAccount ? 'd-none' : 'd-block'
        }`}
      >
        <p className="text-primary fs-20px fw-semibold mb-3">Hello Again!</p>
        <p className="text-primary fs-13px mb-5">
          Welcome to Gsoftcomm Omnichannel experiance. Click on the user icon to Sign In.
        </p>
        <div
          className={`d-flex justify-content-center mt-5  ${
            handleReLogin.isReLogin ? 'd-none' : 'd-block'
          }`}
        >
          <div
            id="userName2FA"
            role="button"
            className="p-3 px-4 bg-light-blue rounded-4 d-flex align-items-center gap-3"
            onClick={(e) => {
              e.preventDefault();
              handleReLoginChange('relogin');
            }}
          >
            <div
              role="button"
              className="bg-wild-blue d-flex align-items-center justify-content-center text-white h-6 w-6 rounded-circle"
            >
              <img src="/assets/user-icon.svg" alt="# " />
            </div>
            <div>
              <p className="mb-0 text-primary fw-medium">{user}</p>
            </div>
          </div>
        </div>
        <div
          id="user2FALogin"
          className={`d-flex justify-content-center ${
            handleReLogin.isReLogin ? 'd-block' : 'd-none'
          }`}
        >
          <div className="d-flex align-items-center">
            <div className="d-flex flex-column align-items-center gap-2">
              <div
                role="button"
                className="bg-wild-blue d-flex align-items-center justify-content-center text-white h-6 w-6 rounded-circle"
              >
                <img src="/assets/user-icon.svg" alt="# " />
              </div>
              <div>
                <p className="mb-0 text-primary fw-medium">{user}</p>
              </div>
              <div className="d-flex align-items-center gap-3 mt-2">
                <div className="gs-form-control">
                  <input
                    id="confirmPassword"
                    required
                    type={`${showPassword ? 'password' : 'text'}`}
                    name="password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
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
                  <div className="border-around" />
                </div>
                <a
                  role="button"
                  id="goBtn"
                  className="bg-black fs-11px d-flex align-items-center justify-content-center text-white h-5 w-5 rounded-circle"
                  href="/#"
                  onClick={(e) => {
                    e.preventDefault();
                    onSubmit();
                  }}
                >
                  {!isLoading ? (
                    'Go'
                  ) : (
                    <img
                      className="sign-loader"
                      src="/svg/icons/sign-up-loading.svg"
                      alt=""
                      style={{ height: '32px' }}
                    />
                  )}
                </a>
                <div
                  id="signInLoaderGoBtn"
                  className="d-none d-flex justify-content-center justify-content-md-start"
                >
                  <img
                    style={{ height: '32px' }}
                    className="sign-loader"
                    src="/assets/sign-up-loading.svg"
                    alt=""
                  />
                </div>
              </div>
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
                handleReLoginChange('different');
              }}
            >
              Sign In with different account
            </a>
          </div>
          <div className="mt-4">
            <img src="/assets/g-dots.svg" alt="" />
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
              of Gsoftcomm.
            </p>
          </div>
          <div className="mt-3">
            <p className="text-primary mb-0 ">
              New to Gsoftcomm?
              <a
                className="text-blue-active fw-medium ps-2"
                href="/#"
                onClick={(e) => e.preventDefault()}
              >
                Sign Up for free
              </a>
            </p>
          </div>
        </div>
      </div>
      {/* sign in without 2fa user ends */}

      {/* sign in different account starts */}
      <div
        id="signInAccount"
        className={`m-auto pt-0 pt-lg-5 gs-form ${
          handleReLogin.isDifAccount ? 'd-block' : 'd-none'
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
                <div className="gs-form-control col-sm-6" style={getFormStyle()}>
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
              <div className="d-flex justify-content-between mt-4">
                <div className="col-6 ">
                  <div className="check-box remember-wrap d-flex gap-2 align-items-center">
                    <input type="checkbox" id="remember" />
                    <label
                      className="text-primary mb-0 d-flex align-items-center m-n1"
                      htmlFor="remember"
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
            <div className="mt-5 mb-4">
              <div className="container-fluid">
                {!isLoading ? (
                  <button
                    id="signInBtn"
                    type="button"
                    className="login-btn btn bg-black d-flex align-items-center justify-content-center text-white px-5 py-12px ms-n1"
                    onClick={() => formik.handleSubmit()}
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
              <div className="container-fluid">
                <div id="signInLoaderBtn" className=" d-flex">
                  <img alt="" className="sign-loader" src="/assets/sign-up-loading.svg" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="sign-footer d-flex flex-column justify-content-center mb-4">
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
      {/* sign in different account ends */}
    </div>
  );
}

export default SignUpWithout2FA;
