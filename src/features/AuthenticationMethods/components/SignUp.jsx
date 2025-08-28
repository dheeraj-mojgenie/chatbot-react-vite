import React, { useState } from 'react';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/bootstrap.css';

import { useFormik } from 'formik';
import { useNavigate } from 'react-router-dom';
import {
  getFormErrorMessage,
  handleKeyPressForNumber,
  isFormFieldValid,
  setCustomDataToLS,
} from '../../../common/helpers/utils';
import '../../../styles/formvalidation.css';
import '../../../styles/scss/pages/login/free-trial.scss';
import '../../../styles/react-phone-input-cutom-style.css';
import { handleOrganizationRegistration } from '../../../common/api-collection/registration';
import { handleLoginWithGoogle } from '../../../common/api-collection/Auth';
import GoogleLogin from './GoogleLogin';

function SignUp({ logo, application, signInPath }) {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(true);
  const [loader, setLoader] = useState(false);
  const [htmlContent, setHtmlContent] = useState('');
  const [isLoginWithGoogleActive, setIsLoginWithGoogleActive] = useState(false);

  const validate = (data) => {
    const errors = {};
    if (!data.firstName) {
      errors.firstName = 'first name is required';
    }
    if (!data.lastName) {
      errors.lastName = 'last name is required';
    }
    if (!data.email) {
      errors.email = 'email is required';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(data.email)) {
      errors.email = 'email is invalid';
    }
    if (!data.phone) {
      errors.phone = 'phone is required';
    } else if (data.phone.length < 10) {
      errors.phone = 'not a valid number';
    }
    if (!data.organization) {
      errors.organization = 'organization is required';
    }
    if (!data.password) {
      errors.password = 'password is required';
    }
    return errors;
  };

  const formik = useFormik({
    initialValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      organization: '',
      password: '',
      countryCode: '91',
    },
    validate,
    onSubmit: () => {
      localStorage.setItem('signupData', JSON.stringify(formik.values.email));
      setLoader(true);

      handleOrganizationRegistration(formik.values, 'chat')
        .then((response) => {
          setCustomDataToLS('organization-registration', response);
          navigate(
            `/login-methods/comm-chat/verify-email/${response?.data?.attributes?.owner_id}/${response?.data?.id}`
          );
        })
        .catch((error) => {
          alert(
            error?.response?.data?.message ? error?.response?.data?.message : 'registration failed'
          );
        })
        .finally(() => {
          setLoader(false);
        });
    },
  });

  const handleSelectCountryCode = (countryCode) => {
    if (countryCode) {
      formik.setFieldValue('countryCode', countryCode);
    }
  };

  const roundBorderStyle = {
    padding: '0',
    left: '50%',
    transform: 'translateX(-50%)',
    width: 'calc(100% - 19.5px)',
  };

  const roundBorderStyleError = {
    border: '1px solid red',
    padding: '0',
    left: '50%',
    transform: 'translateX(-50%)',
    width: 'calc(100% - 19.5px)',
  };

  const isValidBorderStyle = {
    border: '1px solid red',
    margin: 0,
    padding: 0,
  };

  const getFormStyle = () => ({
    marginBottom:
      formik.errors.firstName ||
      formik.errors.lastName ||
      formik.errors.phone ||
      formik.errors.email ||
      formik.errors.password ||
      formik.errors.organization
        ? '25px'
        : '13px',
  });

  const data = {
    device_meta: {
      type: 'web',
      name: 'Lenovo IdeaPad 5 15ITL05 Ua',
      os: 'Ubuntu 23.04',
      browser: 'Google Chrome Version 112.0.5615.165 (Official Build) (64-bit)',
      user_agent:
        'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/112.0.0.0 Safari/537.36',
    },
  };

  const loginWithGoogle = () => {
    handleLoginWithGoogle(data)
      .then((response) => {
        if (response && typeof response === 'string') {
          setHtmlContent(response);
          setIsLoginWithGoogleActive(true);
        } else {
          const apiBaseUrl = window.location.hostname.replace('app.', '');
          const params = new URLSearchParams(data.device_meta).toString();
          const oauthUrl = `https://${apiBaseUrl}/v1/auth/google/login?${params}`;
          const popup = window.open(
            oauthUrl,
            'googleOAuth',
            'width=500,height=600,scrollbars=yes,resizable=yes'
          );
          const checkClosed = setInterval(() => {
            if (popup.closed) {
              clearInterval(checkClosed);
            }
          }, 1000);
        }
      })
      .catch(() => {
        const apiBaseUrl = window.location.hostname.replace('app.', '');
        const params = new URLSearchParams(data.device_meta).toString();
        const oauthUrl = `https://${apiBaseUrl}/v1/auth/google/login?${params}`;
        const popup = window.open(
          oauthUrl,
          'googleOAuth',
          'width=500,height=600,scrollbars=yes,resizable=yes'
        );
        const checkClosed = setInterval(() => {
          if (popup.closed) {
            clearInterval(checkClosed);
          }
        }, 1000);
      });
  };

  return (
    <>
      <div className="col-10 col-lg-5 h-100 mx-auto pt-5 login-outer">
        <div className="d-flex align-items-center col-12 gap-3 pb-4 mb-2 mt-2 d-block d-lg-none">
          <img className="mobile-logo" src={`/assets/${logo}`} alt="" />
          <p className="text-primary fw-bolder my-3 fs-18px">{application}</p>
        </div>
        {/* sign up user starts */}
        <div id="emailSignUP" className="m-auto pt-0 pt-lg-5 gs-form">
          <p className="text-primary  fw-semibold mb-3 login-main-head">
            Sign up and get your 15 day free trial.
          </p>
          <p className="text-primary fs-13px mb-4">
            Welcome to Gsoftcomm Omnichannel experience. Sign up into our system.
          </p>
          <form>
            <div className="gs-form-wrap row mt-5">
              <div className="gs-form-control col-sm-6 mb-3}" style={getFormStyle()}>
                <input
                  required
                  type="text"
                  name="firstName"
                  value={formik.values.firstName}
                  onChange={formik.handleChange}
                />
                <label>First Name </label>
                <div
                  className="border-around"
                  style={
                    isFormFieldValid(formik, 'firstName') ? roundBorderStyleError : roundBorderStyle
                  }
                />
                {getFormErrorMessage(formik, 'firstName')}{' '}
              </div>
              <div className="gs-form-control col-sm-6 mb-3}" style={getFormStyle()}>
                <input
                  required
                  type="text"
                  name="lastName"
                  value={formik.values.lastName}
                  onChange={formik.handleChange}
                />
                <label>Last Name </label>
                <div
                  className="border-around"
                  style={
                    isFormFieldValid(formik, 'lastName') ? roundBorderStyleError : roundBorderStyle
                  }
                />
                {getFormErrorMessage(formik, 'lastName')}
              </div>
              <div className="gs-form-control col-sm-6 mb-3}" style={getFormStyle()}>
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

              <div className="d-flex col-sm-6">
                <div className="px-0">
                  <div
                    className="floating-mobile dropdown  border-end-0 rounded-start more p-2  d-flex align-items-center rounded-start  d-flex"
                    style={
                      isFormFieldValid(formik, 'phone')
                        ? isValidBorderStyle
                        : { marginBottom: '13px' }
                    }
                  >
                    <PhoneInput
                      country="in"
                      enableSearch
                      value={formik?.values?.countryCode}
                      onChange={(countryCode) => {
                        handleSelectCountryCode(countryCode);
                      }}
                      inputClass="react-tel-input-custom"
                      containerStyle={{
                        maxWidth: 'max-content',
                        border: 'none',
                        paddingRight: 0,
                        outline: 'none',
                        boxShadow: 'none',
                        borderColor: 'transparent',
                      }}
                      inputStyle={{
                        maxWidth: 'max-content',
                        border: 'none',
                        background: 'transparent',
                        fontSize: '14px',
                        height: '46px',
                        paddingRight: 0,
                        outline: 'none',
                        boxShadow: 'none',
                      }}
                      buttonStyle={{
                        border: 'none',
                        background: 'transparent',
                        marginRight: 0,
                        paddingRight: 0,
                        outline: 'none',
                        boxShadow: 'none',
                      }}
                      dropdownStyle={{
                        zIndex: 9999,
                      }}
                    />
                  </div>
                  {getFormErrorMessage(formik, 'phone')}
                </div>
                <div className="gs-form-control w-100" style={{ margin: 0, padding: 0 }}>
                  <input
                    className="border-start-0 rounded-end mobile-input"
                    required
                    type="tel"
                    id="phoneNumber"
                    name="phone"
                    onChange={formik.handleChange}
                    value={formik?.values?.phone}
                    onKeyPress={handleKeyPressForNumber}
                    maxLength={10}
                    style={{ paddingLeft: 0 }}
                  />
                  <label
                    className="form-label"
                    htmlFor="phoneNumber"
                    style={{ margin: 0, padding: 0 }}
                  >
                    Phone
                  </label>
                  <div
                    className="border-around mobile-input border-start-0 rounded-end"
                    style={isFormFieldValid(formik, 'phone') ? isValidBorderStyle : {}}
                  />
                </div>
              </div>

              <div
                className="gs-form-control col-sm-6 "
                style={
                  isFormFieldValid(formik, 'organization')
                    ? { marginBottom: '25px' }
                    : { marginBottom: '13px' }
                }
              >
                <input
                  required
                  type="text"
                  name="organization"
                  autoComplete="organization"
                  value={formik.values.organization}
                  onChange={formik.handleChange}
                />
                <label>Organization </label>
                <div
                  className="border-around"
                  style={
                    isFormFieldValid(formik, 'organization')
                      ? roundBorderStyleError
                      : roundBorderStyle
                  }
                />
                {getFormErrorMessage(formik, 'organization')}
              </div>
              <div className="gs-form-control col-sm-6 mb-3" style={getFormStyle()}>
                <input
                  id="confirmPassword"
                  required
                  type={`${showPassword ? 'password' : 'text'}`}
                  name="password"
                  className="pe-5"
                  autoComplete="current-password"
                  value={formik.values.password}
                  onChange={formik.handleChange}
                />
                <label>Password </label>
                <span className="confirm-password-showhide">
                  <i
                    className={`fa ${
                      showPassword ? 'fa-eye-slash' : 'fa-eye'
                    } trigger-password pwd-toggle field-icon`}
                    aria-hidden="true"
                    onClick={() => setShowPassword((pre) => !pre)}
                    style={{ zIndex: 1 }}
                  />
                </span>
                <div
                  className="border-around"
                  style={
                    isFormFieldValid(formik, 'password') ? roundBorderStyleError : roundBorderStyle
                  }
                />
                {getFormErrorMessage(formik, 'password')}
              </div>
            </div>

            <div className="mt-5 mb-4">
              {!loader ? (
                <button
                  id="signUPBtn"
                  type="button"
                  className="login-btn btn bg-black d-flex align-items-center justify-content-center text-white px-5 py-12px"
                  onClick={() => formik.handleSubmit()}
                >
                  Sign Up
                </button>
              ) : (
                <div
                  id="signUpLoaderBtn"
                  className=" d-flex justify-content-center justify-content-sm-start"
                >
                  <img className="sign-loader" src="/svg/icons/sign-up-loading.svg" alt="" />
                </div>
              )}
            </div>
          </form>
          <div className="sign-footer d-flex flex-column justify-content-center mb-4">
            <div className="strike">
              <span>Or Sign Up with </span>
            </div>
            <div className="mt-3">
              <a
                href="/#"
                onClick={(e) => {
                  e.preventDefault();
                  loginWithGoogle();
                }}
              >
                <img className="google-signin-image" src="/assets/google-ico.svg" alt="" />
              </a>
            </div>
            <div>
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
                </a>
                of Gsoftcomm.
              </p>
            </div>
            <div className="mt-3">
              <p className="text-primary mb-0 ">
                Already have a Gsoftcomm account?
                <a
                  className="text-blue-active fw-medium ps-2"
                  href="/#"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(signInPath);
                  }}
                >
                  Sign In
                </a>
              </p>
            </div>
          </div>
        </div>
        {/* sign up user End */}
      </div>
      {isLoginWithGoogleActive && htmlContent && <GoogleLogin htmlContent={htmlContent} />}
    </>
  );
}
export default SignUp;
