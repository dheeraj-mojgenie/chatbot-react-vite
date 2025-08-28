import React, { useEffect } from 'react';
import { getFormErrorMessage, isFormFieldValid } from '../../../../../common/helpers/utils';

function AddAndEditContact({
  isVisible,
  onClose,
  isLoading,
  formik,
  companiesData,
  isEditMode = false,
  editData = {},
}) {
  useEffect(() => {
    if (isEditMode && editData && Object.keys(editData).length > 0) {
      const contactEmails = editData?.relationships?.emails?.data?.map((emailRef) => {
        const emailId = emailRef.id;
        const emailData = editData?.normalizedContacts?.emails?.[emailId];
        return {
          id: emailId,
          email: emailData?.attributes?.email || '',
          type: emailData?.attributes?.label || 'Personal',
        };
      }) || [{ id: '', email: '', type: 'Personal' }];
      const contactPhones = editData?.relationships?.phones?.data?.map((phoneRef) => {
        const phoneId = phoneRef.id;
        const phoneData = editData?.normalizedContacts?.phones?.[phoneId];
        return {
          id: phoneId,
          phone: phoneData?.attributes?.phone || '',
          type: phoneData?.attributes?.label || 'Personal',
        };
      }) || [{ id: '', phone: '', type: 'Personal' }];
      formik.setValues({
        companyId: editData?.attributes?.company_id || '',
        contactFirstName: editData?.attributes?.first_name || '',
        contactMiddleName: editData?.attributes?.middle_name || '',
        contactLastName: editData?.attributes?.last_name || '',
        contactEmails,
        contactPhones,
      });
    }
  }, [isEditMode, editData]);

  const handleClose = () => {
    onClose();
    formik?.resetForm();
  };

  return (
    <>
      <div
        className={`offcanvas offcanvas-end ${isVisible ? 'show' : ''} scroll-custom`}
        tabIndex="-1"
        style={{ display: isVisible ? 'block' : 'none' }}
      >
        <div className="offcanvas-header offcanvas-header-title p-23px pb-10px">
          <div className="d-flex">
            <div className="d-flex flex-column gap-2">
              <h5 className="mb-0 offcanvas-title text-dark fs-16px fw-medium">
                {isEditMode ? 'Edit' : 'Add'} Contact
              </h5>
              <p className="mb-0 fs-13px text-primary">
                {isEditMode ? 'Edit' : 'Add'} individual contacts to the system to manage.
              </p>
            </div>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
              onClick={handleClose}
            />
          </div>
        </div>
        <div className="offcanvas-body p-23px pt-0px">
          <div>
            <div className="form-group w-100 mt-3">
              <label className="text-primary mb-1 label-mandatory" htmlFor="firstName">
                Name
              </label>
              <input
                type="text"
                className="form-control bg-white"
                id="firstName"
                placeholder="Enter first name*"
                name="contactFirstName"
                onChange={formik.handleChange}
                value={formik?.values?.contactFirstName}
                style={
                  isFormFieldValid(formik, 'contactFirstName') ? { border: '1px solid red' } : {}
                }
              />
              {getFormErrorMessage(formik, 'contactFirstName')}
            </div>

            <div className="form-group w-100 mt-3">
              <input
                type="text"
                className="form-control bg-white"
                id="middleName"
                placeholder="Enter middle name"
                name="contactMiddleName"
                onChange={formik.handleChange}
                value={formik?.values?.contactMiddleName}
                style={
                  isFormFieldValid(formik, 'contactMiddleName') ? { border: '1px solid red' } : {}
                }
              />
              {getFormErrorMessage(formik, 'contactMiddleName')}
            </div>

            <div className="form-group w-100 mt-3">
              <input
                type="text"
                className="form-control bg-white"
                id="lastName"
                placeholder="Enter last name*"
                name="contactLastName"
                onChange={formik.handleChange}
                value={formik?.values?.contactLastName}
                style={
                  isFormFieldValid(formik, 'contactLastName') ? { border: '1px solid red' } : {}
                }
              />
              {getFormErrorMessage(formik, 'contactLastName')}
            </div>
          </div>
          <div className="d-flex flex-column p-4 bg-white rounded shadow-6 mt-3">
            <div className="d-flex">
              <label className="text-primary mb-2 label-mandatory" htmlFor="email">
                Email address
              </label>
            </div>
            <div>
              {formik?.values?.contactEmails?.map((emailObj, index) => (
                <div key={index} className="form-group d-flex gap-2 align-items-center mb-3">
                  <div className="col-sm-4">
                    <select
                      className="form-control form-select bg-white"
                      name={`contactEmails[${index}].type`}
                      onChange={formik.handleChange}
                      value={emailObj.type}
                    >
                      <option value="">Select type</option>
                      <option value="Personal">Personal</option>
                      <option value="official">Official</option>
                    </select>
                  </div>

                  <div className="col-sm-7">
                    <input
                      type="email"
                      className="form-control bg-white"
                      name={`contactEmails[${index}].email`}
                      onChange={formik.handleChange}
                      value={emailObj.email}
                      placeholder="name@example.com"
                      style={
                        (!emailObj.email ||
                          (emailObj.email &&
                            !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(emailObj.email))) &&
                        formik.errors.contactEmails &&
                        formik.touched.contactEmails
                          ? { border: '1px solid red' }
                          : {}
                      }
                    />
                  </div>

                  {formik?.values?.contactEmails?.length > 1 && (
                    <div className="col-sm-1">
                      <button
                        type="button"
                        onClick={() => {
                          const newEmails = formik.values.contactEmails.filter(
                            (_, i) => i !== index
                          );
                          formik.setFieldValue('contactEmails', newEmails);
                        }}
                        className="btn p-0"
                      >
                        <img src="/assets/close-btn.svg" alt="close" />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
            {getFormErrorMessage(formik, 'contactEmails')}
            <div className="mt-3 d-flex align-items-center">
              <button
                type="button"
                onClick={() => {
                  const newEmails = [
                    ...formik.values.contactEmails,
                    { email: '', type: 'Personal' },
                  ];
                  formik.setFieldValue('contactEmails', newEmails);
                }}
                className="btn p-0 text-blue-active d-flex align-items-center"
              >
                <img className="pe-2" src="/assets/circle-blue.svg" alt="circle-blue" />
                Add email
              </button>
            </div>
          </div>
          <div className="d-flex flex-column p-4 bg-white rounded shadow-6 mt-3">
            <div className="d-flex">
              <label className="text-primary mb-2 label-mandatory" htmlFor="phone">
                Phone number
              </label>
            </div>
            <div>
              {formik?.values?.contactPhones?.map((phoneObj, index) => (
                <div key={index} className="form-group d-flex gap-2 align-items-center mb-3">
                  <div className="col-sm-4">
                    <select
                      className="form-control form-select bg-white"
                      name={`contactPhones[${index}].type`}
                      onChange={formik.handleChange}
                      value={phoneObj.type}
                    >
                      <option value="">Select type</option>
                      <option value="Personal">Personal</option>
                      <option value="Mobile">Mobile</option>
                      <option value="Landline">Landline</option>
                      <option value="Work">Work</option>
                      <option value="Office">Office</option>
                      <option value="Home">Home</option>
                    </select>
                  </div>

                  <div className="col-sm-7">
                    <input
                      type="tel"
                      className="form-control bg-white"
                      name={`contactPhones[${index}].phone`}
                      onChange={(e) => {
                        const value = e.target.value.replace(/[^0-9+\-\s()]/g, '');
                        formik.setFieldValue(`contactPhones[${index}].phone`, value);
                      }}
                      onKeyPress={(e) => {
                        if (!/[0-9+\-\s()]/.test(e.key)) {
                          e.preventDefault();
                        }
                      }}
                      value={phoneObj.phone}
                      placeholder="+918086022296"
                      style={
                        !phoneObj.phone &&
                        formik.errors.contactPhones &&
                        formik.touched.contactPhones
                          ? { border: '1px solid red' }
                          : {}
                      }
                    />
                  </div>

                  {formik?.values?.contactPhones?.length > 1 && (
                    <div className="col-sm-1">
                      <button
                        type="button"
                        onClick={() => {
                          const newPhones = formik.values.contactPhones.filter(
                            (_, i) => i !== index
                          );
                          formik.setFieldValue('contactPhones', newPhones);
                        }}
                        className="btn p-0"
                      >
                        <img src="/assets/close-btn.svg" alt="close" />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
            {getFormErrorMessage(formik, 'contactPhones')}
            <div className="mt-3 d-flex align-items-center">
              <button
                type="button"
                onClick={() => {
                  const newPhones = [
                    ...formik.values.contactPhones,
                    { phone: '', type: 'personal' },
                  ];
                  formik.setFieldValue('contactPhones', newPhones);
                }}
                className="btn p-0 text-blue-active d-flex align-items-center"
              >
                <img className="pe-2" src="/assets/circle-blue.svg" alt="circle-blue" />
                Add phone number
              </button>
            </div>
          </div>
          <div className="mt-4">
            <div className="form-group mt-3">
              <label className="text-primary mb-1" htmlFor="companyId">
                Company (optional)
              </label>
              <select
                className="form-control form-select bg-white"
                id="companyId"
                name="companyId"
                onChange={formik.handleChange}
                value={formik?.values?.companyId || ''}
              >
                <option value="">Default</option>
                {companiesData?.map((company) => (
                  <option key={company.id} value={company.id}>
                    {company.attributes.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="d-flex justify-content-start align-items-center gap-2 border-0 ps-0 mt-5">
            <button
              id="editContactToast"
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

export default AddAndEditContact;
