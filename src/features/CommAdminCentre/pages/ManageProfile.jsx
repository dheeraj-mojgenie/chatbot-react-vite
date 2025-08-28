/* eslint-disable max-lines */
import React, { useEffect, useRef, useState } from 'react';
import { useFormik } from 'formik';
import { Link, useNavigate } from 'react-router-dom';

import PhoneNumber from '../components/common/PhoneNumber';
import TwoFactorAuth from '../components/Profile/TwoFactorAuth';
import ChangePassword from '../components/Profile/ChangePassword';
import CommAdminCentre from '../components/layout/CommAdminCentre';
import {
  convertE164ToCountryCodeAndNumber,
  getFormErrorMessage,
  isFormFieldValid,
  scrollToTop,
} from '../../../common/helpers/utils';
import Input from '../../../common/components/forms/Input';
import '../../../styles/formvalidation.css';
import FileInput from '../components/common/FileInput';
import {
  GetUserProfile,
  UpdateUserProfile,
} from '../../../common/api-collection/TenantUser/Profile';
import ToastSuccess from '../../../common/components/toast/ToastSucess';
import ToastError from '../../../common/components/toast/ToastError';
import GetTimezones from '../../../common/api-collection/Common/Timezones';
import GetLanguages from '../../../common/api-collection/Common/Languages';

function ManageProfile() {
  const targetDivRef = useRef(null);
  const navigate = useNavigate();

  const [toastAction, setToastAction] = useState({
    isVisible: false,
    type: '',
    message: '',
  });

  const [isProfileUpdating, setIsProfileUpdating] = useState(false);
  const [userProfileData, setUSerProfileData] = useState();
  const [organizationProfilPhotoPath, setOrganizationProfilProfilePhotoPath] = useState('');
  const [timezones, setTimezones] = useState([]);
  const [languages, setLanguages] = useState([]);
  const [selectedTimezone, setSelectedTimezone] = useState('');
  const [selectedLanguageId, setSelectedLanguageId] = useState('');
  const [phoneNumberDetails, setPhoneNumberDetails] = useState();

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
      errors.phone = 'phone number is required';
    }
    scrollToTop(errors, targetDivRef);

    return errors;
  };

  const formik = useFormik({
    initialValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      countryCode: '',
    },
    validate,
    onSubmit: () => {
      setIsProfileUpdating(true);
      const data = {
        type: 'users',
        attributes: {
          first_name: formik?.values?.firstName,
          last_name: formik?.values?.lastName,
          email: formik?.values?.email,
          phone: `${formik?.values?.countryCode}${formik?.values?.phone}`,
          ...(organizationProfilPhotoPath && { profile_photo: organizationProfilPhotoPath }),
          timezone: selectedTimezone,
          language_id: selectedLanguageId,
        },
      };
      UpdateUserProfile(data)
        .then(() => {
          setToastAction({
            isVisible: true,
            type: 'success',
            message: 'Profile details saved successfully!',
          });
        })
        .catch((error) => {
          setToastAction({
            isVisible: true,
            type: 'failed',
            message: error?.response?.data?.message
              ? error?.response?.data?.message
              : 'Error while updating Profile details!',
          });
        })
        .finally(() => {
          setIsProfileUpdating(false);
        });
    },
  });

  useEffect(() => {
    GetUserProfile()
      .then((response) => {
        setUSerProfileData(response);
      })
      .catch(() => {});

    GetTimezones().then((response) => {
      setTimezones(response.data.timezones);
    });

    GetLanguages().then((response) => {
      setLanguages(response.data);
    });
  }, []);

  useEffect(() => {
    if (userProfileData) {
      setPhoneNumberDetails(
        convertE164ToCountryCodeAndNumber(String(userProfileData?.data?.attributes?.phone))
      );
      setSelectedTimezone(userProfileData?.data?.attributes?.timezone);
      setSelectedLanguageId(userProfileData?.data?.attributes?.language_id);
      formik.setFieldValue('firstName', userProfileData?.data?.attributes?.first_name);
      formik.setFieldValue('lastName', userProfileData?.data?.attributes?.last_name);
      formik.setFieldValue('email', userProfileData?.data?.attributes?.email);
    }
  }, [userProfileData]);

  useEffect(() => {
    formik.setFieldValue('phone', phoneNumberDetails?.number);
    formik.setFieldValue('countryCode', phoneNumberDetails?.countryCode);
  }, [phoneNumberDetails]);

  return (
    <>
      <CommAdminCentre>
        <div id="tabsItem" className="scrollbox w-100">
          <div className="scrollbox-content w-100 d-lg-flex flex-column gap-3 h-100">
            <div
              className="bg-white rounded shadow-7 p-10px pt-md-28px pb-md-20px ps-md-23px pe-md-25px"
              ref={targetDivRef}
            >
              <nav
                className="mb-2"
                style={{ '--bs-breadcrumb-divider': 'url(/svg/icons/arrow-forward.svg)' }}
                aria-label="breadcrumb"
              >
                <ol className="breadcrumb fs-16px fw-normal mb-0">
                  <li className="breadcrumb-item">
                    <Link to="/comm-admin-centre/">Profile</Link>
                  </li>
                  <li className="breadcrumb-item fw-medium text-primary active" aria-current="page">
                    Manage Profile
                  </li>
                </ol>
              </nav>
              <p className="fs-14px text-secondary mb-22px">
                You can view and customize your organization branding
              </p>
              <div className="shadow-6 rounded d-flex align-items-center gap-3 bg-white px-20px py-16px mb-4">
                <img src="/svg/icons/shield-gradient.svg" alt="" />
                <div className="d-flex flex-column pe-3">
                  <p className="fw-medium text-black mb-2">Administrator</p>
                  <p className="text-primary mb-0">
                    Can modify organization security settings, user etc.
                  </p>
                </div>
              </div>
              <p className="text-secondary fw-medium fs-14px mb-3">Profile info</p>
              <div className="d-flex col-md-12 gap-57px mb-1">
                <FileInput
                  className="col-md-8 bg-white w-100 w-md-max-content gap-20px py-18px px-13px"
                  title="Profile picture"
                  desc="Upload image resolution 100X100 and 1:1 aspect ratio"
                  callBack={(attributes) => {
                    setOrganizationProfilProfilePhotoPath(attributes?.storage_name);
                  }}
                  imgSrc={userProfileData?.data?.attributes?.profile_photo_url}
                />
              </div>
              <div className="d-flex flex-column flex-xl-row gap-0 gap-xl-5 col-12 col-xl-9">
                <div className="w-100">
                  <Input
                    label="First name"
                    id="firstName"
                    placeholder=""
                    type="text"
                    disabled={false}
                    name="firstName"
                    onChange={formik.handleChange}
                    value={formik?.values?.firstName}
                    style={isFormFieldValid(formik, 'firstName') ? { border: '1px solid red' } : {}}
                  />
                  {getFormErrorMessage(formik, 'firstName')}
                </div>
                <div className="w-100">
                  <Input
                    label="Last name"
                    id="lastName"
                    placeholder=""
                    type="text"
                    disabled={false}
                    name="lastName"
                    onChange={formik.handleChange}
                    value={formik?.values?.lastName}
                    style={isFormFieldValid(formik, 'lastName') ? { border: '1px solid red' } : {}}
                  />
                  {getFormErrorMessage(formik, 'lastName')}
                </div>
              </div>
              <div className="d-flex flex-column flex-xl-row gap-0 gap-xl-5 col-12 col-xl-9">
                <div className="w-100">
                  <Input
                    label="Email address"
                    id="email"
                    placeholder=""
                    type="text"
                    disabled={false}
                    name="email"
                    onChange={formik.handleChange}
                    value={formik?.values?.email}
                    style={isFormFieldValid(formik, 'email') ? { border: '1px solid red' } : {}}
                  />
                  {getFormErrorMessage(formik, 'email')}
                </div>
                <div className="w-100">
                  <PhoneNumber
                    label="Phone Number"
                    id=""
                    type=""
                    placeholder=""
                    name="phone"
                    onChange={formik.handleChange}
                    value={{
                      number: formik?.values?.phone,
                      countryCode: formik?.values?.countryCode,
                    }}
                    formik={formik}
                    style={isFormFieldValid(formik, 'phone') ? { border: '1px solid red' } : {}}
                  />
                  {getFormErrorMessage(formik, 'phone')}
                </div>
              </div>
              <p className="text-secondary fw-medium fs-14px mb-3 mt-3">Access mode</p>
              <div className="col-12 d-flex flex-column flex-md-row gap-3 mb-4" id="custom-input">
                <div className="custom-input-item w-100 w-md-50 form-check bg-ghost-white border border-ghost-white cursor-pointer rounded d-flex gap-3 px-4 py-4">
                  <div>
                    <input
                      className="form-check-input ms-0 w-16px h-16px"
                      type="radio"
                      name="flexRadioDefault"
                      id="flexRadioDefault1"
                    />
                  </div>
                  <label
                    className="form-check-label d-flex flex-column"
                    htmlFor="flexRadioDefault1"
                  >
                    <span className="text-primary fw-medium mb-2">User</span>
                    <span className="text-secondary mb-0">
                      You can view and modify their own user profile
                    </span>
                  </label>
                </div>
                <div className="custom-input-item w-100 form-check bg-ghost-white rounded border border-blue-active d-flex gap-3 px-4 py-4">
                  <div>
                    <input
                      className="form-check-input ms-0 w-16px h-16px"
                      type="radio"
                      name="flexRadioDefault"
                      id="flexRadioDefault2"
                      checked
                      readOnly
                    />
                  </div>
                  <label
                    className="form-check-label d-flex flex-column"
                    htmlFor="flexRadioDefault2"
                  >
                    <span className="text-primary fw-medium d-flex gap-2 mb-2">
                      <img src="/svg/icons/badge.svg" alt="" /> Administrator
                    </span>
                    <span className="text-secondary mb-0">
                      Can modify organization security settings, modify agent and types
                    </span>
                  </label>
                </div>
              </div>
              <hr className="my-0" />
              <div className="d-flex flex-column flex-md-row gap-0 gap-md-16px gap-md-5 col-12 col-md-11 mb-4 mt-1">
                <div className="w-100">
                  <div className="form-group mt-3">
                    <label
                      className="text-primary mb-1
                      htmlFor={id}"
                    >
                      Time zone
                    </label>
                    <select
                      className="form-control  form-select border border-gray bg-white"
                      onChange={(e) => {
                        setSelectedTimezone(e.target.value);
                      }}
                      value={selectedTimezone || 'select'}
                    >
                      <option value="select" disabled>
                        select{' '}
                      </option>
                      {timezones.map((e, index) => (
                        <option key={index} value={e.timezone}>
                          {`(${e.offset}) ${e.timezone}`}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="w-100">
                  <div className="col-12 col-md-9">
                    <div className="form-group mt-3">
                      <label className="text-primary mb-1">Language</label>
                      <select
                        className="form-control  form-select border border-gray bg-white"
                        onChange={(e) => {
                          setSelectedLanguageId(e.target.value);
                        }}
                        value={selectedLanguageId || 'select'}
                      >
                        <option value="select" disabled>
                          select{' '}
                        </option>
                        {languages.map((e) => (
                          <option key={e.id} value={e.id}>
                            {e.attributes.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
              </div>
              <hr className="my-0" />
              <p className="text-secondary fw-medium fs-14px mb-3 mt-4">Security</p>
              <TwoFactorAuth
                userProfileData={userProfileData}
                onVerify={(data) => {
                  setToastAction(data);
                }}
              />
              <ChangePassword
                onPasswordUpdate={(data) => {
                  setToastAction(data);
                }}
              />
              <div className="d-flex gap-3 mt-3">
                <button
                  type="button"
                  className="btn btn-black fw-medium fs-14px px-4"
                  onClick={(e) => {
                    e.preventDefault();
                    formik.handleSubmit();
                  }}
                  disabled={isProfileUpdating}
                >
                  {isProfileUpdating ? 'Saving ...' : 'Save'}
                </button>
                <button
                  type="button"
                  className="btn btn-outline-black border fw-medium fs-14px px-4"
                  onClick={() => {
                    navigate('/comm-admin-centre');
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </CommAdminCentre>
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
    </>
  );
}

export default ManageProfile;
