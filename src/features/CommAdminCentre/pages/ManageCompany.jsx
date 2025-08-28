import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import normalize from 'json-api-normalizer';

import FileInput from '../components/common/FileInput';
import Input from '../../../common/components/forms/Input';
import CommAdminCentre from '../components/layout/CommAdminCentre';
import {
  GetOrganizationProfile,
  GetSassAdminProfile,
  UpdateOrganizationProfile,
} from '../../../common/api-collection/TenantAdmin/Organization Profile';
import {
  clearLocalStorage,
  getFormErrorMessage,
  getLogedUserDetails,
  isFormFieldValid,
  isSuperAdminFunction,
} from '../../../common/helpers/utils';
import TextArea from '../../../common/components/forms/TextArea';
import ToastSuccess from '../../../common/components/toast/ToastSucess';
import ToastError from '../../../common/components/toast/ToastError';
import { CheckSubdomainAvailability } from '../../../common/api-collection/TenantAdmin/Accounts';
import SpinningLoaderSM from '../../../common/components/Loader/SpinningLoaderSM';
import '../../../styles/formvalidation.css';
import '../../../styles/organization-url-edit.css';

function ManageCompany() {
  const navigate = useNavigate();
  const isSuperAdmin = isSuperAdminFunction();

  const [editOrganizationURL, setEditOrganizationURL] = useState(false);
  const [newOrganizationURL, setNewOrganizationURL] = useState('');
  const [organizationProfileData, setOrganizationProfileData] = useState();
  const [loagedUSerDetails, setLoagedUSerDetails] = useState('');
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState({
    icon: '',
    logo: '',
  });
  const [toastAction, setToastAction] = useState({
    isVisible: false,
    type: '',
    message: '',
  });

  const [subdomainAvailabilityLoading, setSubdomainAvailabilityLoading] = useState({
    loading: false,
    status: '',
    message: '',
    subdomainSlug: '',
  });

  const getSubDomain = () => {
    if (organizationProfileData) {
      return normalize(organizationProfileData)?.adminDomain[
        organizationProfileData?.data?.relationships?.adminDomain?.data?.id
      ]?.attributes?.subdomain;
    }
    return '';
  };
  const handleInputChange = (value) => {
    const filteredValue = value.replace(/[^A-Za-z0-9]/g, '');
    setNewOrganizationURL(filteredValue);
  };

  const validate = (data) => {
    const errors = {};

    if (!data.organizationName) {
      errors.organizationName = 'organization name is required';
    }

    if (!data.OrganizationType) {
      errors.OrganizationType = 'organization type is required';
    }

    if (!data.organizationAddress) {
      errors.organizationAddress = 'organization address is required';
    }

    return errors;
  };

  const formik = useFormik({
    initialValues: {
      organizationName: '',
      OrganizationType: '',
      organizationAddress: '',
    },
    validate,
    onSubmit: () => {
      const details = {
        name: formik.values.organizationName,
        address: formik.values.organizationAddress,
        industry: formik.values.OrganizationType,
        ...(imageUrl?.icon && { icon: imageUrl?.icon }),
        ...(imageUrl?.logo && { logo: imageUrl?.logo }),
        ...(newOrganizationURL && { subdomain: newOrganizationURL }),
      };
      setLoading(true);
      UpdateOrganizationProfile(details)
        ?.then((response) => {
          setToastAction({
            isVisible: true,
            type: 'success',
            message: 'Profile details saved successfully!',
          });
          if (newOrganizationURL) {
            window.open(
              `${
                normalize(response)?.adminDomain[
                  response?.data?.relationships?.adminDomain?.data?.id
                ]?.attributes?.url
              }/app/signin`,
              '_blank'
            );
            clearLocalStorage().then(() => {
              window.location.reload();
            });
          }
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
          setLoading(false);
        });
    },
  });

  const ProfileHandler = isSuperAdmin ? GetSassAdminProfile : GetOrganizationProfile;

  useEffect(() => {
    ProfileHandler()?.then((response) => {
      setOrganizationProfileData(response);
    });
    setLoagedUSerDetails(getLogedUserDetails());
  }, []);

  useEffect(() => {
    if (organizationProfileData) {
      formik.setFieldValue('organizationName', organizationProfileData?.data?.attributes?.name);
      formik.setFieldValue('OrganizationType', organizationProfileData?.data?.attributes?.type);
      formik.setFieldValue(
        'organizationAddress',
        organizationProfileData?.data?.attributes?.address
      );
    }
  }, [organizationProfileData]);

  useEffect(() => {
    if (newOrganizationURL) {
      setSubdomainAvailabilityLoading({ loading: true });
      CheckSubdomainAvailability(newOrganizationURL)
        ?.then((response) => {
          setSubdomainAvailabilityLoading({
            loading: false,
            status: response?.status,
            subdomainSlug: response?.subdomain_slug,
          });
        })
        .catch((error) => {
          setSubdomainAvailabilityLoading({
            loading: false,
            status: false,
            message: error?.response?.data?.error?.message,
          });
        });
    }
  }, [newOrganizationURL]);

  useEffect(() => {
    formik.setFieldValue('organizationEmail', loagedUSerDetails?.data?.attributes?.email);
  }, [loagedUSerDetails]);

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
                      <Link to="/comm-admin-centre">Profile</Link>
                    </li>
                    <li
                      className="breadcrumb-item fw-medium text-primary active"
                      aria-current="page"
                    >
                      Manage Organization
                    </li>
                  </ol>
                </nav>
              </div>
              <p className="fs-14px text-secondary mb-22px">
                You can view and customize your organization branding
              </p>
              <div className="shadow-6 rounded d-flex flex-column flex-md-row align-items-start align-items-md-center gap-3 bg-white px-20px py-16px mb-4">
                <img src="/svg/icons/globe-gradient.svg" alt="" />
                <div className="d-flex flex-column pe-3">
                  <p className="fw-medium text-black mb-2">Organization URL</p>
                  <p className="text-primary mb-0">
                    Your Gsoftcomm URL is:
                    <span className="text-secondary fw-medium">
                      {' '}
                      <input
                        placeholder={getSubDomain() || ''}
                        className={
                          editOrganizationURL
                            ? 'adjust-organization-url-edit-notactive'
                            : 'adjust-organization-url-edit-active'
                        }
                        disabled={!editOrganizationURL}
                        onChange={(event) => handleInputChange(event.target.value)}
                        value={newOrganizationURL || getSubDomain()}
                      />
                    </span>
                  </p>
                  {subdomainAvailabilityLoading?.status ? (
                    <span style={{ color: 'green' }}>
                      {subdomainAvailabilityLoading?.subdomainSlug} domain available.
                    </span>
                  ) : (
                    <span style={{ color: 'red' }}>{subdomainAvailabilityLoading?.message} </span>
                  )}
                </div>
                {subdomainAvailabilityLoading.loading ? (
                  <div className="d-flex align-items-center align-self-start align-self-md-end gap-2 cursor-pointer o-85-hover">
                    <SpinningLoaderSM />
                  </div>
                ) : null}
                <div className="d-flex align-items-center align-self-start align-self-md-end gap-2 cursor-pointer o-85-hover">
                  <img src="/svg/icons/pencil.svg" alt="" />
                  <p
                    className="text-blue-active mb-0"
                    onClick={() => {
                      setEditOrganizationURL(!editOrganizationURL);
                      setSubdomainAvailabilityLoading({
                        loading: false,
                        status: '',
                        message: '',
                        subdomainSlug: '',
                      });
                    }}
                  >
                    Edit organization URL
                  </p>
                </div>
              </div>

              <p className="text-secondary fw-medium fs-14px mb-3">Branding</p>
              <div className="d-flex flex-column flex-lg-row gap-16px gap-lg-50px mb-1">
                <FileInput
                  className="flex-column flex-md-row align-items-start align-items-md-center col-md-5 gap-3 px-20px py-16px mb-4 w-unset w-sm-100 w-md-unset"
                  title="Organization Icon"
                  desc="Upload image resolution 32X32 and 1:1 aspect ratio"
                  callBack={(attributes) => {
                    setImageUrl({ ...imageUrl, icon: attributes?.storage_name });
                  }}
                  imgSrc={organizationProfileData?.data?.attributes?.icon_url}
                />
                <FileInput
                  className="flex-column flex-md-row align-items-start align-items-md-center col-md-5 gap-3 px-20px py-16px mb-4 w-unset w-sm-100 w-md-unset"
                  title="Organization Logo"
                  desc="Upload image resolution 32X32 and 1:1 aspect ratio"
                  callBack={(attributes) => {
                    setImageUrl({ ...imageUrl, logo: attributes?.storage_name });
                  }}
                  imgSrc={organizationProfileData?.data?.attributes?.logo_url}
                />
              </div>

              <div className="d-flex flex-column flex-xl-row gap-2 gap-xl-5 col-12 col-xl-11">
                <div className="w-100">
                  <Input
                    label="Organization name"
                    id="organizationName"
                    type="text"
                    disabled={false}
                    name="organizationName"
                    onChange={formik.handleChange}
                    value={formik?.values?.organizationName}
                    style={
                      isFormFieldValid(formik, 'organizationName')
                        ? { border: '1px solid red' }
                        : {}
                    }
                  />
                  {getFormErrorMessage(formik, 'organizationName')}
                </div>
              </div>
              <div className="d-flex flex-column flex-xl-row gap-2 gap-xl-5 col-12 col-xl-11">
                <div className="w-100">
                  <Input
                    label="Organization type"
                    id="organizationType"
                    type="text"
                    name="OrganizationType"
                    onChange={formik.handleChange}
                    value={formik?.values?.OrganizationType}
                    style={
                      isFormFieldValid(formik, 'OrganizationType')
                        ? { border: '1px solid red' }
                        : {}
                    }
                  />
                  {getFormErrorMessage(formik, 'OrganizationType')}
                </div>
                <div className="w-100" />
              </div>
              <div className="d-flex flex-column flex-xl-row gap-2 gap-xl-5 col-12 col-xl-11">
                <div className="w-100">
                  {/* <TextArea
                  label="Organization Address"
                  placeholder="No address available"
                  rowCount="6"
                  name="organizationAddress"
                  onChange={formik.handleChange}
                  value={formik?.values?.organizationAddress}
                  style={
                    isFormFieldValid(formik, 'organizationAddress')
                      ? { border: '1px solid red' }
                      : {}
                  }
                /> */}
                  <TextArea
                    label="Organization Address"
                    placeholder=""
                    rowCount="6"
                    name="organizationAddress"
                    onChange={formik.handleChange}
                    value={formik?.values?.organizationAddress}
                    style={
                      isFormFieldValid(formik, 'organizationAddress')
                        ? { border: '1px solid red' }
                        : {}
                    }
                  />
                  {getFormErrorMessage(formik, 'organizationAddress')}
                </div>
                <div className="w-100" />
              </div>
              <div className="d-flex gap-3 mt-3">
                <button
                  type="button"
                  className="btn btn-black fw-medium fs-14px px-4"
                  onClick={() => {
                    formik.handleSubmit();
                  }}
                  disabled={loading}
                >
                  {loading ? 'Saving ...' : 'Save'}
                </button>

                <Link
                  to="/comm-admin-centre"
                  className="btn btn-outline-black border bg-white fg-black-active fg-black-focus-visible fg-black-hover fw-medium fs-14px px-4"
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
          id="RenameWidgetMsg"
          onClose={() => {
            setToastAction({ isVisible: false, message: '' });
            navigate('/comm-admin-centre/profile');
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

export default ManageCompany;
