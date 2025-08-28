import React, { useEffect, useState } from 'react';
import moment from 'moment';
import Calendars from '../../../common/components/forms/Calendars';
import {
  getFormErrorMessage,
  handleKeyPressForNumber,
  isFormFieldValid,
} from '../../../common/helpers/utils';

function CarrierAddPlanRateSetValue({
  show,
  onClose,
  formik,
  cities,
  states,
  countries,
  rateSheetDetails,
}) {
  const [toggle, setToggle] = useState(false);

  const handleClose = () => {
    formik.resetForm();
    setToggle(false);
    onClose({ isVisible: false, type: '' });
  };

  useEffect(() => {
    if (rateSheetDetails) {
      formik.setFieldValue('country', rateSheetDetails?.country);
      formik.setFieldValue('state', rateSheetDetails?.state);
      formik.setFieldValue('areaCode', rateSheetDetails?.areaCode);
      if (formik?.values?.selectField === 'buy_rate') {
        formik.setFieldValue('startPulse', rateSheetDetails?.buy?.startPluse);
        formik.setFieldValue('nextPulse', rateSheetDetails?.buy?.nextPulse);
        formik.setFieldValue('setValueTo', rateSheetDetails?.buy?.rate);
        formik.setFieldValue('effectiveDate', rateSheetDetails?.buy?.effectiveDate);
      } else if (formik?.values?.selectField === 'sell_rate') {
        formik.setFieldValue('startPulse', rateSheetDetails?.sell?.startPluse);
        formik.setFieldValue('nextPulse', rateSheetDetails?.sell?.nextPulse);
        formik.setFieldValue('setValueTo', rateSheetDetails?.sell?.rate);
        formik.setFieldValue('effectiveDate', rateSheetDetails?.sell?.effectiveDate);
      }
    }
  }, [formik?.values?.selectField, rateSheetDetails]);

  const isDisabled = (type) => {
    const { state, city, areaCode } = formik.values;
    if (type === 'state') {
      return state === '';
    }
    if (type === 'city') {
      return city === '';
    }
    if (type === 'area') {
      return areaCode === '';
    }
    return false;
  };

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
              aria-label="Close"
              onClick={() => {
                handleClose();
              }}
            />
          </div>
        </div>
        <div className="offcanvas-body p-23px pt-0px">
          <div className="scroll-canvas">
            <div>
              <label className="text-primary mb-2">Select field</label>
              <div
                className="select"
                style={isFormFieldValid(formik, 'selectField') ? { border: '1px solid red' } : {}}
              >
                <div
                  className="selectBtn"
                  data-type="firstOption"
                  onClick={() => {
                    setToggle(!toggle);
                  }}
                >
                  {formik.values.selectField === 'buy_rate'
                    ? 'Buying Rate'
                    : 'Selling Rate' || '-No select field-'}
                </div>
                <div
                  className={`selectDropdown ${toggle ? 'toggle' : ''}`}
                  style={toggle ? { zIndex: '10' } : {}}
                >
                  <div
                    className="option"
                    data-type="firstOption"
                    onClick={() => {
                      setToggle(false);
                      formik.setFieldValue('selectField', 'buy_rate');
                      formik.setFieldValue('startPulse', rateSheetDetails?.buy?.startPluse);
                      formik.setFieldValue('nextPulse', rateSheetDetails?.buy?.nextPulse);
                      formik.setFieldValue('setValueTo', rateSheetDetails?.buy?.rate);
                      formik.setFieldValue('effectiveDate', rateSheetDetails?.buy?.effectiveDate);
                    }}
                  >
                    Buying Rate
                  </div>
                  <div
                    className="option"
                    data-type="secondOption"
                    onClick={() => {
                      setToggle(false);
                      formik.setFieldValue('selectField', 'sell_rate');
                      formik.setFieldValue('startPulse', rateSheetDetails?.sell?.startPluse);
                      formik.setFieldValue('nextPulse', rateSheetDetails?.sell?.nextPulse);
                      formik.setFieldValue('setValueTo', rateSheetDetails?.sell?.rate);
                      formik.setFieldValue('effectiveDate', rateSheetDetails?.sell?.effectiveDate);
                    }}
                  >
                    Selling Rate
                  </div>
                </div>
              </div>
            </div>
            {getFormErrorMessage(formik, 'selectField')}

            <div>
              <div className="d-flex align-items-center justify-content-between">
                <p className="mb-1 fs-13px">Set Value To</p>
              </div>
              <input
                type="text"
                className="form-control bg-white"
                id="setRate"
                placeholder="Enter value"
                name="setValueTo"
                style={isFormFieldValid(formik, 'setValueTo') ? { border: '1px solid red' } : {}}
                onChange={(e) => {
                  formik.setFieldValue('setValueTo', e?.target?.value);
                }}
                value={formik.values.setValueTo || ''}
              />
              {getFormErrorMessage(formik, 'setValueTo')}
            </div>
            <div>
              <div className="d-flex align-items-center justify-content-between mt-3">
                <p className="mb-1 fs-13px">Start Pulse(S)</p>
              </div>
              <input
                type="text"
                className="form-control bg-white"
                id="pulse"
                placeholder="Enter start pulse sec"
                name="startPulse"
                style={isFormFieldValid(formik, 'startPulse') ? { border: '1px solid red' } : {}}
                onChange={(e) => {
                  formik.setFieldValue('startPulse', parseInt(e?.target?.value, 10));
                }}
                value={formik.values.startPulse || ''}
                onKeyPress={handleKeyPressForNumber}
              />
              {getFormErrorMessage(formik, 'startPulse')}
            </div>
            <div>
              <div className="d-flex align-items-center justify-content-between mt-3">
                <p className="mb-1 fs-13px">Next Pulse(S)</p>
              </div>
              <input
                type="text"
                className="form-control bg-white"
                id="pulse"
                placeholder="Enter next pulse sec"
                name="nextPulse"
                style={isFormFieldValid(formik, 'nextPulse') ? { border: '1px solid red' } : {}}
                onChange={(e) => {
                  formik.setFieldValue('nextPulse', parseInt(e?.target?.value, 10));
                }}
                value={formik.values.nextPulse || ''}
                onKeyPress={handleKeyPressForNumber}
              />
              {getFormErrorMessage(formik, 'nextPulse')}
            </div>
            <div className="mt-3">
              <label htmlFor="effectiveDate" className="form-label">
                Effective On
              </label>
              <div className="dropup">
                <div
                  className="input-group calendar-drop mb-3"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <input
                    type="text"
                    className="form-control bg-white border-end-0"
                    placeholder="Enter date"
                    style={
                      isFormFieldValid(formik, 'effectiveDate') ? { border: '1px solid red' } : {}
                    }
                    value={
                      (formik.values.effectiveDate &&
                        moment(formik.values.effectiveDate).format('DD/MM/YYYY')) ||
                      ''
                    }
                    onChange={(e) => {
                      formik.setFieldValue('effectiveDate', e.target.value);
                    }}
                    onKeyPress={handleKeyPressForNumber}
                  />
                  <a
                    href="#/"
                    role="button"
                    className="input-group-text bg-white"
                    id="basic-addon2"
                    style={
                      isFormFieldValid(formik, 'effectiveDate') ? { border: '1px solid red' } : {}
                    }
                  >
                    <img src="/assets/date-icon.svg" alt="" />
                  </a>
                </div>
                <ul className="dropdown-menu drop-calendar ms-3 p-0">
                  <div className="bg-blue-active rounded-top p-3 text-white">
                    <p className="fw-bolder fs-12px mb-0">SELECT DATE</p>
                    <p className="fw-medium fs-14px mb-0">{moment().format('ddd, MMM D')}</p>
                  </div>
                  <div className="p-2">
                    <Calendars
                      defaultYear={moment().year()}
                      defaultMonth={moment().month()}
                      defaultDay={moment().date()}
                      onChange={(date) => {
                        formik.setFieldValue('effectiveDate', date);
                      }}
                    />
                  </div>
                  <div className="bg-pattens-blue rounded-bottom p-3 text-white">
                    <div className="modal-footer d-flex justify-content-start border-0">
                      <button
                        type="button"
                        id="emailSend"
                        className="assign-ticket btn bg-black fw-medium fs-12px text-white px-2 py-2"
                      >
                        Done
                      </button>

                      <button
                        type="button"
                        className="calendar-close fs-12px d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-2 py-2 ms-3"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                </ul>
                {getFormErrorMessage(formik, 'effectiveDate')}
              </div>
            </div>
            <div>
              <div className="d-flex flex-column mt-3 filter-title">
                <p className="mb-0 text-secondary fs-13px mb-2">Apply value to records filter by</p>
                <div className="dropdown-center">
                  <button
                    className="form-control w-100 form-select text-start bg-white py-12px mb-4"
                    type="button"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                    onClick={(e) => {
                      e.preventDefault();
                    }}
                  >
                    {formik.values.applySetValueFilterByType || '-No filter applied-'}
                  </button>

                  <ul
                    className="dropdown-menu dropdown-plan-filter shadow-6 p-3 mx-auto"
                    style={{ width: '99%' }}
                  >
                    <div className="d-flex flex-column">
                      <p className="mb-1">Select field</p>
                      <select
                        className="select-field-plan form-plan form-select select w-auto form-select-custom role bg-transparent"
                        aria-label="Default select example"
                        name="applySetValueFilterByType"
                        value={formik.values.applySetValueFilterByType || 'select'}
                        onChange={(e) => {
                          formik.setFieldValue('applySetValueFilterByType', e.target.value);
                        }}
                        style={
                          isFormFieldValid(formik, 'applySetValueFilterByType')
                            ? { border: '1px solid red' }
                            : {}
                        }
                      >
                        <option value="select" disabled>
                          Select
                        </option>
                        <option value="city">City</option>
                        <option value="state">State</option>
                        <option value="areaCode">Area code</option>
                      </select>
                      {getFormErrorMessage(formik, 'applySetValueFilterByType')}
                    </div>

                    <div className="d-flex flex-column">
                      <div className="city-state">
                        {formik.values.applySetValueFilterByType === 'city' && (
                          <>
                            <p className="mb-1">Select Country</p>
                            <select
                              className="form-select form-plan select w-100 form-select-custom role bg-transparent"
                              aria-label="Default select example"
                              name="country"
                              value={formik.values.country || 'select'}
                              onChange={(e) => {
                                formik.setFieldValue('country', parseInt(e.target.value, 10));
                              }}
                              style={
                                isFormFieldValid(formik, 'country')
                                  ? { border: '1px solid red' }
                                  : {}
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
                            <p className="mb-1">Select State</p>
                            <select
                              className="form-select form-plan select w-100 form-select-custom role bg-transparent"
                              aria-label="Default select example"
                              name="state"
                              value={formik.values.state || 'select'}
                              onChange={(e) => {
                                formik.setFieldValue('state', parseInt(e.target.value, 10));
                              }}
                              style={
                                isFormFieldValid(formik, 'state') ? { border: '1px solid red' } : {}
                              }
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
                            <p className="mb-1">Select City</p>
                            <select
                              className="form-select form-plan select w-100 form-select-custom role bg-transparent"
                              aria-label="Default select example"
                              name="city"
                              value={formik.values.city || 'select'}
                              onChange={(e) => {
                                formik.setFieldValue('city', parseInt(e.target.value, 10));
                              }}
                              style={
                                isFormFieldValid(formik, 'city') ? { border: '1px solid red' } : {}
                              }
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
                          </>
                        )}
                        {getFormErrorMessage(formik, 'city')}

                        {formik.values.applySetValueFilterByType === 'state' && (
                          <>
                            <p className="mb-1">Select Country</p>
                            <select
                              className="form-select form-plan select w-100 form-select-custom role bg-transparent"
                              aria-label="Default select example"
                              name="country"
                              value={formik.values.country || 'select'}
                              onChange={(e) => {
                                formik.setFieldValue('country', parseInt(e.target.value, 10));
                              }}
                              style={
                                isFormFieldValid(formik, 'country')
                                  ? { border: '1px solid red' }
                                  : {}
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
                            <p className="mb-1">Select State</p>
                            <select
                              className="form-select form-plan select w-100 form-select-custom role bg-transparent"
                              aria-label="Default select example"
                              name="state"
                              value={formik.values.state || 'select'}
                              onChange={(e) => {
                                formik.setFieldValue('state', parseInt(e.target.value, 10));
                              }}
                              style={
                                isFormFieldValid(formik, 'state') ? { border: '1px solid red' } : {}
                              }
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
                          </>
                        )}
                        {getFormErrorMessage(formik, 'state')}
                      </div>
                      {formik.values.applySetValueFilterByType === 'areaCode' && (
                        <div className="area-code-sec">
                          <div className="form-group w-100 mb-2">
                            <label className="text-primary mb-1" htmlFor="code">
                              Area code
                            </label>
                            <input
                              type="text"
                              className="form-control bg-white"
                              id="areaCode"
                              name="areaCode"
                              placeholder="Enter code"
                              value={formik?.values?.areaCode}
                              onChange={(e) => {
                                formik.setFieldValue('areaCode', e.target.value);
                              }}
                              style={
                                isFormFieldValid(formik, 'areaCode')
                                  ? { border: '1px solid red' }
                                  : {}
                              }
                            />
                            {getFormErrorMessage(formik, 'areaCode')}
                          </div>
                        </div>
                      )}

                      <div className="setting-buttons d-flex align-items-end mt-2">
                        <button
                          id="filterApplyBtn"
                          type="button"
                          className="filterApplyBtn btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px"
                          disabled={isDisabled(formik.values.applySetValueFilterByType)}
                          onClick={(e) => {
                            e.preventDefault();
                          }}
                        >
                          Apply
                        </button>
                        <a
                          href="/#"
                          id=""
                          className="clear-filter d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px ms-3"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            formik.setFieldValue('areaCode', '');
                            formik.setFieldValue('country', '');
                            formik.setFieldValue('state', '');
                            formik.setFieldValue('city', '');
                            formik.setFieldValue('applySetValueFilterByType', '');
                            // formik.setFieldValue('startPulse', '');
                            // formik.setFieldValue('nextPulse', '');
                            // formik.setFieldValue('effectiveDate', '');
                          }}
                        >
                          Clear
                        </a>
                      </div>
                    </div>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="d-flex justify-content-start align-items-center gap-3 border-0 ps-0 mt-3">
            <div className="text-white">
              <a
                href="#/"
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

export default CarrierAddPlanRateSetValue;
