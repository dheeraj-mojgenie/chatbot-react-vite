/* eslint-disable operator-linebreak */
import React, { useEffect, useRef, useState } from 'react';
import { useFormik } from 'formik';

import {
  Disable2FAForUser,
  Enable2FAForUser,
  Verify2FAForUser,
} from '../../../../common/api-collection/Auth';
import {
  getFormErrorMessage,
  handleKeyPressForNumber,
  isFormFieldValid,
} from '../../../../common/helpers/utils';
import '../../../../styles/formvalidation.css';
import Input from '../../../../common/components/forms/Input';
import CommonModal from '../../../../common/components/modals/CommonModal';
import ToastSuccess from '../../../../common/components/toast/ToastSucess';
import ToastError from '../../../../common/components/toast/ToastError';

function TwoFactorAuth({ userProfileData, onVerify }) {
  const [isVerifying, setIsVerifying] = useState(false);
  const [isDisabling, setIsDisabling] = useState(false);

  const checkRef = useRef(null);
  const imgRef = useRef(null);

  const [twoFactorAuthenticationEnabled, setTwoFactorAuthenticationEnabled] = useState(false);

  const [qrCodeUrl, setQrCodeUrl] = useState('');

  const [modal, setModal] = useState({
    isVisible: false,
    type: 'disable',
  });

  const [toastAction, setToastAction] = useState({
    isVisible: false,
    type: '',
    message: '',
  });

  const validate = (data) => {
    const errors = {};

    if (!data.otp) {
      errors.otp = 'otp is required';
    }

    return errors;
  };

  const formik = useFormik({
    initialValues: {
      otp: '',
    },
    validate,
    onSubmit: () => {
      setIsVerifying(true);

      Verify2FAForUser(formik.values.otp)
        .then(() => {
          onVerify({
            isVisible: true,
            type: 'success',
            message: 'verified successfully',
          });
          formik.resetForm();
        })
        .catch((error) => {
          onVerify({
            isVisible: true,
            type: 'failed',
            message: error?.response?.data?.message
              ? error?.response?.data?.message
              : 'Error while verifying',
          });
        })
        .finally(() => {
          setIsVerifying(false);
        });
    },
  });

  const handleDisable2FAForUser = () => {
    setIsDisabling(true);
    Disable2FAForUser()
      ?.then(() => {
        setTwoFactorAuthenticationEnabled(false);
        setQrCodeUrl('');
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'Two Factor Authentication DISABLED successfully!',
        });
      })
      ?.catch((error) => {
        setToastAction({
          isVisible: true,
          type: 'failed',
          message: error?.response?.data?.message
            ? error?.response?.data?.message
            : 'Error while Disabling Two Factor Authentication!',
        });
      })
      ?.finally(() => {
        setIsDisabling(false);
        setModal({ isVisible: false });
      });
  };

  const handleEnable2FAForUser = () => {
    Enable2FAForUser()
      .then((response) => {
        setTwoFactorAuthenticationEnabled(true);
        setQrCodeUrl(response['2fa_setup_qr_code_url']);
      })
      .catch(() => {})
      .finally(() => {
        setModal({ isVisible: false });
      });
  };

  useEffect(() => {
    if (userProfileData) {
      setTwoFactorAuthenticationEnabled(
        userProfileData?.data?.attributes?.is_2fa_enabled_under_user
      );
      setQrCodeUrl(userProfileData?.data?.attributes['2fa_setup_qr_code_url']);
    }
  }, [userProfileData]);

  return (
    <>
      <div className="bg-ghost-white rounded d-flex gap-1 px-3 pt-3 pb-40px mb-3">
        <div className="rounded-bg-white p-2">
          <img src="/svg/icons/lock-gradient.svg" alt="" />
        </div>
        <div className="d-flex flex-column">
          <div className="d-flex gap-3 mb-3">
            <p className="text-primary fw-medium mb-0">Two Factor Authentication</p>
            <div className="text-dark-bronze align-middle bg-yellow-bisque rounded fs-10px py-1 px-2 fw-semibold">
              {twoFactorAuthenticationEnabled ? 'ENABLED' : 'DISABLED'}
            </div>
          </div>
          <p className="text-primary mb-4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce porta lectus et malesuada
            semper. Phasellus feugiat pulvinar felis, mollis tincidunt lectus mattis in.
          </p>
          <div className="d-flex flex-column flex-md-row gap-4">
            <div className="d-flex gap-1 form-switch px-0 me-5">
              <label className="text-primary mb-0">Enable</label>
              <input
                ref={checkRef}
                className="form-check-input ms-0"
                type="checkbox"
                role="switch"
                id="flexSwitchCheckDefault"
                checked={twoFactorAuthenticationEnabled}
                onChange={() => {}}
                onClick={() => {
                  if (twoFactorAuthenticationEnabled) {
                    setModal({
                      isVisible: true,
                      type: 'disable',
                    });
                  } else {
                    setModal({
                      isVisible: true,
                      type: 'enable',
                    });
                  }
                }}
              />
            </div>
            <img
              title="click on the image"
              ref={imgRef}
              style={{ display: twoFactorAuthenticationEnabled ? '' : 'none' }}
              className="col-4 col-md-2"
              src={qrCodeUrl || ''}
              alt=""
            />
            <div
              className=" flex-column"
              style={{ display: twoFactorAuthenticationEnabled ? 'flex' : 'none' }}
            >
              <p className="text-primary mb-4">
                Scan this QR code using any authenticator app installed in your mobile. And Enter
                the 6 digit code below
              </p>
              <div className="d-flex flex-column flex-md-row gap-4">
                <Input
                  label="Verification code"
                  placeholder="X X X X X X"
                  type="text"
                  disabled={false}
                  id=""
                  name="otp"
                  onChange={formik.handleChange}
                  value={formik?.values?.otp}
                  style={isFormFieldValid(formik, 'otp') ? { border: '1px solid red' } : {}}
                  onKeyPress={handleKeyPressForNumber}
                />

                <button
                  type="button"
                  className="btn btn-black align-self-end ws-nowrap fw-semibold w-100 w-md-auto h-38px"
                  onClick={() => {
                    formik.handleSubmit();
                  }}
                  disabled={isVerifying}
                >
                  {isVerifying ? 'isVerifying' : 'Verify and Proceed'}
                </button>
              </div>
              {getFormErrorMessage(formik, 'otp')}
            </div>
          </div>
        </div>
      </div>

      {toastAction.type === 'success' ? (
        <ToastSuccess
          id="RenameWidgetMsg"
          onClose={() => {
            setToastAction({ isVisible: false, message: '' });
          }}
          showToast={toastAction?.isVisible}
        >
          <span>{toastAction?.message}</span>
        </ToastSuccess>
      ) : (
        <ToastError
          id="RenameWidgetMsg"
          onClose={() => {
            setToastAction({ isVisible: false, message: '' });
          }}
          showToast={toastAction?.isVisible}
          isSuccess={false}
        >
          <span>{toastAction?.message}</span>
        </ToastError>
      )}

      <CommonModal
        isVisible={modal?.isVisible}
        title="Change User state"
        actionType={modal?.type}
        text=" the Two Factor Authentication."
        label={`To confirm this action please type “${modal?.type}”`}
        btnLabel={modal?.type}
        onClose={() => {
          setModal({
            id: '',
            isVisible: false,
            type: '',
          });
        }}
        actionKey={modal?.type}
        isProcessing={isDisabling}
        handleAction={() => {
          if (modal?.type === 'disable') {
            handleDisable2FAForUser();
          } else if (modal?.type === 'enable') {
            handleEnable2FAForUser();
          }
        }}
      />
    </>
  );
}

export default TwoFactorAuth;
