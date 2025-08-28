import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useFormik } from 'formik';
import '../../../../styles/formvalidation.css';
import Input from '../../../../common/components/forms/Input';
import ToastError from '../../../../common/components/toast/ToastError';
import ToastSuccess from '../../../../common/components/toast/ToastSucess';
import { getFormErrorMessage, isFormFieldValid } from '../../../../common/helpers/utils';
import MomentaryFileUpload from '../../../../common/api-collection/Common/MomentaryFileUpload';
import { UpdateLoginPolicy } from '../../../../common/api-collection/TenantAdmin/LoginPolicies';

function EditPolicy({ loginPolicyDetails }) {
  const params = useParams();
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [imageSrc, setImageSrc] = useState(null);
  const [toastAction, setToastAction] = useState({
    isVisible: false,
    type: '',
    message: '',
  });

  const validate = (data) => {
    const errors = {};
    if (!data.policyName) {
      errors.policyName = 'policy name is required';
    }
    return errors;
  };

  const formik = useFormik({
    initialValues: {
      policyName: '',
      isEnabled: false,
      isAppliedImmediately: false,
      normalLoginEnabled: false,
      googleLoginEnabled: false,
      passwordlessLoginEnabled: false,
      twoFactorAuthenticationEnabled: false,
      media: '',
    },
    validate,
    onSubmit: () => {
      setLoading(true);
      UpdateLoginPolicy(params?.id, formik?.values)
        ?.then(() => {
          setToastAction({
            isVisible: true,
            type: 'success',
            message: 'Custom Policy has been Saved successfully!',
          });
        })
        .catch((error) => {
          setToastAction({
            isVisible: true,
            type: 'failed',
            message: error?.response?.data?.message
              ? error?.response?.data?.message
              : 'Error while Saving policy!',
          });
        })
        .finally(() => {
          setLoading(false);
        });
    },
  });

  const handleFileInputChange = (event) => {
    const file = event.target.files[0];
    const formData = new FormData();
    formData.append('upload_file', event.target.files[0]);
    MomentaryFileUpload(formData).then((response) => {
      formik.setFieldValue('media', response?.data?.data?.attributes?.storage_name);
    });
    const reader = new FileReader();
    reader.onload = (e) => {
      const imageSr = e.target.result;
      setImageSrc(imageSr);
    };
    reader.readAsDataURL(file);
  };

  function open() {
    inputRef.current.click();
  }

  useEffect(() => {
    if (loginPolicyDetails) {
      const attributes = loginPolicyDetails?.data?.attributes;
      setImageSrc(attributes?.media_url);

      formik.setFieldValue('policyName', attributes?.name);
      formik.setFieldValue('isEnabled', attributes?.is_enabled);
      formik.setFieldValue('isAppliedImmediately', attributes?.is_applied_immediately);
      formik.setFieldValue('normalLoginEnabled', attributes?.normal_login_enabled);
      formik.setFieldValue('googleLoginEnabled', attributes?.google_login_enabled);
      formik.setFieldValue('passwordlessLoginEnabled', attributes?.passwordless_login_enabled);
      formik.setFieldValue(
        'twoFactorAuthenticationEnabled',
        attributes?.two_factor_authentication_enabled
      );
    }
  }, [loginPolicyDetails]);

  return (
    <>
      <div className="d-flex gap-4">
        <Link className="d-none d-md-block" to="/comm-admin-centre/manage-policy">
          <img width="30" height="30" src="/svg/icons/arrow-back.svg" alt="" />
        </Link>
        <div className="w-100">
          <div className="d-flex gap-3 align-items-center mb-3 mb-md-0">
            <Link to="/comm-admin-centre/security-settings" className="d-block d-md-none">
              <img src="/svg/icons/arrow-backward.svg" alt="" />
            </Link>
            <p className="text-primary fw-medium fs-16px mb-0 mb-lg-3">Edit custom policy</p>
          </div>
          <p className="text-secondary fw-400 fs-13px md-5 mb-md-45px">
            Modify custom login policies for your accounts
          </p>
          <div className="d-flex flex-column flex-md-row row">
            <div className="col-md-2 flex-row flex-md-column justify-content-center justify-content-md-start align-items-center align-items-md-start d-flex gap-3 gap-md-30px mb-4 mb-md-0">
              <div className="d-flex align-items-center gap-3">
                <div>
                  <div className="bg-blue-active fw-bolder text-white h-22px w-22px rounded-circle d-flex align-items-center justify-content-center">
                    1
                  </div>
                </div>
                <p className="text-primary fs-13px fw-semibold mb-0">Policy Info</p>
              </div>
              <div className="d-block d-md-none">
                <img src="/svg/icons/gray-line.svg" alt="" />
              </div>
              <div className="d-flex align-items-center gap-3">
                <div>
                  <div className="bg-gray-blue fw-bolder text-white h-22px w-22px rounded-circle d-flex align-items-center justify-content-center">
                    2
                  </div>
                </div>
                <p className="text-primary fs-13px fw-400 mb-0">Login method</p>
              </div>
            </div>
            <div className="col-12 col-md-8 d-flex flex-column gap-3">
              <div className="bg-white shadow-6 rounded py-md-5 py-4 px-4 px-md-5">
                <p className="text-primary fw-medium fs-15px mb-2">Policy Info</p>
                <p className="text-secondary fw-normal fs-14px mb-40px">
                  Provide policy basic details
                </p>
                <div className="d-flex mb-26px">
                  <div
                    onClick={() => {
                      open();
                    }}
                  >
                    <img
                      width="66"
                      height="66"
                      src={imageSrc || '/svg/icons/camera-square.svg'}
                      alt=""
                    />
                    <input
                      ref={inputRef}
                      onChange={(e) => handleFileInputChange(e)}
                      style={{ display: 'none' }}
                      type="file"
                      accept="image/*"
                    />
                  </div>
                  <div className="p-3">
                    <p className="text-primary fw-medium fs-13px mb-1">Policy image</p>
                    <p className="text-secondary fw-normal fs-12px mb-0">
                      Upload image resolution 100X100 and 1:1 aspect ratio (Formats: jpg, png, bmp)
                    </p>
                  </div>
                </div>
                <Input
                  label="Policy name*"
                  id="policyName"
                  type="text"
                  placeholder="Custom Policy 02"
                  disabled={false}
                  name="policyName"
                  onChange={formik.handleChange}
                  value={formik?.values?.policyName}
                  style={isFormFieldValid(formik, 'policyName') ? { border: '1px solid red' } : {}}
                  readOnly={loginPolicyDetails?.data?.attributes?.is_default}
                />
                {getFormErrorMessage(formik, 'policyName')}
              </div>
              <div className="bg-white shadow-6 rounded p-md-3 p-5">
                <p className="text-primary fs-14px fw-medium mb-0">Login method</p>

                <p className="text-secondary fs-14px mb-4">
                  Configure default login methods to be applied to all accounts in the organization.
                </p>
                <div className="d-flex flex-column flex-md-row gap-3 mb-30px w-100 w-md-auto">
                  <div className="bg-ghost-white rounded p-4 col">
                    <div className="d-flex justify-content-between mb-3">
                      <img src="/svg/icons/admin-logo.svg" alt="" />
                      <div className="form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="checkboxNoLabel"
                          checked={formik?.values?.normalLoginEnabled}
                          onClick={() => {
                            formik.setFieldValue(
                              'normalLoginEnabled',
                              !formik?.values?.normalLoginEnabled
                            );
                          }}
                          onChange={() => {}}
                        />
                      </div>
                    </div>
                    <p className="text-primary fw-medium mb-2">Comm login</p>
                    <p className="text-secondary mb-3">Login with users gsoftcomm account</p>
                    <div className="d-flex justify-content-between">
                      <div className="d-flex flex-column">
                        <p className="text-secondary mb-2">Password policy</p>
                        <p className="text-blue-badge mb-4">Low</p>
                        <Link to="/" className="text-blue-active text-decoration-none">
                          Manage policy
                        </Link>
                      </div>
                      <div className="d-flex flex-column">
                        <p className="text-secondary mb-2 mt-2">2FA Policy</p>
                        <div className="bg-yellow-bisque rounded text-yellow-600 fw-semibold fs-9px py-1 px-2">
                          {formik?.values?.twoFactorAuthenticationEnabled ? 'ENABLED' : 'DISABLED'}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-ghost-white d-flex flex-column rounded p-4 col">
                    <div className="d-flex justify-content-between mb-3">
                      <img src="/svg/logos/google-g.svg" width="26" height="26" alt="" />
                      <div className="form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="checkboxNoLabel"
                          checked={formik?.values?.googleLoginEnabled}
                          onClick={() => {
                            formik.setFieldValue(
                              'googleLoginEnabled',
                              !formik?.values?.googleLoginEnabled
                            );
                          }}
                          onChange={() => {}}
                        />
                      </div>
                    </div>
                    <p className="text-primary fw-medium mb-2">Google login</p>
                    <p className="text-secondary mb-3">
                      Login with users google account Google login enabled
                    </p>
                    <Link to="/" className="text-blue-active text-decoration-none mt-auto">
                      Manage policy
                    </Link>
                  </div>
                  <div className="bg-ghost-white d-flex flex-column rounded p-4 col-md">
                    <div className="d-flex justify-content-between mb-3">
                      <img src="/svg/icons/lock-open-gradient.svg" width="26" height="26" alt="" />
                      <div className="form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="checkboxNoLabel"
                          checked={formik?.values?.passwordlessLoginEnabled}
                          onClick={() => {
                            formik.setFieldValue(
                              'passwordlessLoginEnabled',
                              !formik?.values?.passwordlessLoginEnabled
                            );
                          }}
                          onChange={() => {}}
                        />
                      </div>
                    </div>
                    <p className="text-primary fw-medium mb-2">Passwordless login</p>
                    <p className="text-secondary mb-3">Login with an email link shared</p>
                  </div>
                </div>
                <div className="bg-white shadow-6 rounded py-3 py-md-4 px-3 px-md-4">
                  <p className="text-primary fw-medium fs-14px mb-4">
                    How the custom policy apply to the accounts
                  </p>
                  <div className="d-flex flex-column flex-md-row gap-3 w-100">
                    <label
                      className="d-flex gap-3 form-check-label border border-2 border-border-gray rounded p-3 w-100 w-md-50"
                      htmlFor="onNextLogin"
                    >
                      <div>
                        <input
                          id="onNextLogin"
                          className="p-0 form-check- h-18px w-18px"
                          type="radio"
                          name="customPolicyApply"
                          checked={formik?.values?.isAppliedImmediately === false}
                          onClick={() => {
                            formik.setFieldValue('isAppliedImmediately', false);
                          }}
                          onChange={() => {}}
                        />
                      </div>
                      <div>
                        <p className="text-primary fw-medium fs-13px mb-1">On next login</p>
                        <p className="text-primary fs-12px mb-0">
                          New login policy will be applied to the users and will be applied to the
                          accounts on next login.
                        </p>
                      </div>
                    </label>
                    <label
                      className="d-flex gap-3 form-check-label border border-2 border-border-gray rounded p-3 w-100 w-md-50"
                      htmlFor="immediately"
                    >
                      <div>
                        <input
                          id="immediately"
                          className="p-0 form-check- h-18px w-18px"
                          type="radio"
                          name="customPolicyApply"
                          checked={formik?.values?.isAppliedImmediately === true}
                          onClick={() => {
                            formik.setFieldValue('isAppliedImmediately', true);
                          }}
                          onChange={() => {}}
                        />
                      </div>
                      <div>
                        <p className="text-primary fw-medium fs-13px mb-1">Immediately</p>
                        <p className="text-primary fs-12px mb-0">
                          New login policy will be applied to the users immediately after the
                          creation. All the logged in accounts will be forcefully logged out
                        </p>
                      </div>
                    </label>
                  </div>
                </div>
              </div>
              <div className="d-flex gap-3 mt-3">
                <button
                  type="button"
                  className="btn btn-black fw-medium fs-14px"
                  onClick={(e) => {
                    e.preventDefault();
                    formik.handleSubmit();
                  }}
                  disabled={loading}
                >
                  {loading ? 'Saving ...' : 'Save Policy'}
                </button>
                <Link
                  to="/comm-admin-centre/manage-policy"
                  className="btn btn-outline-black border fw-medium fs-14px px-4"
                >
                  Back
                </Link>
                <button
                  type="button"
                  data-bs-dismiss="modal"
                  className="btn btn-outline-black border fw-medium fs-14px px-4"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {toastAction.type === 'success' ? (
        <ToastSuccess
          id="RenameWidgetMsg"
          onClose={() => {
            setToastAction({ isVisible: false, message: '' });
            navigate('/comm-admin-centre/manage-policy');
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
    </>
  );
}
export default EditPolicy;
