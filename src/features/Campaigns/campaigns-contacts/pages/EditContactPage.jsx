import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import normalize from 'json-api-normalizer';
import {
  GetTelephonyContact,
  UpdateTelephonyContact,
} from '../../../../common/api-collection/Telephony/CampaignContact';
import { getFormErrorMessage, isFormFieldValid } from '../../../../common/helpers/utils';
import SelectboxUpdated from '../../../CommVoiceAdmin/components/modals/SelectboxUpdated';
import PhoneNumber from '../../../CommAdminCentre/components/common/PhoneNumber';
import Input from '../Components/common/Input';
import SpinningLoader from '../../../../common/components/Loader/SpinningLoader';
import getNameById from '../Components/common/GetNameById';

function EditContactPage({
  editId,
  countries,
  contactList,
  setActivePage,
  setToastAction,
  setRefreshContactList,
  setRefreshTelephonyContacts,
}) {
  const [loadingBtn, setLoadingBtn] = useState({ isLoading: false, type: '' });

  const validate = (data) => {
    const errors = {};
    if (!data.firstName) {
      errors.firstName = 'first name is required';
    }
    if (!data.phoneNumber) {
      errors.phoneNumber = 'number is required';
    }
    if (data.emailAddress) {
      if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(data.emailAddress)) {
        errors.emailAddress = 'email is invalid';
      }
    }
    if (data.websiteUrl) {
      const urlRegex = /^(https?:\/\/)?([\w\d]+\.)+[\w\d]{2,}(\/[\w\d]+)*\/?$/;
      if (!urlRegex.test(data.websiteUrl)) {
        errors.websiteUrl = 'url is invalid.';
      }
    }
    if (data.contactListId === 0) {
      errors.contactListId = 'contact list is required';
    }

    return errors;
  };

  const formik = useFormik({
    initialValues: {
      firstName: null,
      middleName: null,
      lastName: null,
      countryCode: null,
      phoneNumber: null,
      emailAddress: null,
      companyName: null,
      selectCountryId: null,
      selectedCountryName: null,
      websiteUrl: null,
      zipCode: null,
      contactListId: 0,
      contactListName: null,
      contactArrayId: null,
      emailArrayId: null,
    },
    validate,
    onSubmit: () => {
      setLoadingBtn({ isLoading: true, type: 'update-contact-list' });
      const {
        firstName,
        middleName,
        lastName,
        phoneNumber,
        emailAddress,
        companyName,
        countryCode,
        selectCountryId,
        websiteUrl,
        zipCode,
        contactListId,
        emailArrayId,
        contactArrayId,
      } = formik.values;

      const data = {
        type: 'telephony_contacts',
        id: parseInt(editId, 10),
        attributes: {
          contact_list_id: parseInt(contactListId, 10),
          ...(selectCountryId && { country_id: parseInt(selectCountryId, 10) }),
          first_name: firstName,
          middle_name: middleName,
          last_name: lastName,
          company_name: companyName,
          website_url: websiteUrl,
          zipcode: zipCode,
          telephony_contact_phones: {
            data: [
              {
                type: 'telephony_contact_phones',
                id: contactArrayId ? parseInt(contactArrayId, 10) : 1,
                attributes: {
                  phone: phoneNumber,
                  phone_country_id: parseInt(countryCode, 10),
                  contact_label_id: 2,
                },
              },
            ],
          },
          ...(emailAddress && {
            telephony_contact_emails: {
              data: [
                {
                  type: 'telephony_contact_emails',
                  id: emailArrayId ? parseInt(emailArrayId, 10) : 2,
                  attributes: {
                    email: emailAddress,
                    contact_label_id: 3,
                  },
                },
              ],
            },
          }),
        },
      };

      UpdateTelephonyContact(data)
        .then(() => {
          setToastAction({
            isVisible: true,
            type: 'success',
            message: 'New Contact List has been saved successfully.',
          });
          setRefreshContactList((pre) => !pre);
          setRefreshTelephonyContacts((pre) => !pre);
          formik.resetForm();
          setActivePage('contacts');
        })
        ?.catch((error) => {
          if (error?.response?.status === 500) {
            setToastAction({
              isVisible: true,
              type: 'failed',
              message: 'Something went wrong.',
            });
          } else {
            setToastAction({
              isVisible: true,
              type: 'failed',
              message: error?.response?.data?.message
                ? error?.response?.data?.message
                : 'Something went wrong.',
            });
          }
        })
        ?.finally(() => {
          setLoadingBtn({ isLoading: false, type: '' });
        });
    },
  });

  useEffect(() => {
    if (!editId) return;
    setLoadingBtn({ isLoading: true, type: 'edit-fetching' });
    GetTelephonyContact(editId)
      .then((result) => {
        const normalizedResult = normalize(result);
        const contactId = parseInt(result.data.id, 10);
        const contact = normalizedResult?.telephonyContacts[contactId];
        const { attributes } = contact;
        const phoneId = contact?.relationships?.phones?.data[0]?.id;
        const phoneAttributes = phoneId ? normalizedResult?.phones[phoneId]?.attributes : {};
        formik.setFieldValue('contactArrayId', phoneId);

        const emailId = contact?.relationships?.emails?.data[0]?.id;
        const emailAttributes = emailId ? normalizedResult?.emails[emailId]?.attributes : {};
        formik.setFieldValue('emailArrayId', emailId);

        formik.setFieldValue('firstName', attributes?.firstName || '');
        formik.setFieldValue('middleName', attributes?.middleName || '');
        formik.setFieldValue('lastName', attributes?.lastName || '');
        formik.setFieldValue('companyName', attributes?.companyName || '');
        formik.setFieldValue('selectCountryId', attributes?.countryId || '');
        formik.setFieldValue('websiteUrl', attributes?.websiteUrl || '');
        formik.setFieldValue('zipCode', attributes?.zipcode || '');
        formik.setFieldValue('contactListId', attributes?.contactListId || '');
        formik.setFieldValue('countryCode', phoneAttributes?.phoneCountryId || '');
        formik.setFieldValue('phoneNumber', phoneAttributes?.phone || '');
        formik.setFieldValue('emailAddress', emailAttributes?.email || '');

        setLoadingBtn({ isLoading: false, type: '' });
      })
      .catch(() => {})
      .finally(() => {
        setLoadingBtn({ isLoading: false, type: '' });
      });
  }, [editId]);

  useEffect(() => {
    formik.setFieldValue(
      'selectedCountryName',
      getNameById(formik.values?.selectCountryId, countries)
    );
  }, [formik.values?.selectCountryId, countries]);

  useEffect(() => {
    formik.setFieldValue('contactListName', getNameById(formik.values?.contactListId, contactList));
  }, [formik.values?.contactListId, contactList]);

  return (
    <>
      {' '}
      {loadingBtn?.isLoading && loadingBtn?.type === 'edit-fetching' ? (
        <div className="bg-white w-100 h-100 d-flex align-items-center justify-content-center">
          <SpinningLoader />
        </div>
      ) : (
        <div className="bg-white rounded shadow-2 p-4 h-100 scroll-custom">
          <div className="d-flex justify-content-between align-items-center">
            <div className="d-flex gap-2 left-mob vendor-left-mob mb-0 mb-lg-4 mb-sm-4 mb-md-4 mb-xl-2 align-items-center">
              <a
                className="bg-dark-gray-color left-widget d-none d-lg-flex d-flex align-items-center justify-content-center custom__back"
                href="#/"
                onClick={(e) => {
                  e.preventDefault();
                  setActivePage('contacts');
                }}
              >
                <img src="/assets/leftback.svg" alt="" />
              </a>
              <div className="">
                <h5 className="fs-16px fw-500 d-flex gap-2 mb-0">
                  <a
                    href="#/"
                    className="d-block d-lg-none"
                    onClick={(e) => {
                      e.preventDefault();
                      setActivePage('contacts');
                    }}
                  >
                    <img src="/assets/left-arrow-black.svg" className="me-2" alt="" />
                  </a>
                  Edit Contact
                </h5>
              </div>
            </div>
          </div>

          <div className=" mt-3 mt-sm-2 mt-lg-0">
            <div className="row gx-5 pb-2">
              <div className="col-lg-4 col-sm-6 mt-4">
                <Input
                  label="First name"
                  id="Firstname"
                  placeholder="Enter first name"
                  type="textbox"
                  disabled=""
                  name="firstName"
                  value={formik.values?.firstName || ''}
                  onChange={formik.handleChange}
                  style={isFormFieldValid(formik, 'firstName') ? { border: '1px solid red' } : {}}
                />
                {getFormErrorMessage(formik, 'firstName')}
              </div>
              <div className="col-lg-4 col-sm-6 mt-4">
                <Input
                  label="Middle Name (Optional)"
                  id="middleName"
                  placeholder="Middle name"
                  type="textbox"
                  disabled=""
                  name="middleName"
                  value={formik.values?.middleName || ''}
                  onChange={formik.handleChange}
                  style={isFormFieldValid(formik, 'middleName') ? { border: '1px solid red' } : {}}
                />
                {getFormErrorMessage(formik, 'middleName')}
              </div>
              <div className="col-lg-4 col-sm-6 mt-4">
                <Input
                  label="Last name (Optional)"
                  id="Lastname"
                  placeholder="Enter last name"
                  type="textbox"
                  disabled=""
                  name="lastName"
                  value={formik.values?.lastName || ''}
                  onChange={formik.handleChange}
                  style={isFormFieldValid(formik, 'lastName') ? { border: '1px solid red' } : {}}
                />
                {getFormErrorMessage(formik, 'lastName')}
              </div>

              <div className="col-lg-4 col-sm-6 mt-2">
                <PhoneNumber
                  label="Phone Number"
                  id=""
                  type=""
                  placeholder="555 555 5555"
                  name="phoneNumber"
                  onChange={formik.handleChange}
                  errorShow={getFormErrorMessage(formik, 'phoneNumber')}
                  value={{
                    number: formik?.values?.phoneNumber,
                    countryCode: formik?.values?.countryCode,
                  }}
                  formik={formik}
                  style={isFormFieldValid(formik, 'phoneNumber') ? { border: '1px solid red' } : {}}
                />
              </div>
              <div className="col-lg-4 col-sm-6 mt-4">
                <label className="mb-2">Email (Optional)</label>
                <input
                  type="email"
                  className="form-control bg-white"
                  placeholder="name@example.com"
                  label="Email (Optional)"
                  name="emailAddress"
                  value={formik.values?.emailAddress || ''}
                  onChange={formik.handleChange}
                  style={
                    isFormFieldValid(formik, 'emailAddress') ? { border: '1px solid red' } : {}
                  }
                />
                {getFormErrorMessage(formik, 'emailAddress')}
              </div>
              <div className="col-lg-4 col-sm-6 mt-4">
                <Input
                  label="Company Name (Optional)"
                  id="Company"
                  placeholder="Company name"
                  type="textbox"
                  disabled=""
                  name="companyName"
                  value={formik.values?.companyName || ''}
                  onChange={formik.handleChange}
                  style={isFormFieldValid(formik, 'companyName') ? { border: '1px solid red' } : {}}
                />
                {getFormErrorMessage(formik, 'companyName')}
              </div>

              <div className="col-lg-4 col-sm-6 mt-4">
                <SelectboxUpdated
                  label="Country (optional)"
                  options={countries}
                  initialValue="Select country"
                  isError={isFormFieldValid(formik, 'selectCountryId')}
                  selected={formik.values?.selectedCountryName}
                  onChange={(country) => {
                    formik.setFieldValue('selectCountryId', country?.id);
                  }}
                />
                {getFormErrorMessage(formik, 'selectCountryId')}
              </div>
              <div className="col-lg-4 col-sm-6 mt-4">
                <Input
                  label="Website (optional)"
                  id="Website"
                  placeholder="www.mycompany.com"
                  type="textbox"
                  disabled=""
                  name="websiteUrl"
                  value={formik.values?.websiteUrl || ''}
                  onChange={formik.handleChange}
                  style={isFormFieldValid(formik, 'websiteUrl') ? { border: '1px solid red' } : {}}
                />
                {getFormErrorMessage(formik, 'websiteUrl')}
              </div>
              <div className="col-lg-4 col-sm-6 mt-4">
                <Input
                  label="Zip Code (Optional)"
                  id="zipCode"
                  placeholder="Enter zip code"
                  type="number"
                  disabled=""
                  name="zipCode"
                  value={formik.values?.zipCode || ''}
                  onChange={formik.handleChange}
                  style={isFormFieldValid(formik, 'zipCode') ? { border: '1px solid red' } : {}}
                />
                {getFormErrorMessage(formik, 'zipCode')}
              </div>

              <div className="col-lg-6 col-sm-6 mt-4">
                <SelectboxUpdated
                  label="Contact List"
                  options={contactList}
                  selected={formik.values?.contactListName}
                  initialValue="Select Contact List"
                  isError={isFormFieldValid(formik, 'contactListId')}
                  onChange={(contact) => {
                    formik.setFieldValue('contactListId', contact.id);
                  }}
                />
                {getFormErrorMessage(formik, 'contactListId')}
              </div>
            </div>

            <div className="d-flex justify-content-start align-items-center border-0 p-0 mt-4 gap-2">
              <button
                onClick={formik.handleSubmit}
                id="addContactButton"
                type="button"
                disabled={loadingBtn?.isLoading && loadingBtn?.type === 'update-contact-list'}
                className="btn bg-black d-flex align-items-center text-white px-3 py-12px fs-13px"
              >
                {loadingBtn?.isLoading ? 'Saving...' : 'Save'}
              </button>
              <a
                className="d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-3 py-12px ms-2 fs-13px"
                href="#/"
                onClick={(e) => {
                  e.preventDefault();
                  setActivePage('contacts');
                }}
              >
                Cancel
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default EditContactPage;
