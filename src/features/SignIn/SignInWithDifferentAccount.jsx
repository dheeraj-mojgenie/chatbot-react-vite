import { useFormik } from 'formik';
import React, { useState } from 'react';

import '../../styles/formvalidation.css';
import { handleAdminLogin, handleLogin } from '../../common/api-collection/Auth';
import {
  getDeviceMeta,
  getFormErrorMessage,
  getOperatingSystem,
  isFormFieldValid,
  isSuperAdminFunction,
  setDataToLS,
} from '../../common/helpers/utils';

function SignInWithDifferentAccount() {
  const [isLoading, setIsLoading] = useState(false);
  const [isRememberMeEnabled, setIsRememberMeEnabled] = useState(false);
  const isSuperAdmin = isSuperAdminFunction();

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
      setIsLoading(true);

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
        .then((response) => {
          // set the authentication details to local storage
          setDataToLS(response).then(() => {
            window.location.href = '/app/landing-page';
          });
        })
        .catch(() => {
          alert('failed to login');
        })
        .finally(() => {
          setIsLoading(false);
        });
    },
  });

  return (
    <section className="vh-100 gradient-custom">
      <div className="container py-5 h-100">
        <div className="row justify-content-center align-items-center h-100">
          <div className="col-12 col-lg-9 col-xl-7">
            <div
              className="card shadow-2-strong card-registration"
              style={{ borderRadius: '15px' }}
            >
              <div className="card-body p-4 p-md-5">
                <h3 className=" pb-md-0 mb-md-4">Sign In with different account</h3>

                <form
                  style={{ marginTop: '20px' }}
                  onSubmit={(e) => {
                    e.preventDefault();
                    formik.handleSubmit();
                  }}
                >
                  <div className="row">
                    <div className="col-md-6 mb-4 d-flex align-items-center">
                      <div className="form-outline datepicker w-100">
                        <input
                          type="email"
                          className="form-control form-control-lg"
                          id="birthdayDate"
                          name="email"
                          onChange={formik.handleChange}
                          value={formik?.values?.email}
                          style={
                            isFormFieldValid(formik, 'email') ? { border: '1px solid red' } : {}
                          }
                        />
                        <label htmlFor="birthdayDate" className="form-label">
                          Email
                        </label>
                        &nbsp;&nbsp;{getFormErrorMessage(formik, 'email')}
                      </div>
                    </div>
                    <div className="col-md-6 mb-4 pb-2">
                      <div className="form-outline ">
                        <input
                          type="password"
                          id="password"
                          className="form-control form-control-lg"
                          name="password"
                          onChange={formik.handleChange}
                          value={formik?.values?.password}
                          style={
                            isFormFieldValid(formik, 'password') ? { border: '1px solid red' } : {}
                          }
                        />
                        <label className="form-label" htmlFor="phoneNumber">
                          Password
                        </label>
                        &nbsp;&nbsp;{getFormErrorMessage(formik, 'password')}
                      </div>
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-4 d-flex align-items-center">
                      {/* <!-- Checkbox --> */}
                      <div className="form-check mb-3 mb-md-0">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          value=""
                          id="invalidCheck"
                          onClick={() => {
                            setIsRememberMeEnabled(!isRememberMeEnabled);
                          }}
                          checked={isRememberMeEnabled}
                          onChange={() => {}}
                        />
                        <label className="form-check-label" htmlFor="invalidCheck">
                          Remember me
                        </label>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 pt-2">
                    <input
                      className="btn btn-primary btn-lg"
                      type="submit"
                      value={isLoading ? 'submitting' : 'Sign In'}
                      readOnly={isLoading}
                      disabled={isLoading}
                    />
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SignInWithDifferentAccount;
