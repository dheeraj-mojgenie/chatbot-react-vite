import React, { useState } from 'react';

function AuthPopup() {
  const [authOne, setAuthOne] = useState(true);
  const [authTwo, setAuthTwo] = useState(false);
  const [authThree, setAuthThree] = useState(false);
  const [authFour, setAuthFour] = useState(false);

  const optionStyle = {
    border: '1px solid #D9DDE8',
    borderRadius: '6px',
    minHeight: '45px'
  };

  const optionStyleActive = {
    border: '1px solid #D9DDE8',
    borderRadius: '6px',
    background: '#e6e8f6',
    minHeight: '45px'
  };

  const authOneHandler = () => {
    setAuthOne(true);
    setAuthTwo(false);
    setAuthThree(false);
    setAuthFour(false);
  };

  const authTwoHandler = () => {
    setAuthOne(false);
    setAuthTwo(true);
    setAuthThree(false);
    setAuthFour(false);
  };

  const authThreeHandler = () => {
    setAuthOne(false);
    setAuthTwo(false);
    setAuthThree(true);
    setAuthFour(false);
  };

  const authFourHandler = () => {
    setAuthOne(false);
    setAuthTwo(false);
    setAuthThree(false);
    setAuthFour(true);
  };

  return (
    <div className="modal fade" id="auth-modal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
      <div className="modal-dialog mt-65">
        <div className="modal-content border-0 shadow-2">
          <div className="modal-body p-30">
            <div className="d-flex justify-content-between mb-5">
              <div>
                <h4 className="fs-16px fw-500 text-primary m-0">Authenticator App</h4>
                <p className="fs-13px fw-normal text-secondary">Switch your default authentication app.</p>
              </div>
              <div>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
              </div>
            </div>
            <div>
              <ul className="m-0 p-0">
                <li className="d-flex align-items-center justify-content-between px-3 py-2 mb-3 cursor-pointer" style={authOne ? optionStyleActive : optionStyle} onClick={authOneHandler}>
                  <div className="d-flex align-items-center gap-3">
                    <span>
                      <img src="/bot-admin/auth-icon.svg" alt="" />
                    </span>
                    <span>
                      Google Authenticator
                    </span>
                  </div>
                  <div>
                    { authOne ? <img src="/bot-admin/green-tick.svg" alt="" /> : ''}
                  </div>
                </li>
                <li className="d-flex align-items-center justify-content-between px-3 py-2 mb-3 cursor-pointer" style={authTwo ? optionStyleActive : optionStyle} onClick={authTwoHandler}>
                  <div className="d-flex align-items-center gap-3">
                    <span>
                      <img src="/bot-admin/micro-auth-ico.svg" alt="" />
                    </span>
                    <span>
                      Microsoft Authenticator
                    </span>
                  </div>
                  <div>
                    { authTwo ? <img src="/bot-admin/green-tick.svg" alt="" /> : ''}
                  </div>
                </li>
                <li className="d-flex align-items-center justify-content-between px-3 py-2 mb-3 cursor-pointer" style={authThree ? optionStyleActive : optionStyle} onClick={authThreeHandler}>
                  <div className="d-flex align-items-center gap-3">
                    <span>
                      <img src="/bot-admin/authy-icon.svg" alt="" />
                    </span>
                    <span>
                      Authy
                    </span>
                  </div>
                  <div>
                    { authThree ? <img src="/bot-admin/green-tick.svg" alt="" /> : ''}
                  </div>
                </li>
                <li className="d-flex align-items-center justify-content-between px-3 py-2 mb-3 cursor-pointer" style={authFour ? optionStyleActive : optionStyle} onClick={authFourHandler}>
                  <div className="d-flex align-items-center gap-3">
                    <span>
                      <img src="/bot-admin/duo-icon.svg" alt="" />
                    </span>
                    <span>
                      Duo
                    </span>
                  </div>
                  <div>
                    { authFour ? <img src="/bot-admin/green-tick.svg" alt="" /> : ''}
                  </div>
                </li>
              </ul>
            </div>
            <div className="d-flex align-items-center gap-2 mt-5">
              <button id="auth-select" data-bs-dismiss="modal" type="button" className="btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px ">Save</button>
              <button type="button" className="custom-backdrop-close d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-3 py-12px ms-3" data-bs-dismiss="modal">Cancel</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthPopup;
