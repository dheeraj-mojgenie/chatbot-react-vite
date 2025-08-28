import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useFormik } from 'formik';

import CommAdminCentre from '../components/layout/CommAdminCentre';
import Input from '../../../common/components/forms/Input';
import PhoneNumber from '../components/common/PhoneNumber';
import {
  GetUserDetails,
  UpdateUser,
} from '../../../common/api-collection/TenantAdmin/UserManagement';
import GetTimezones from '../../../common/api-collection/Common/Timezones';
import {
  convertE164ToCountryCodeAndNumber,
  getFormErrorMessage,
  isFormFieldValid,
} from '../../../common/helpers/utils';
import '../../../styles/formvalidation.css';
import MomentaryFileUpload from '../../../common/api-collection/Common/MomentaryFileUpload';
import ToastSuccess from '../../../common/components/toast/ToastSucess';
import ToastError from '../../../common/components/toast/ToastError';

function UsersEdit() {
  const params = useParams();
  const inputRef = useRef(null);

  const navigate = useNavigate();

  const [timezones, setTimezones] = useState([]);
  const [imageSrc, setImageSrc] = useState(null);
  const [userDetails, setUserDetails] = useState();
  const [isupdatingUser, setIsUpdatingUser] = useState(false);
  const [phoneNumberDetails, setPhoneNumberDetails] = useState();
  const [organizationProfilPhotoPath, setOrganizationProfilProfilePhotoPath] = useState('');

  const [toastAction, setToastAction] = useState({
    isVisible: false,
    type: '',
    message: '',
  });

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

    if (!data.timeZone) {
      errors.timeZone = 'time zone is required';
    }
    return errors;
  };

  const formik = useFormik({
    initialValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      countryCode: '91',
      timeZone: '',
    },
    validate,
    onSubmit: () => {
      setIsUpdatingUser(true);
      UpdateUser(formik?.values, organizationProfilPhotoPath, params?.id)
        .then(() => {
          setToastAction({
            isVisible: true,
            type: 'success',
            message: 'User updated successfully!',
          });
        })
        .catch(() => {
          setToastAction({
            isVisible: true,
            type: 'failed',
            message: 'Error while updating user!',
          });
        })
        .finally(() => {
          setIsUpdatingUser(false);
        });
    },
  });

  function open() {
    inputRef.current.click();
  }

  const handleFileInputChange = (event) => {
    const file = event.target.files[0];

    const formData = new FormData();
    formData.append('upload_file', event.target.files[0]);
    MomentaryFileUpload(formData)
      .then((response) => {
        setOrganizationProfilProfilePhotoPath(response?.data?.data?.attributes?.storage_name);
      })
      .catch(() => {
        setImageSrc('');
      });

    const reader = new FileReader();
    reader.onload = (e) => {
      const imageSr = e.target.result;
      setImageSrc(imageSr);
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    GetUserDetails(params?.id).then((response) => {
      setUserDetails(response);
    });
    GetTimezones().then((response) => {
      setTimezones(response.data.timezones);
    });
  }, []);

  useEffect(() => {
    if (userDetails) {
      formik.setFieldValue('firstName', userDetails?.data?.attributes?.first_name);
      formik.setFieldValue('lastName', userDetails?.data?.attributes?.last_name);
      formik.setFieldValue('email', userDetails?.data?.attributes?.email);
      formik.setFieldValue('timeZone', userDetails?.data?.attributes?.timezone);

      setImageSrc(userDetails?.data?.attributes?.profile_photo_url);
      setPhoneNumberDetails(
        convertE164ToCountryCodeAndNumber(String(userDetails?.data?.attributes?.phone))
      );
    }
  }, [userDetails]);

  useEffect(() => {
    if (phoneNumberDetails) {
      formik.setFieldValue('countryCode', phoneNumberDetails?.countryCode);
      formik.setFieldValue('phone', phoneNumberDetails?.number);
    }
  }, [phoneNumberDetails]);

  return (
    <>
      <CommAdminCentre>
        <div id="tabsItem" className="scrollbox w-100">
          <div className="scrollbox-content w-100 d-lg-flex flex-column gap-3 h-100">
            <div className="bg-white rounded shadow-7 p-10px pt-md-28px pb-md-20px ps-md-23px pe-md-25px">
              <div className="d-flex justify-content-between">
                <nav
                  className="mb-2"
                  style={{ '--bs-breadcrumb-divider': 'url(/svg/icons/arrow-forward.svg)' }}
                  aria-label="breadcrumb"
                >
                  <ol className="breadcrumb fs-16px mb-0">
                    <li className="breadcrumb-item">
                      <Link to="/comm-admin-centre/users">Users</Link>
                    </li>
                    <li
                      className="breadcrumb-item fw-medium text-primary active"
                      aria-current="page"
                    >
                      Edit user
                    </li>
                  </ol>
                </nav>
              </div>
              <p className="fs-14px text-secondary mb-22px">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum facilisis tellus
                a felis ullamcorper viverra. Donec nec vestibulum felis.
              </p>
              <p className="text-secondary fs-16px mb-4">Profile details</p>
              <div className="d-flex gap-57px mb-1">
                <div
                  className="rounded shadow-6 bg-white d-flex gap-20px w-100 w-md-max-content py-18px px-13px cursor-pointer o-85-hover"
                  onClick={() => {
                    open();
                  }}
                >
                  <input
                    ref={inputRef}
                    onChange={(e) => handleFileInputChange(e)}
                    style={{ display: 'none' }}
                    type="file"
                    name=""
                    id=""
                    accept="image/*"
                  />
                  <img
                    src={imageSrc || '/svg/icons/camera-rounded.svg'}
                    alt=""
                    width="50"
                    height="50"
                  />
                  <div className="d-flex flex-column">
                    <p className="text-primary fw-medium mb-2">Profile picture</p>
                    <p className="text-secondary mb-0">
                      Upload image resolution 100X100 and 1:1 aspect ratio
                    </p>
                  </div>
                </div>
              </div>

              <div className="d-flex flex-column flex-xl-row gap-3 gap-xl-4 col-12 col-xl-10">
                <div className="w-100">
                  <Input
                    label="First name"
                    id="firstName"
                    placeholder="Steven"
                    type="text"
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
                    placeholder="Paul"
                    type="text"
                    name="lastName"
                    onChange={formik.handleChange}
                    value={formik?.values?.lastName}
                    style={isFormFieldValid(formik, 'lastName') ? { border: '1px solid red' } : {}}
                  />
                  {getFormErrorMessage(formik, 'lastName')}
                </div>
              </div>
              <div className="d-flex flex-column flex-xl-row gap-3 gap-xl-4 col-12 col-xl-10">
                <div className="w-100">
                  <Input
                    label="Email address"
                    id="email"
                    placeholder="stevenpaul@gmail.com"
                    type="text"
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
                    name="phone"
                    onChange={formik.handleChange}
                    value={{
                      number: formik?.values?.phone,
                      countryCode: formik?.values?.countryCode,
                    }}
                    formik={formik}
                    style={isFormFieldValid(formik, 'phone') ? { border: '1px solid red' } : {}}
                    placeholder=""
                  />
                  {getFormErrorMessage(formik, 'phone')}
                </div>
              </div>
              <div className="d-flex flex-column flex-xl-row gap-3 gap-xl-4 col-12 col-xl-10">
                <div className="w-100 mb-5">
                  <div className="form-group mt-3">
                    <label
                      className="text-primary mb-1
                      htmlFor={id}"
                    >
                      Time zone
                    </label>
                    <select
                      className={`form-control  form-select  ${
                        formik.errors.timeZone ? '' : 'border border-gray'
                      } bg-white`}
                      name="timeZone"
                      onChange={formik.handleChange}
                      value={formik?.values?.timeZone || 'select'}
                      style={
                        isFormFieldValid(formik, 'timeZone') ? { border: '1px solid red' } : {}
                      }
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
                    {getFormErrorMessage(formik, 'timeZone')}
                  </div>{' '}
                </div>
                <div className="w-100" />
              </div>

              <div className="d-flex gap-3 mt-4">
                <button
                  type="button"
                  className="btn btn-black fw-medium fs-14px px-4"
                  onClick={(e) => {
                    e.preventDefault();
                    formik.handleSubmit();
                  }}
                  disabled={isupdatingUser}
                >
                  {isupdatingUser ? ' Updating ...' : ' Update User'}
                </button>
                <Link
                  to="/comm-admin-centre/users"
                  className="btn btn-outline-black border fw-medium fs-14px"
                >
                  Cancel
                </Link>
              </div>
            </div>
          </div>
        </div>
      </CommAdminCentre>

      {toastAction.type === 'success' ? (
        <ToastSuccess
          id=""
          onClose={() => {
            setToastAction({ isVisible: false, message: '' });
            navigate('/comm-admin-centre/users');
          }}
          showToast={toastAction?.isVisible}
        >
          <span>{toastAction?.message}</span>
        </ToastSuccess>
      ) : (
        <ToastError
          id=""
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

export default UsersEdit;
