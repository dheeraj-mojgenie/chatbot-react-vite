import React, { useState } from 'react';
import { useFormik } from 'formik';
import { useNavigate } from 'react-router-dom';

import { getFormErrorMessage, isFormFieldValid } from '../../common/helpers/utils';
import { loginWithSecureLogin } from '../../common/api-collection/Auth';
import '../../styles/formvalidation.css';

function SignInWithSecureLoginLink() {
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);

  const validate = (data) => {
    const errors = {};

    if (!data.email) {
      errors.email = 'Email is required';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(data.email)) {
      errors.email = 'Email is invalid';
    }
    return errors;
  };

  const formik = useFormik({
    initialValues: {
      email: '',
    },
    validate,
    onSubmit: () => {
      setIsLoading(true);

      loginWithSecureLogin(formik.values.email)
        ?.then(() => {
          alert('secure login link generated');
          navigate('/signin');
        })
        ?.catch(() => {
          alert('something went wrong');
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
                <h3 className=" pb-md-0 mb-md-4">Sign In with secure login link</h3>
                <span>
                  Welcome to Gsoftcomm Omnichannel experiance. Click on the user icon to Sign In.
                </span>
                <form
                  style={{ marginTop: '20px' }}
                  onSubmit={(e) => {
                    e.preventDefault();
                    formik.handleSubmit();
                    setIsLoading();
                  }}
                >
                  <div className="row">
                    <div className="col-md-6 mb-4 pb-2">
                      <div className="form-outline ">
                        <input
                          type="email"
                          id="email"
                          className="form-control form-control-lg"
                          name="email"
                          onChange={formik.handleChange}
                          value={formik?.values?.email}
                          style={
                            isFormFieldValid(formik, 'email') ? { border: '1px solid red' } : {}
                          }
                        />
                        <label className="form-label" htmlFor="phoneNumber">
                          email
                        </label>
                        &nbsp;&nbsp;{getFormErrorMessage(formik, 'email')}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-2">
                    <input
                      className="btn btn-primary btn-lg"
                      type="submit"
                      value={isLoading ? 'submitting' : 'Submit'}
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

export default SignInWithSecureLoginLink;
