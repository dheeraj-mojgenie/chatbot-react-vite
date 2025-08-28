import React, { useEffect, useState } from 'react';
import { getFormErrorMessage, isFormFieldValid } from '../../../../../common/helpers/utils';
import GetCountries from '../../../../../common/api-collection/Common/Countries';
import GetStates from '../../../../../common/api-collection/Common/States';
import GetCities from '../../../../../common/api-collection/Common/Cities';

function EditAddressModal({ show, onClose, formik }) {
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const validatePhoneInput = (input) => {
    let value = input.replace(/[^0-9+]/g, '');
    if (value.includes('+')) {
      value = `+${value.replace(/\+/g, '')}`;
    }
    let digitsOnly = value.replace(/[^0-9]/g, '');
    if (digitsOnly.length > 10) {
      digitsOnly = digitsOnly.slice(0, 10);
    }
    return value.startsWith('+') ? `+${digitsOnly}` : digitsOnly;
  };

  useEffect(() => {
    GetCountries()
      ?.then((response) => {
        setCountries(response?.data || []);
      })
      .catch(() => {
        setCountries([]);
      });
  }, []);

  useEffect(() => {
    if (formik.values.country && formik.values.country !== 'select') {
      GetStates(formik.values.country)
        ?.then((response) => {
          setStates(response?.data || []);
        })
        .catch(() => {
          setStates([]);
        });
    } else {
      setStates([]);
      setCities([]);
      if (formik.values.state && formik.values.state !== 'select') {
        formik.setFieldValue('state', '');
      }
      if (formik.values.city && formik.values.city !== 'select') {
        formik.setFieldValue('city', '');
      }
    }
  }, [formik.values.country]);

  useEffect(() => {
    if (
      formik.values.state &&
      formik.values.state !== 'select' &&
      formik.values.country &&
      formik.values.country !== 'select'
    ) {
      GetCities(formik.values.country, formik.values.state)
        ?.then((response) => {
          setCities(response?.data || []);
        })
        .catch(() => {
          setCities([]);
        });
    } else {
      setCities([]);
      if (formik.values.city && formik.values.city !== 'select') {
        formik.setFieldValue('city', '');
      }
    }
  }, [formik.values.state, formik.values.country]);

  return (
    <>
      <div
        className={`modal fade ${show ? 'show' : 'hidden'}`}
        style={{ display: show ? 'block' : 'none' }}
      >
        <div className="modal-dialog" style={{ maxWidth: '946px', width: '100%' }}>
          <div className="modal-content border shadow-1">
            <div className="modal-body p-23px">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <h4 className="fs-16px fw-bolder m-0">Edit Provider Address</h4>
                </div>
                <div>
                  <button type="button" className="btn-close" onClick={onClose} />
                </div>
              </div>
              <div className="mt-3">
                <div className="row">
                  <div className="col-lg-12 mb-3">
                    <div>
                      <label htmlFor="provider_name" className="fs-13px mb-2">
                        Provider Name
                      </label>
                      <input
                        type="text"
                        name="provider_name"
                        value={formik?.values?.provider_name || ''}
                        onChange={formik?.handleChange}
                        placeholder="GsoftComm Enterprise Solution Pvt Ltd"
                        className="bg-transparent form-control"
                        style={
                          isFormFieldValid(formik, 'provider_name')
                            ? { border: '1px solid red' }
                            : {}
                        }
                      />
                      {getFormErrorMessage(formik, 'provider_name')}
                    </div>
                  </div>
                  <div className="col-lg-6 mb-3">
                    <div>
                      <label htmlFor="email" className="fs-13px mb-2">
                        Email
                      </label>
                      <input
                        type="text"
                        name="email"
                        value={formik?.values?.email || ''}
                        onChange={formik?.handleChange}
                        placeholder="invoice@gsoftcomm.net"
                        className="bg-transparent form-control"
                        style={isFormFieldValid(formik, 'email') ? { border: '1px solid red' } : {}}
                      />
                      {getFormErrorMessage(formik, 'email')}
                    </div>
                  </div>
                  <div className="col-lg-6 mb-3">
                    <div>
                      <label htmlFor="tel" className="fs-13px mb-2">
                        Telephone
                      </label>
                      <input
                        type="tel"
                        name="tel"
                        value={formik?.values?.tel || ''}
                        onChange={(e) => {
                          const validatedValue = validatePhoneInput(e.target.value);
                          formik.setFieldValue('tel', validatedValue);
                        }}
                        placeholder="+9148441512"
                        className="bg-transparent form-control"
                        style={isFormFieldValid(formik, 'tel') ? { border: '1px solid red' } : {}}
                      />
                      {getFormErrorMessage(formik, 'tel')}
                    </div>
                  </div>
                  <div className="col-lg-6 mb-3">
                    <div>
                      <label htmlFor="provider_address1" className="fs-13px mb-2">
                        Address Line 1
                      </label>
                      <input
                        type="text"
                        name="provider_address1"
                        value={formik?.values?.provider_address1 || ''}
                        onChange={formik?.handleChange}
                        placeholder="Space No. 17, Plot No.16"
                        className="bg-transparent form-control"
                        style={
                          isFormFieldValid(formik, 'provider_address1')
                            ? { border: '1px solid red' }
                            : {}
                        }
                      />
                      {getFormErrorMessage(formik, 'provider_address1')}
                    </div>
                  </div>
                  <div className="col-lg-6 mb-3">
                    <div>
                      <label htmlFor="provider_address2" className="fs-13px mb-2">
                        Address Line 2
                      </label>
                      <input
                        type="text"
                        name="provider_address2"
                        value={formik?.values?.provider_address2 || ''}
                        onChange={formik?.handleChange}
                        placeholder="Kinfra, Infopark P.O, Kakkanad"
                        className="bg-transparent form-control"
                        style={
                          isFormFieldValid(formik, 'provider_address2')
                            ? { border: '1px solid red' }
                            : {}
                        }
                      />
                      {getFormErrorMessage(formik, 'provider_address2')}
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="row">
                      <div className="col-lg-6 mb-3">
                        <div>
                          <label htmlFor="country" className="fs-13px mb-2">
                            Country
                          </label>
                          <select
                            className="form-select form-plan select w-100 form-select-custom role bg-transparent mb-0"
                            aria-label="Default select example"
                            name="country"
                            value={formik.values.country || 'select'}
                            onChange={(e) => {
                              const value =
                                e.target.value === 'select' ? '' : parseInt(e.target.value, 10);
                              formik.setFieldValue('country', value);
                            }}
                            style={
                              isFormFieldValid(formik, 'country') ? { border: '1px solid red' } : {}
                            }
                          >
                            <option value="select" disabled>
                              -select country-
                            </option>
                            {countries?.map((countrie, index) => (
                              <option value={countrie?.id} key={index}>
                                {countrie?.attributes?.name}
                              </option>
                            ))}
                          </select>
                          {getFormErrorMessage(formik, 'country')}
                        </div>
                      </div>
                      <div className="col-lg-6 mb-3">
                        <div>
                          <label htmlFor="state" className="fs-13px mb-2">
                            State
                          </label>
                          <select
                            className="form-select form-plan select w-100 form-select-custom role bg-transparent mb-0"
                            aria-label="Default select example"
                            name="state"
                            value={formik.values.state || 'select'}
                            onChange={(e) => {
                              const value =
                                e.target.value === 'select' ? '' : parseInt(e.target.value, 10);
                              formik.setFieldValue('state', value);
                            }}
                            style={
                              isFormFieldValid(formik, 'state') ? { border: '1px solid red' } : {}
                            }
                            disabled={!formik.values.country || formik.values.country === 'select'}
                          >
                            <option value="select" disabled>
                              -select state-
                            </option>
                            {states?.map((state, index) => (
                              <option value={state?.id} key={index}>
                                {state?.attributes?.name}
                              </option>
                            ))}
                          </select>
                          {getFormErrorMessage(formik, 'state')}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div className="row">
                      <div className="col-lg-6 mb-3">
                        <div>
                          <label htmlFor="city" className="fs-13px mb-2">
                            City
                          </label>
                          <select
                            className="form-select form-plan select w-100 form-select-custom role bg-transparent mb-0"
                            aria-label="Default select example"
                            name="city"
                            value={formik.values.city || 'select'}
                            onChange={(e) => {
                              const value =
                                e.target.value === 'select' ? '' : parseInt(e.target.value, 10);
                              formik.setFieldValue('city', value);
                            }}
                            style={
                              isFormFieldValid(formik, 'city') ? { border: '1px solid red' } : {}
                            }
                            disabled={!formik.values.state || formik.values.state === 'select'}
                          >
                            <option value="select" disabled>
                              -select city-
                            </option>
                            {cities?.map((city, index) => (
                              <option value={city?.id} key={index}>
                                {city?.attributes?.name}
                              </option>
                            ))}
                          </select>
                          {getFormErrorMessage(formik, 'city')}
                        </div>
                      </div>
                      <div className="col-lg-6 mb-3">
                        <div>
                          <label htmlFor="pin_code" className="fs-13px mb-2">
                            Pin Code
                          </label>
                          <input
                            type="number"
                            name="pin_code"
                            value={formik?.values?.pin_code || ''}
                            onChange={formik?.handleChange}
                            placeholder="682 042"
                            className="bg-transparent form-control"
                            style={
                              isFormFieldValid(formik, 'pin_code')
                                ? { border: '1px solid red' }
                                : {}
                            }
                          />
                          {getFormErrorMessage(formik, 'pin_code')}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-6 mb-3">
                    <div>
                      <label htmlFor="gstn" className="fs-13px mb-2">
                        GST Number
                      </label>
                      <input
                        type="text"
                        name="gstn"
                        value={formik?.values?.gstn || ''}
                        onChange={formik?.handleChange}
                        placeholder="32AAKCG0085A1Z6"
                        className="bg-transparent form-control"
                        style={isFormFieldValid(formik, 'gstn') ? { border: '1px solid red' } : {}}
                      />
                      {getFormErrorMessage(formik, 'gstn')}
                    </div>
                  </div>
                  <div className="col-lg-6 mb-3">
                    <div>
                      <label htmlFor="pan" className="fs-13px mb-2">
                        PAN Number
                      </label>
                      <input
                        type="text"
                        name="pan"
                        value={formik?.values?.pan || ''}
                        onChange={formik?.handleChange}
                        placeholder="AAKCG0085A"
                        className="bg-transparent form-control"
                        style={isFormFieldValid(formik, 'pan') ? { border: '1px solid red' } : {}}
                      />
                      {getFormErrorMessage(formik, 'pan')}
                    </div>
                  </div>
                  <div className="col-lg-12 pt-3">
                    <div className="d-flex align-items-center gap-3">
                      <button
                        type="button"
                        className="button__black"
                        onClick={formik?.handleSubmit}
                      >
                        Save
                      </button>
                      <button type="button" className="button__white" onClick={onClose}>
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {show && <div className="modal-backdrop show" />}
    </>
  );
}

export default EditAddressModal;
