import { useFormik } from 'formik';
import React, { useEffect, useState } from 'react';

import {
  getDeviceMeta,
  getFormErrorMessage,
  getOperatingSystem,
  isFormFieldValid,
  setDataToLS,
  getLogedUserDetails,
  isSuperAdminFunction,
} from '../../common/helpers/utils';
import '../../styles/formvalidation.css';
import { handleAdminLogin, handleLogin } from '../../common/api-collection/Auth';

function VerifyUser() {
  const [isLoading, setIsLoading] = useState(false);
  const [logedUserDetails, setLogedUserDetails] = useState();
  const isSuperAdmin = isSuperAdminFunction();

  const validate = (data) => {
    const errors = {};

    if (!data.password) {
      errors.password = 'password is required';
    }
    return errors;
  };

  const formik = useFormik({
    initialValues: {
      password: '',
    },
    validate,
    onSubmit: () => {
      setIsLoading(true);
      const data = {
        email: logedUserDetails.data.attributes.email,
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
          setDataToLS(response)?.then(() => {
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

  useEffect(() => {
    setLogedUserDetails(getLogedUserDetails());
  }, []);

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
                <h3 className=" pb-md-0 mb-md-4">Hello Again!</h3>
                <span>
                  Welcome to Gsoftcomm Omnichannel experiance. Click on the user icon to Sign In.
                </span>
                <form
                  style={{ marginTop: '20px' }}
                  onSubmit={(e) => {
                    e.preventDefault();
                    formik.handleSubmit();
                  }}
                >
                  <div className="row">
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

export default VerifyUser;
