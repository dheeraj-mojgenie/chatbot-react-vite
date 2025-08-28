import React from 'react';
import '../../../styles/scss/pages/login/free-trial.scss';
import { useFormik } from 'formik';
import { getFormErrorMessage, isFormFieldValid } from '../../../common/helpers/utils';

function CommVoiceFreeTrail({ background, setLoader }) {
  const validate = (data) => {
    const errors = {};

    if (!data.url) {
      errors.url = 'URL is required';
    } else {
      const urlRegex = /^(http(s)?:\/\/)?([\w-]+\.)+[\w-]+(\/[\w-./?%&=]*)?(?:(?!\.com).)*$/i;
      const protocolRegex = /^(http|https):\/\//i;
      if (urlRegex.test(data.url) || !protocolRegex.test(data.url)) {
        errors.url = 'Invalid URL';
      }
    }
    return errors;
  };

  const formik = useFormik({
    initialValues: {
      url: '',
    },
    validate,
    onSubmit: () => {
      setLoader(true);
    },
  });

  const lableSpan = {
    position: 'absolute',
    right: '11px',
    top: ' 50%',
    transform: 'translateY(-50%)',
  };

  const roundBorderStyleError = {
    border: '1px solid red',
  };

  return (
    <div className="h-100 free-trial-right-outer">
      <div className="h-100">
        <div className="col-md-12 col-lg-10 mx-auto my-auto free-trial-right-inner">
          <div className="d-flex align-items-lg-center min-vh-100 py-5 free-trial-right-inner-inner">
            {/* section starts */}
            <div className="section-one w-100 px-sm-5 px-3 px-lg-0 ">
              {background === 'comm-chat' && (
                <div className="d-flex align-items-center gap-3 mb-5 d-lg-none">
                  <div>
                    <img src="/assets/sign-up-comm-chat.svg" alt="" style={{ maxWidth: '35px' }} />
                  </div>
                  <h3 className="mb-0 fs-16px fw-500 text-primary">Comm Chat</h3>
                </div>
              )}
              <p className="fs-20px text-primary mt-0 mb-3">Hey, Steven paul</p>
              <h3 className="fs-24px fw-500 mb-4 text-primary">
                Get started with your 15 days free trial.
              </h3>
              <p className="m-0 fs-13px text-primary">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis fringilla justo et
                consectetur pellentesque. Suspendisse sit amet odio luctus.
              </p>
              {background === 'comm-chat' && (
                <div>
                  <div className="bg-titan-water p-4 rounded-3 mt-5">
                    <div className="d-flex align-items-start gap-3">
                      <div>
                        <img src="/assets/free-trial-blue-Info.svg" alt="" />
                      </div>
                      <div>
                        <p className="text-primary fs-13px m-0">
                          Selected Product(Comm Chat) is already exist with the account{' '}
                          <b>abcinternational.comm.com.</b>
                        </p>
                        <p className="text-primary fs-13px m-0">
                          Please provide a new account for Comm Chat
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-5">
                    <p className="fs-13px fw-500 mt-0 mb-4">Comm Chat account</p>
                    <div className="position-relative custom-input-label">
                      <div className="gs-form-control">
                        <input
                          required
                          type="text"
                          name="url"
                          onChange={formik.handleChange}
                          value={formik.values.url}
                        />
                        <label>Account URL</label>
                        <div
                          className="border-around"
                          style={isFormFieldValid(formik, 'url') ? roundBorderStyleError : {}}
                        />
                        {getFormErrorMessage(formik, 'url')}
                      </div>
                      <span className="fw-bold color-contrast-blue" style={lableSpan}>
                        .com
                      </span>
                    </div>
                  </div>
                </div>
              )}
              <div className="mt-5 mb-5">
                <a
                  href="#/"
                  className="btn bg-black d-inline-block align-items-center justify-content-center text-white px-5 py-12px mob-btn"
                  onClick={() => {
                    formik.handleSubmit();
                  }}
                >
                  Start your free trial
                </a>
              </div>
              <p>
                By clicking I accept the gsoftcomm{' '}
                <a
                  href="/#"
                  className="color-blue-active fw-500"
                  onClick={(e) => e.preventDefault()}
                >
                  Terms of Service
                </a>{' '}
                and{' '}
                <a
                  href="/#"
                  className="color-blue-active fw-500"
                  onClick={(e) => e.preventDefault()}
                >
                  Privacy Policy
                </a>
                .
              </p>
            </div>
            {/* section ends  */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CommVoiceFreeTrail;
