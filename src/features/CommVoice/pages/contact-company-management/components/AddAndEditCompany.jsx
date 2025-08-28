/* eslint-disable max-len */
import React, { useEffect } from 'react';
import { useFormik } from 'formik';
import Input from '../../../../../common/components/forms/Input';
import { getFormErrorMessage, isFormFieldValid } from '../../../../../common/helpers/utils';
import {
  CreateCompanyContact,
  EditCompanyContact,
} from '../../../../../common/api-collection/ContactCompany';

function AddAndEditCompany({
  isVisible,
  countries,
  onClose,
  isLoading,
  isEditMode = false,
  editData = {},
  setToastAction,
  handleReload,
}) {
  const handleUpdateCompany = (formik, id) => {
    const payload = {
      type: 'contact_companies',
      attributes: {
        ...(id ? { id: parseInt(id, 10) } : {}),
        name: formik?.values?.companyName,
        email: formik?.values?.companyEmail,
        phone: formik?.values?.phoneNumber,
        country_id: parseInt(formik?.values?.country, 10),
      },
    };
    if (id) {
      EditCompanyContact(
        payload,
        parseInt(id, 10)
          ?.then(() => {
            setToastAction({
              isVisible: true,
              type: 'success',
              message: 'Company details saved successfully!',
            });
            handleReload();
            formik?.resetForm();
            onClose();
          })
          .catch(() => {
            setToastAction({
              isVisible: true,
              type: 'failed',
              message: 'Error saving company details',
            });
          })
      );
    } else {
      CreateCompanyContact(payload)
        ?.then(() => {
          setToastAction({
            isVisible: true,
            type: 'success',
            message: 'Company details saved successfully!',
          });
          handleReload();
          formik?.resetForm();
          onClose();
        })
        .catch(() => {
          setToastAction({
            isVisible: true,
            type: 'failed',
            message: 'Error saving company details',
          });
        });
    }
  };

  const validate = (data) => {
    const errors = {};
    if (!data.companyName) {
      errors.companyName = 'company name is required';
    }
    if (!data.companyEmail) {
      errors.companyEmail = 'email is required';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(data.companyEmail)) {
      errors.companyEmail = 'email is invalid';
    }
    if (!data.phoneNumber) {
      errors.phoneNumber = 'phone number is required';
    } else if (!/^\+\d{1,15}$/.test(data.phoneNumber)) {
      errors.phoneNumber = 'Phone is invalid';
    }
    if (!data.country) {
      errors.country = 'country is invalid';
    }
    return errors;
  };

  const formik = useFormik({
    initialValues: {
      companyName: '',
      companyEmail: '',
      phoneNumber: '',
      country: '',
    },
    validate,
    onSubmit: () => {
      if (isEditMode) {
        handleUpdateCompany(formik, editData?.id);
      } else {
        handleUpdateCompany(formik);
      }
    },
  });

  const handleClose = () => {
    onClose();
    formik?.resetForm();
  };

  useEffect(() => {
    if (isEditMode && editData && Object.keys(editData).length > 0) {
      formik.setValues({
        companyName: editData?.attributes?.name || '',
        companyEmail: editData?.attributes?.email || '',
        phoneNumber: editData?.attributes?.phone || '',
        country: editData?.attributes?.country_id || '',
      });
    }
  }, [isEditMode, editData]);

  return (
    <>
      <div
        className={`offcanvas offcanvas-end ${isVisible ? 'show' : ''}`}
        tabIndex="-1"
        style={{ display: isVisible ? 'block' : 'none' }}
      >
        <div className="offcanvas-header offcanvas-header-title p-23px pb-10px">
          <div className="d-flex">
            <div className="d-flex flex-column gap-2">
              <h5
                className="mb-0 offcanvas-title text-dark fs-16px fw-medium"
                id="offcanvasEditContactLabel"
              >
                {isEditMode ? 'Edit' : 'Add'} Company
              </h5>
              <p className="mb-0 fs-13px text-primary">
                Manage company and organize your contacts more efficiently.
              </p>
            </div>
            <button type="button" className="btn-close" onClick={handleClose} />
          </div>
        </div>
        <div className="offcanvas-body p-23px pt-0px">
          <div className="mt-4">
            <Input
              label="Company name"
              id="companyName"
              placeholder="High-tech pvt. ltd."
              type="textbox"
              disabled={false}
              companyEmail="companyName"
              value={formik?.values?.companyName}
              onChange={formik?.handleChange}
              style={isFormFieldValid(formik, 'companyName') ? { border: '1px solid red' } : {}}
            />
            {getFormErrorMessage(formik, 'companyName')}

            <Input
              label="Company Email"
              id="companyEmail"
              placeholder="info@hightech.com "
              type="textbox"
              disabled={false}
              companyEmail="companyEmail"
              value={formik?.values?.companyEmail}
              onChange={formik?.handleChange}
              style={isFormFieldValid(formik, 'companyEmail') ? { border: '1px solid red' } : {}}
            />
            {getFormErrorMessage(formik, 'companyEmail')}

            <div className="form-group">
              <label className="text-primary mb-1">Country</label>
              <select
                className="form-control  form-select bg-white"
                aria-label="Default select example"
                name="country"
                style={isFormFieldValid(formik, 'country') ? { border: '1px solid red' } : {}}
                onChange={(e) => {
                  formik.setFieldValue('country', e?.target?.value);
                }}
                value={formik.values.country || 'select'}
              >
                <option value="select" disabled>
                  -Select region-
                </option>
                {countries?.map((country) => (
                  <option value={country?.id} key={country?.id}>
                    {country?.attributes?.name}
                  </option>
                ))}
              </select>
            </div>
            {getFormErrorMessage(formik, 'country')}

            <Input
              label="Phone number"
              id="phoneNumber"
              placeholder="+918086022296"
              type="textbox"
              disabled={false}
              name="phoneNumber"
              value={formik?.values?.phoneNumber}
              onChange={formik?.handleChange}
              style={isFormFieldValid(formik, 'phoneNumber') ? { border: '1px solid red' } : {}}
            />
            {getFormErrorMessage(formik, 'phoneNumber')}
          </div>

          <div className="d-flex justify-content-start align-items-center gap-2 border-0 ps-0 mt-5">
            <button
              id="editCompany"
              type="button"
              className="btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px"
              onClick={formik?.handleSubmit}
              disabled={isLoading}
            >
              {isLoading ? 'Saving...' : 'Save'}
            </button>
            <button
              type="button"
              className="d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px ms-3"
              onClick={handleClose}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
      {isVisible && <div className="modal-backdrop fade show" />}
    </>
  );
}

export default AddAndEditCompany;
