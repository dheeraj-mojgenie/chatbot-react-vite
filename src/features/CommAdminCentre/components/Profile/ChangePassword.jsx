/* eslint-disable operator-linebreak */
import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';

import Input from '../../../../common/components/forms/Input';
import {
  getFormErrorMessage,
  isFormFieldValid,
  validatePasswordCriterias,
} from '../../../../common/helpers/utils';
import { ChangeProfilePassword } from '../../../../common/api-collection/Auth';

function ChangePassword({ onPasswordUpdate }) {
  const [isUpdating, setIsUpdating] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState();

  const validate = (data) => {
    const errors = {};

    if (!data.currentPassword) {
      errors.currentPassword = 'Current Password is required';
    }
    if (!data.newPassword) {
      errors.newPassword = 'New Password is required';
    }

    if (!data.retypePassword) {
      errors.retypePassword = 'Retype New Password';
    }

    if (data.retypePassword !== data.newPassword) {
      errors.retypePassword = 'Password does not match';
    }
    return errors;
  };

  const formik = useFormik({
    initialValues: {
      currentPassword: '',
      newPassword: '',
      retypePassword: '',
    },
    validate,
    onSubmit: () => {
      setIsUpdating(true);

      if (formik?.values?.newPassword !== formik?.values?.retypePassword) {
        onPasswordUpdate({
          isVisible: true,
          type: 'failed',
          message: 'Password does not match',
        });
      } else {
        ChangeProfilePassword(formik?.values)
          .then(() => {
            onPasswordUpdate({
              isVisible: true,
              type: 'success',
              message: 'Password changed successfully',
            });
          })
          .catch((error) => {
            onPasswordUpdate({
              isVisible: true,
              type: 'failed',
              message: error.response.data.message
                ? error.response.data.message
                : 'Error while changing.',
            });
          })
          .finally(() => {
            setIsUpdating(false);
          });
      }
    },
  });

  useEffect(() => {
    setPasswordStrength(validatePasswordCriterias(formik?.values?.newPassword));
  }, [formik.values]);

  return (
    <div className="accordion accordion-flush bg-ghost-white rounded" id="accordionFlushExample">
      <div className="accordion-item rounded">
        <h2 className="accordion-header" id="flush-headingOne">
          <button
            className="accordion-button collapsed bg-ghost-white rounded"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#flush-collapseOne"
            aria-expanded="false"
            aria-controls="flush-collapseOne"
          >
            <div className="d-flex align-items-center gap-2">
              <div className="rounded bg-white p-2">
                <img src="/svg/icons/auth-gradient.svg" alt="" />
              </div>
              <p className="text-primary fw-medium mb-0">Change Password</p>
            </div>
          </button>
        </h2>
        <div
          id="flush-collapseOne"
          className="accordion-collapse collapse show bg-ghost-white rounded px-4"
          aria-labelledby="flush-headingOne"
          data-bs-parent="#accordionFlushExample"
        >
          <div className="accordion-body p-10px px-md-5 pb-md-5">
            <p className="text-primary">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce porta lectus et
              malesuada semper. Phasellus feugiat pulvinar felis, mollis tincidunt lectus mattis in.
            </p>
            <div className="d-flex flex-column flex-md-row gap-48px">
              <div className="d-flex flex-column col-12 col-md-4">
                <Input
                  label="Current Password"
                  type="password"
                  placeholder="•••••••"
                  id="currentPassword"
                  disabled={false}
                  name="currentPassword"
                  autoComplete="new-password"
                  onChange={formik.handleChange}
                  value={formik?.values?.currentPassword}
                  style={
                    isFormFieldValid(formik, 'currentPassword') ? { border: '1px solid red' } : {}
                  }
                />
                {getFormErrorMessage(formik, 'currentPassword')}

                <Input
                  label="New Password"
                  type="password"
                  placeholder="•••••••"
                  id="newPassword"
                  disabled={false}
                  name="newPassword"
                  autoComplete="new-password"
                  onChange={formik.handleChange}
                  value={formik?.values?.newPassword}
                  style={isFormFieldValid(formik, 'newPassword') ? { border: '1px solid red' } : {}}
                />
                {getFormErrorMessage(formik, 'newPassword')}

                <Input
                  label="Retype New Password"
                  type="password"
                  placeholder="•••••••"
                  id="retypePassword"
                  disabled={false}
                  name="retypePassword"
                  autoComplete="new-password"
                  onChange={formik.handleChange}
                  value={formik?.values?.retypePassword}
                  style={
                    isFormFieldValid(formik, 'retypePassword') ? { border: '1px solid red' } : {}
                  }
                />
                {getFormErrorMessage(formik, 'retypePassword')}
              </div>
              <div className="d-flex flex-column align-self-start align-self-md-end gap-3 col-12 col-md-5">
                <div className="d-flex gap-2 align-items-center">
                  <div>
                    {passwordStrength?.hasMinLength && (
                      <img src="/svg/icons/check-gray.svg" alt="" />
                    )}
                  </div>
                  <p className="text-secondary mb-0">Atleast 8 characters</p>
                </div>
                <div className="d-flex gap-2 align-items-center">
                  <div>
                    {passwordStrength?.hasUppercase && (
                      <img src="/svg/icons/check-gray.svg" alt="" />
                    )}{' '}
                  </div>
                  <p className="text-secondary mb-0">Include at least one uppercase letter</p>
                </div>
                <div className="d-flex gap-2 align-items-center">
                  <div>
                    {passwordStrength?.hasNumber && <img src="/svg/icons/check-gray.svg" alt="" />}{' '}
                  </div>
                  <p className="text-secondary mb-0">Include at least one number</p>
                </div>
                <div className="d-flex gap-2 align-items-center">
                  <div>
                    {passwordStrength?.hasSpecialChar && (
                      <img src="/svg/icons/check-gray.svg" alt="" />
                    )}{' '}
                  </div>
                  <p className="text-secondary mb-0">Include special character (!@#$%&*)</p>
                </div>
              </div>
            </div>
            <div className="d-flex gap-3 mt-3">
              <button
                type="button"
                className="btn btn-black fw-medium fs-14px px-4"
                onClick={(e) => {
                  e.preventDefault();
                  formik.handleSubmit();
                }}
                disabled={
                  isUpdating ||
                  !(
                    passwordStrength?.hasMinLength &&
                    passwordStrength?.hasUppercase &&
                    passwordStrength?.hasNumber &&
                    passwordStrength?.hasSpecialChar
                  )
                }
              >
                {isUpdating ? 'Saving ...' : 'Save'}
              </button>
              <button
                className="btn btn-outline-black border fw-medium fs-14px px-4"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#flush-collapseOne"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChangePassword;
