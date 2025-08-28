import React, { useEffect, useState } from 'react';
import { getFormErrorMessage, isFormFieldValid } from '../../../common/helpers/utils';
import '../../../styles/formvalidation.css';

function SetValue({ show, onClose, formik, countries, states, cities, data }) {
  const [isToggleActive, setIsToggleActive] = useState({
    isVisible: false,
    type: '',
  });

  const handleClose = () => {
    formik.resetForm();
    onClose();
  };

  useEffect(() => {
    formik.setFieldValue('country', data?.country);
    formik.setFieldValue('state', data?.state);
    formik.setFieldValue('city', data?.city);
    formik.setFieldValue('status', data?.status);
    formik.setFieldValue('field', 'mrc');
  }, [data]);

  return (
    <>
      <div
        className={`offcanvas offcanvas-end ${show ? 'showing' : 'hiding'}`}
        tabIndex="-1"
        id="offcanvasSetRole"
        aria-labelledby="offcanvasSetRoleLabel"
      >
        <div className="offcanvas-header offcanvas-header-title p-23px pb-10px justify-content-between align-items-start">
          <div>
            <p className="fs-16px text-primary fw-medium mb-0">Set Value</p>
          </div>
          <div>
            <button
              type="button"
              className="btn-close"
              onClick={() => {
                handleClose();
              }}
            />
          </div>
        </div>
        <div className="offcanvas-body p-23px pt-0px">
          <div className="mt-3">
            <label className="text-primary mb-2">Select field</label>
            <div
              className="select"
              style={
                isFormFieldValid(formik, 'field')
                  ? { border: '1px solid red', marginBottom: 0 }
                  : {}
              }
            >
              <div
                className="selectBtn"
                data-type="firstOption"
                onClick={() => {
                  setIsToggleActive({
                    ...isToggleActive,
                    isVisible: !isToggleActive?.isVisible,
                    type: 'field',
                  });
                }}
              >
                {' '}
                {formik?.values?.field || '-Select field-'}
              </div>
              <div
                className={`selectDropdown ${
                  isToggleActive?.isVisible && isToggleActive?.type === 'field' ? 'toggle' : ''
                }`}
                style={
                  isToggleActive?.isVisible && isToggleActive?.type === 'field'
                    ? { zIndex: '1' }
                    : {}
                }
              >
                <div
                  className="option"
                  data-type="fourthOption"
                  onClick={() => {
                    setIsToggleActive({
                      isVisible: false,
                      type: 'field',
                    });
                    formik.setFieldValue('field', 'mrc');
                  }}
                >
                  MRC
                </div>
                <div
                  className="option"
                  data-type="fourthOption"
                  onClick={() => {
                    setIsToggleActive({
                      isVisible: false,
                      type: 'field',
                    });
                    formik.setFieldValue('field', 'channels');
                  }}
                >
                  Channel No
                </div>
              </div>
            </div>
            {getFormErrorMessage(formik, 'field')}
          </div>

          <div>
            <div className="d-flex align-items-center justify-content-between">
              <p className="mb-1 fs-13px">Set Rate To</p>
              <p className="mb-1 fs-13px">
                Existing Value :{' '}
                <b>{formik?.values?.field === 'channels' ? data?.channels : data?.mrc}</b>
              </p>
            </div>
            <input
              type="text"
              className="form-control bg-white"
              id="setRate"
              aria-describedby=""
              placeholder="Enter value"
              name="rate"
              onChange={formik.handleChange}
              style={isFormFieldValid(formik, 'rate') ? { border: '1px solid red' } : {}}
              value={formik?.values?.rate}
            />
            {getFormErrorMessage(formik, 'rate')}
          </div>

          <div>
            <div className="mt-3">
              <label className="mb-1 fw-medium mb-2">Apply rate to records filter by</label>
              <div className="rounded p-16px" style={{ border: '1px solid rgba(0, 0, 0, 0.17)' }}>
                <label className="mb-1">Country</label>
                <select
                  className="form-select bg-white mb-0"
                  aria-label="Default select example"
                  value={formik.values.country || 'select'}
                  name="country"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  style={
                    isFormFieldValid(formik, 'country')
                      ? { border: '1px solid red', marginBottom: 0 }
                      : {}
                  }
                >
                  <option value="select" disabled>
                    -No country selected-
                  </option>
                  {countries?.map((country, index) => (
                    <option key={index} value={country.id}>
                      {country.attributes.name}
                    </option>
                  ))}
                </select>
                {formik.touched.country && formik.errors.country && (
                  <div className="error-message" style={{ color: 'red' }}>
                    {`*${formik.errors.country}`}
                  </div>
                )}

                <label className="mb-1  mt-3">State</label>
                <select
                  className="form-select bg-white"
                  aria-label="Default select example"
                  value={formik.values.state || 'select'}
                  name="state"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  style={
                    isFormFieldValid(formik, 'state')
                      ? { border: '1px solid red', marginBottom: 0 }
                      : {}
                  }
                >
                  <option value="select" disabled>
                    -No state selected-
                  </option>
                  {states?.map((state, index) => (
                    <option key={index} value={state.id}>
                      {state.attributes.name}
                    </option>
                  ))}
                </select>
                {formik.touched.state && formik.errors.state && (
                  <div className="error-message" style={{ color: 'red' }}>
                    {`*${formik.errors.state}`}
                  </div>
                )}

                <label className="mb-1 mt-3">City</label>
                <select
                  className="form-select bg-white"
                  aria-label="Default select example"
                  value={formik.values.city || 'select'}
                  name="city"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  style={
                    isFormFieldValid(formik, 'city')
                      ? { border: '1px solid red', marginBottom: 0 }
                      : {}
                  }
                >
                  <option value="select" disabled>
                    -No city selected-
                  </option>
                  {cities?.map((city, index) => (
                    <option key={index} value={city.id}>
                      {city.attributes.name}
                    </option>
                  ))}
                </select>
                {formik.touched.city && formik.errors.city && (
                  <div className="error-message" style={{ color: 'red' }}>
                    {`*${formik.errors.city}`}
                  </div>
                )}
              </div>
            </div>
            <div className="mt-3">
              <label className="text-primary mb-2">Apply To</label>
              <div
                className="select"
                style={
                  isFormFieldValid(formik, 'status')
                    ? { border: '1px solid red', marginBottom: 0 }
                    : {}
                }
              >
                <div
                  className="selectBtn"
                  data-type="firstOption"
                  onClick={() => {
                    setIsToggleActive({
                      ...isToggleActive,
                      isVisible: !isToggleActive?.isVisible,
                      type: 'status',
                    });
                  }}
                >
                  {' '}
                  {formik?.values?.status || '-Select status-'}
                </div>
                <div
                  className={`selectDropdown ${
                    isToggleActive?.isVisible && isToggleActive?.type === 'status' ? 'toggle' : ''
                  }`}
                  style={
                    isToggleActive?.isVisible && isToggleActive?.type === 'status'
                      ? { zIndex: '1' }
                      : {}
                  }
                >
                  <div
                    className="option"
                    data-type="fourthOption"
                    onClick={() => {
                      setIsToggleActive({
                        isVisible: false,
                        type: 'status',
                      });
                      formik.setFieldValue('status', 'All');
                    }}
                  >
                    All
                  </div>
                  <div
                    className="option"
                    data-type="fourthOption"
                    onClick={() => {
                      setIsToggleActive({
                        isVisible: false,
                        type: 'status',
                      });
                      formik.setFieldValue('status', 'Assigned');
                    }}
                  >
                    Assigned
                  </div>
                  <div
                    className="option"
                    data-type="fourthOption"
                    onClick={() => {
                      setIsToggleActive({
                        isVisible: false,
                        type: 'status',
                      });
                      formik.setFieldValue('status', 'Unassigned');
                    }}
                  >
                    Unassigned
                  </div>
                </div>
              </div>
              {getFormErrorMessage(formik, 'status')}
            </div>
          </div>

          <div className="d-flex justify-content-start align-items-center gap-3 border-0 ps-0 mt-4">
            <div className="text-white" data-bs-dismiss="offcanvas">
              <a
                href="#previewModal"
                role="button"
                className="btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px"
                onClick={(e) => {
                  e.preventDefault();
                  formik.handleSubmit();
                }}
              >
                Preview
              </a>
            </div>
            <button
              type="button"
              className="d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px"
              onClick={() => {
                handleClose();
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
      {show && <div className="offcanvas-backdrop fade show" />}
    </>
  );
}

export default SetValue;
