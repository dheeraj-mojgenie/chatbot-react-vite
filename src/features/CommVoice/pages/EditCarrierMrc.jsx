import React, { useState } from 'react';
import Input from '../../ChatWidget/components/InputLabel';
import ButtonToast from '../../ChatWidget/components/ButtonToast';
import ButtonWhiteModalCancel from '../components/ButtonWhiteModalCancel';
import {
  getFormErrorMessage,
  handleKeyPressForNumber,
  isFormFieldValid,
} from '../../../common/helpers/utils';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import CheckboxTickChat from '../../../common/components/forms/CheckboxTIckChat';

function EditCarrierMrc({
  onClose,
  show,
  groupName = '',
  allCarrierGroups = [],
  CarrierBatchs = [],
  formik,
  dataSubmitting,
  countries = [],
}) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleClose = () => {
    formik?.resetForm();
    onClose();
  };

  return (
    <>
      <div className={`modal ${show ? 'show' : ''}`} tabIndex="-1" style={{ display: show ? 'block' : 'none' }}>
        <div className="modal-dialog modal-lg modal-dialog-scrollable">
          <div className="modal-content p-lg-4 p-2 border-0">
            <div className="modal-header border-0 pb-0">
              <h4 className="modal-title text-dark fw-medium fs-15px">
                Edit Carrier - <span className="text-secondary fw-normal">{groupName}</span>
              </h4>
              <button type="button" className="btn-close" data-bs-dismiss="modal" onClick={handleClose} />
            </div>

            <div className="modal-body pt-1 border-0">
              <div className="row d-flex">
                <div className="col-lg-6">
                  <div className="flex flex-column gap-2 mb-3 mb-lg-0">
                    <Input
                      label="Carrier Name"
                      id="carrierName"
                      type="text"
                      placeholder="Enter carrier name"
                      onChange={formik?.handleChange}
                      value={formik?.values?.carrierName}
                      style={isFormFieldValid(formik, 'carrierName') ? { border: '1px solid red' } : {}}
                    />
                    {getFormErrorMessage(formik, 'carrierName')}
                  </div>

                  <label className="mb-1">Carrier Region</label>
                  <select
                    className="form-select bg-white"
                    aria-label="Default select example"
                    name="carrierRegion"
                    onChange={(e) => formik.setFieldValue('carrierRegion', e.target.value)}
                    value={formik.values.carrierRegion || 'select'}
                    style={isFormFieldValid(formik, 'carrierRegion') ? { border: '1px solid red' } : {}}
                  >
                    <option value="select" disabled>
                      -Select region-
                    </option>
                    {countries.map((country) => (
                      <option value={country.attributes.name} key={country.id}>
                        {country.attributes.name}
                      </option>
                    ))}
                  </select>
                  {getFormErrorMessage(formik, 'carrierRegion')}
                </div>

                <div className="col-lg-6 mt-4">
                  <label className="mb-1">Carrier Group</label>
                  <select
                    className="form-select bg-white"
                    aria-label="Default select example"
                    name="carrierGroup"
                    onChange={(e) => formik.setFieldValue('carrierGroup', parseInt(e.target.value, 10))}
                    value={formik.values.carrierGroup || ''}
                    style={isFormFieldValid(formik, 'carrierGroup') ? { border: '1px solid red' } : {}}
                  >
                    <option value="" disabled>
                      Choose an option
                    </option>
                    {allCarrierGroups?.map((group) => (
                      <option key={group.id} value={group.id}>
                        {group.attributes.name}
                      </option>
                    ))}
                  </select>
                  {getFormErrorMessage(formik, 'carrierGroup')}

                  <div className="flex flex-column gap-2">
                    <div className="mt-0">
                      <div className="d-flex flex-column w-100">
                        <p className="mb-0 text-secondary fs-13px mb-1 mt-lg-0 mt-3">
                          Batch <span className="text-secondary">(optional)</span>
                        </p>
                        <div className="dropdown-center">
                          <button
                            className="form-control w-100 form-select text-start bg-white"
                            type="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                          >
                            <div className="d-flex gap-2">
                              <span className="p-1">-Select batch(s)-</span>
                            </div>
                          </button>

                          <ul className="dropdown-menu w-100 shadow-6 pb-2 p-3">
                            {CarrierBatchs?.length !== 0 && (
                            <div className="d-flex justify-content-between gap-3">
                              <div className="w-100">
                                <SearchWithBorder
                                  placeholderText="Search batch"
                                  onChange={(e) => e.preventDefault()}
                                  clearBtn={() => {}}
                                />
                              </div>
                              <div className="d-flex align-items-end">
                                <a
                                  href="/comm-telephony/vendor-batch/"
                                  role="button"
                                  className="bg-black d-flex align-items-center justify-content-center h-6 w-6 rounded"
                                >
                                  <img src="/assets/plus-icon.svg" alt="" />
                                </a>
                              </div>
                            </div>
                            )}
                            <div className="scroll-custom scroll-custom-dropdown">
                              {CarrierBatchs?.length !== 0 && (
                              <li className="mt-2">
                                <a href="#/" className="dropdown-item-outside py-2 px-2 d-flex">
                                  <div className="check-box">
                                    <input type="checkbox" id="batch-11" />
                                    <label className="text-primary mb-0" htmlFor="batch-11">
                                      Select All
                                    </label>
                                  </div>
                                </a>
                              </li>
                              )}
                              {CarrierBatchs?.map((batch) => (
                                <li>
                                  <a href="#/" className="dropdown-item-outside py-2 px-2 d-flex">
                                    <div className="check-box">
                                      <input type="checkbox" id="batch-22" />
                                      <label className="text-primary mb-0" htmlFor="batch-22">
                                        Batch-34{batch}
                                      </label>
                                    </div>
                                  </a>
                                </li>
                              ))}
                              {/* {CarrierBatchs?.length === 0 && (
                              <div
                                className="search-carrier rounded-1"
                                style={{
                                  minWidth: '100%',
                                  display: 'flex',
                                  justifyContent: 'center',
                                  alignItems: 'center',
                                  background: '#ebefff',
                                  fontWeight: '600',
                                }}
                              >
                                <span> NO RESULT FOUND</span>
                              </div>
                              )} */}
                            </div>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pb-4 rounded bg-light-blue2 px-4 mt-3">
                <div className="row">
                  <div className="col-lg-6 col-sm-6">
                    <Input
                      label="Carrier IP"
                      id="carrierIp"
                      type="text"
                      placeholder="00.00.00.00"
                      name="carrierIp"
                      onChange={formik?.handleChange}
                      value={formik?.values?.carrierIp}
                      style={isFormFieldValid(formik, 'carrierIp') ? { border: '1px solid red' } : {}}
                    />
                    {getFormErrorMessage(formik, 'carrierIp')}
                  </div>
                  <div className="col-lg-6 col-sm-6">
                    <Input
                      label="Carrier Port"
                      id="carrierPort"
                      type="text"
                      name="carrierPort"
                      placeholder="Enter carrier port"
                      onChange={formik?.handleChange}
                      value={formik?.values?.carrierPort}
                      style={isFormFieldValid(formik, 'carrierPort') ? { border: '1px solid red' } : {}}
                      onKeyPress={handleKeyPressForNumber}
                    />
                    {getFormErrorMessage(formik, 'carrierPort')}
                  </div>
                </div>
              </div>

              <div className="pb-4 rounded bg-light-blue2 px-4 mt-3 pt-4">
                <div className="d-flex align-items-center justify-content-between">
                  <h6 className="">Carrier Credentials</h6>
                  <CheckboxTickChat
                    checkid="credToggle"
                    title=""
                    onChange={() => {}}
                    onClick={() => formik?.setFieldValue('isCarrierCredentialsActive', !formik?.values?.isCarrierCredentialsActive)}
                    checked={formik?.values?.isCarrierCredentialsActive}
                  />
                </div>
                <div
                  className={`row creditials-fileds show ${
                    formik?.values?.isCarrierCredentialsActive ? '' : 'd-none'
                  }`}
                >
                  <div className="col-lg-6 col-sm-6">
                    <Input
                      label="Username"
                      type="text"
                      placeholder="Enter username"
                      name="userName"
                      onChange={formik?.handleChange}
                      value={formik?.values?.userName}
                      style={isFormFieldValid(formik, 'userName') ? { border: '1px solid red' } : {}}
                    />
                    {getFormErrorMessage(formik, 'userName')}
                  </div>
                  <div className="col-lg-6 col-sm-6">
                    <div className="form-group form-custom-group mt-3">
                      <label className="mt-2 mb-1" htmlFor="password">Password</label>
                      <div className="input-group">
                        <input
                          className="form-control bg-white border-end-0"
                          id="password"
                          type={isPasswordVisible ? 'text' : 'password'}
                          name="password"
                          placeholder="Enter password"
                          onChange={formik?.handleChange}
                          value={formik?.values?.password}
                          style={isFormFieldValid(formik, 'password') ? { border: '1px solid red' } : {}}
                        />
                        <span
                          className="input-group-text bg-transparent confirm-password-showhide"
                          onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                          style={isFormFieldValid(formik, 'password') ? { border: '1px solid red' } : {}}
                        >
                          <i className={`fa ${isPasswordVisible ? 'fa-eye' : 'fa-eye-slash'} trigger-password pwd-toggle`} aria-hidden="true" />
                        </span>
                      </div>
                      {getFormErrorMessage(formik, 'password')}
                    </div>
                  </div>
                </div>
              </div>

              <div className="row mt-3">
                <div className="col-lg-6 d-flex gap-2">
                  <p className="mb-0 d-flex">Enable</p>
                  <CheckboxTickChat
                    name="enable"
                    checkid="enable"
                    title=""
                    onChange={() => {}}
                    onClick={() => formik?.setFieldValue('enable', !formik?.values?.enable)}
                    active={formik?.values?.enable}
                  />
                </div>
              </div>

              <div className="modal-footer border-top-0 justify-content-start px-0">
                <ButtonToast
                  text={dataSubmitting ? 'Adding...' : 'Add Carrier'}
                  btnID="addCarrier"
                  onClick={(e) => {
                    e.preventDefault();
                    formik?.handleSubmit();
                  }}
                  disabled={dataSubmitting}
                />
                <ButtonWhiteModalCancel text="Cancel" onCancel={handleClose} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="offcanvas-backdrop fade show" style={show ? {} : { display: 'none' }} />
    </>
  );
}

export default EditCarrierMrc;
