import React, { useState } from 'react';
import ButtonWhiteModalCancel from '../../ChatWidget/components/ButtonWhiteModalCancel';
import Input from '../../../common/components/forms/Input';

function CarrierCredentials({ show, carrierName, userName, password, setShow }) {
  const [showCarrierCredentials, setShowCarrierCredentials] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleClose = () => {
    setShow(false);
    setShowCarrierCredentials(false);
  };

  return (
    <>
      <div
        className="modal"
        tabIndex="-1"
        id="carrierCredentials"
        style={show ? { display: 'block' } : {}}
      >
        <div className="modal-dialog">
          <div className="modal-content p-4">
            <div className="modal-header border-0 pb-0">
              <div className="d-flex flex-column">
                <h4 className="modal-title text-dark fw-medium fs-15px">Carrier Credentials</h4>
                <p className="text-secondary mb-0">{carrierName}</p>
              </div>
              <a
                href="#/"
                type="button"
                className="btn-close"
                onClick={(e) => {
                  e.preventDefault();
                  handleClose();
                }}
              />
            </div>
            <div className="modal-body pt-1">
              <div className={showCarrierCredentials ? 'd-none' : 'reacptcha-content'}>
                <p className="mb-2 mt-3">For access the API you have to confirm below</p>
                <div className="d-flex reacatcha-wrap align-items-center justify-content-between rounded p-3">
                  <div>
                    <div className="check-box captcha-check">
                      <input
                        type="checkbox"
                        id="recaptcha"
                        onClick={() => {
                          setShowCarrierCredentials(!showCarrierCredentials);
                        }}
                        checked={showCarrierCredentials || false}
                        onChange={() => {}}
                      />
                      <label className="text-primary mb-0" htmlFor="recaptcha">
                        I am not a robot
                      </label>
                    </div>
                  </div>
                  <div>
                    <img src="/assets/recaptcha.svg" alt="" />
                  </div>
                </div>
              </div>
              <div className={showCarrierCredentials ? 'creditials' : 'd-none'}>
                <p className="mt-4 mb-3">Credentials unlocked</p>
                <form action="">
                  <Input
                    label="Username"
                    id="userName"
                    value={userName || ''}
                    type="text"
                    className="bg-input-gray"
                    autoComplete="username"
                    onChange={() => {}}
                  />
                  <div className="form-group form-custom-group mt-3">
                    <label className="mt-2 mb-1" htmlFor="confirmPassword1">
                      Password
                    </label>
                    <div className="input-group mb-3">
                      <input
                        className="form-control bg-input-gray border-end-0"
                        id="confirmPassword1"
                        type={isPasswordVisible ? 'text' : 'password'}
                        value={password || ''}
                        name="password"
                        onChange={() => {}}
                        autoComplete="new-password"
                      />
                      <span className="input-group-text bg-input-gray confirm-password-showhide">
                        <i
                          className={
                            isPasswordVisible
                              ? 'fa trigger-password pwd-toggle fa-eye'
                              : 'fa fa-eye-slash trigger-password pwd-toggle'
                          }
                          aria-hidden="true"
                          onClick={() => {
                            setIsPasswordVisible(!isPasswordVisible);
                          }}
                          style={{ width: '18px' }}
                        />
                      </span>
                    </div>
                  </div>
                </form>
              </div>
            </div>
            <div className="modal-footer border-top-0 justify-content-start">
              <ButtonWhiteModalCancel
                text="Close"
                onCancel={() => {
                  handleClose();
                }}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="offcanvas-backdrop fade show" style={show ? {} : { display: 'none' }} />
    </>
  );
}

export default CarrierCredentials;
