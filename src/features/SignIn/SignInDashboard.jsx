import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { getLogedUserDetails, isSuperAdminFunction } from '../../common/helpers/utils';
import { handleLoginWithGoogle } from '../../common/api-collection/Auth';
import ProtectedLink from '../../common/helpers/ProtectedLink';
import {
  GetPublicLoginPolicy,
  GetPublicLoginAdminPolicy,
} from '../../common/api-collection/Public';

function SignInDashboard() {
  const navigate = useNavigate();
  const isSuperAdmin = isSuperAdminFunction();
  const [logedUserDetails, setLogedUserDetails] = useState();
  const [loginPolicy, setLoginPolicy] = useState();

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
      ?.then(() => {
        // Handle the response data here
      })
      .catch(() => {
        // Handle any errors that occurred during the request
      });
  };

  const loginPolicyHandler = isSuperAdmin ? GetPublicLoginAdminPolicy : GetPublicLoginPolicy;

  useEffect(() => {
    setLogedUserDetails(getLogedUserDetails());
    loginPolicyHandler()?.then((response) => {
      setLoginPolicy(response);
    });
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
                  }}
                >
                  {logedUserDetails?.data?.attributes?.first_name ? (
                    <div className="row">
                      <div className="col-md-6 mb-4 d-flex align-items-center">
                        <div className="form-outline datepicker w-100">
                          <input
                            type="text"
                            className="form-control form-control-lg"
                            id="birthdayDate"
                            value={`${logedUserDetails?.data?.attributes?.first_name} ${logedUserDetails?.data?.attributes?.last_name}`}
                            style={{
                              backgroundColor: '#EFEBFF',
                              border: 'none',
                              cursor: 'pointer',
                            }}
                            onClick={() => {
                              navigate('verify-user');
                            }}
                            readOnly
                          />
                        </div>
                      </div>
                    </div>
                  ) : null}

                  {/* <div className={loginPolicy?.normal_login_enabled ? 'row' : 'd-none'}> */}
                  <div className={loginPolicy?.normal_login_enabled ? 'row' : 'row'}>
                    <div className="col-md-6 mb-4 d-flex align-items-center">
                      <div className="form-outline datepicker w-100">
                        <Link to="/signin/Signin-with-different-account">
                          Sign In with different account
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div className={loginPolicy?.google_login_enabled ? 'row' : 'd-none'}>
                    <div className="col-md-6 mb-4 d-flex align-items-center">
                      <div className="form-outline datepicker w-100">
                        <a
                          href="/#"
                          onClick={(e) => {
                            e.preventDefault();
                            loginWithGoogle();
                          }}
                        >
                          Sign In with Google
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className={loginPolicy?.passwordless_login_enabled ? 'row' : 'd-none'}>
                    <div className="col-md-6 mb-4 d-flex align-items-center">
                      <div className="form-outline datepicker w-100">
                        <ProtectedLink to="/signin/sign-in-with-secure-login-link">
                          Sign In with secure login link
                        </ProtectedLink>
                      </div>
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-4 d-flex align-items-center">
                      <div className="form-outline datepicker w-100" />
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-4 d-flex align-items-center">
                      <div className="form-outline datepicker w-100">
                        <ProtectedLink to="/login-policy">Login Policy</ProtectedLink>
                      </div>
                    </div>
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

export default SignInDashboard;
