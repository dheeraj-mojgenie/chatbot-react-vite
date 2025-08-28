import React from 'react';

function EmailOTPVerification({
  isLoading = false,
  userEmail = '',
  inputs = [],
  handleValue,
  onSubmit,
  isDisabled = true,
  handleResendOTP,
}) {
  return (
    <div className="col-10 col-lg-5 h-100 mx-auto pt-5 login-outer">
      <div className="d-flex align-items-center col-12 gap-3 pb-4 mb-2 mt-2 d-block d-lg-none">
        <img alt="" className="mobile-logo" src="/assets/sign-up-comm-chat.svg" />
        <p className="text-primary fw-bolder my-3 fs-18px">Comm Chat</p>
      </div>
      <div id="emailVerification" className="m-auto pt-0 pt-lg-5">
        <p className="text-primary fs-20px fw-semibold mb-3">Email Verification</p>
        <p className="text-secondary fs-13px mb-4">
          We have send an OTP to your email <span className="fw-semibold"> {userEmail} </span> to
          verify your email address and activate your account. The OTP will expire in{' '}
          <span className="fw-semibold">24 </span>
          hours.
        </p>
        <p className="text-primary fw-semibold">Enter OTP</p>
        <div className="d-flex gap-3">
          <input
            type="text"
            maxLength="1"
            value={inputs[0]}
            name="digitOne"
            onChange={(e) => handleValue(e.target.value, 0)}
            className="text-center form-control w-45px h-45px bg-white authInput"
            id="otpInput1"
          />
          <input
            type="text"
            maxLength="1"
            value={inputs[1]}
            name="digitTwo"
            onChange={(e) => handleValue(e.target.value, 1)}
            className="text-center form-control w-45px h-45px bg-white authInput"
            id="otpInput2"
          />
          <input
            type="text"
            maxLength="1"
            value={inputs[2]}
            name="digitThree"
            onChange={(e) => handleValue(e.target.value, 2)}
            className="text-center form-control w-45px h-45px bg-white authInput"
            id="otpInput3"
          />
          <input
            type="text"
            maxLength="1"
            value={inputs[3]}
            name="digitFour"
            onChange={(e) => handleValue(e.target.value, 3)}
            className="text-center form-control w-45px h-45px bg-white authInput"
            id="otpInput4"
          />
        </div>
        <div className="mt-5">
          {!isLoading ? (
            <button
              id="verifyBtn"
              type="button"
              className="login-btn btn bg-black d-flex align-items-center justify-content-center text-white px-5 py-12px"
              onClick={() => onSubmit()}
              disabled={isDisabled}
            >
              Verify
            </button>
          ) : (
            <div
              id="signUpLoader"
              className="d-flex justify-content-center justify-content-md-start"
            >
              <img className="sign-loader" src="/svg/icons/sign-up-loading.svg" alt="" />
            </div>
          )}
        </div>
        <div className="mt-5">
          <p className="text-primary">
            Having any issue with OTP ? Please{' '}
            <a
              href="/#"
              className="fw-medium blue-active"
              onClick={(e) => {
                e.preventDefault();
                handleResendOTP();
              }}
            >
              Click here
            </a>{' '}
            to Resend.
          </p>
        </div>
      </div>
    </div>
  );
}

export default EmailOTPVerification;
