import { useFormik } from 'formik';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  clearLocalStorage,
  getFormErrorMessage,
  isFormFieldValid,
  setCustomDataToLS,
} from '../../common/helpers/utils';
import '../../styles/formvalidation.css';
import { handleOrganizationRegistration } from '../../common/api-collection/registration';

function Registration() {
  const params = useParams();

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const validate = (data) => {
    const errors = {};

    if (!data.firstName) {
      errors.firstName = 'first name is required';
    }

    if (!data.lastName) {
      errors.lastName = 'last name is required';
    }

    if (!data.email) {
      errors.email = 'Email is required';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(data.email)) {
      errors.email = 'Email is invalid';
    }

    if (!data.phone) {
      errors.phone = 'phone is required';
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
    },
    validate,
    onSubmit: () => {
      setLoading(true);

      handleOrganizationRegistration(formik.values, params?.interestedModule)
        .then((response) => {
          setCustomDataToLS('organization-registration', response);
          navigate(
            `verify-user-email/${response?.data?.attributes?.owner_id}/${response?.data?.id}`
          );
        })
        .catch((error) => {
          alert(
            error?.response?.data?.message ? error?.response?.data?.message : 'registration failed'
          );
        })
        ?.finally(() => {
          setLoading(false);
        });
    },
  });

  useEffect(() => {
    clearLocalStorage();
  }, [formik]);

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
                <h3 className=" pb-md-0 mb-md-4">Sign up and get your 15 day free trial.</h3>
                <span>Welcome to Gsoftcomm Omnichannel experiance. Sign up into our system.</span>

                <form
                  style={{ marginTop: '20px' }}
                  onSubmit={(e) => {
                    e.preventDefault();
                    formik.handleSubmit();
                  }}
                >
                  <div className="row">
                    <div className="col-md-6 mb-4">
                      <div className="form-outline">
                        <input
                          type="text"
                          id="firstName"
                          className="form-control form-control-lg"
                          name="firstName"
                          onChange={formik.handleChange}
                          value={formik?.values?.firstName}
                          style={
                            isFormFieldValid(formik, 'firstName') ? { border: '1px solid red' } : {}
                          }
                        />
                        <label className="form-label" htmlFor="firstName">
                          First Name
                        </label>
                        &nbsp;&nbsp;{getFormErrorMessage(formik, 'firstName')}
                      </div>
                    </div>
                    <div className="col-md-6 mb-4">
                      <div className="form-outline">
                        <input
                          type="text"
                          id="lastName"
                          className="form-control form-control-lg"
                          name="lastName"
                          onChange={formik.handleChange}
                          value={formik?.values?.lastName}
                          style={
                            isFormFieldValid(formik, 'lastName') ? { border: '1px solid red' } : {}
                          }
                        />
                        <label className="form-label" htmlFor="lastName">
                          Last Name
                        </label>
                        &nbsp;&nbsp;{getFormErrorMessage(formik, 'lastName')}
                      </div>
                    </div>
                  </div>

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
                      <div className="form-outline">
                        <input
                          type="tel"
                          id="phoneNumber"
                          className="form-control form-control-lg"
                          name="phone"
                          // onKeyPress={handleKeyPressForNumber}
                          onChange={formik.handleChange}
                          value={formik?.values?.phone}
                          style={
                            isFormFieldValid(formik, 'phone') ? { border: '1px solid red' } : {}
                          }
                        />
                        <label className="form-label" htmlFor="phoneNumber">
                          Phone
                        </label>
                        &nbsp;&nbsp;{getFormErrorMessage(formik, 'phone')}
                      </div>
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-4 pb-2">
                      <div className="form-outline">
                        <input
                          type="text"
                          id="emailAddress"
                          className="form-control form-control-lg"
                          name="organization"
                          onChange={formik.handleChange}
                          value={formik?.values?.organization}
                          style={
                            isFormFieldValid(formik, 'organization')
                              ? { border: '1px solid red' }
                              : {}
                          }
                        />
                        <label className="form-label" htmlFor="emailAddress">
                          Organization
                        </label>
                        &nbsp;&nbsp;{getFormErrorMessage(formik, 'organization')}
                      </div>
                    </div>
                    <div className="col-md-6 mb-4 pb-2">
                      <div className="form-outline">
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
                      value={loading ? 'Loading...' : 'Sign Up'}
                      disabled={loading}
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

export default Registration;
