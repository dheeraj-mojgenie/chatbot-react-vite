/* eslint-disable function-paren-newline */
/* eslint-disable implicit-arrow-linebreak */
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Input from '../../../../common/components/forms/Input';
import CheckboxTickChat from '../../../../common/components/forms/CheckboxTIckChat';
import ButtonToast from '../../../../common/components/toast/ButtonToast';
import ButtonWhiteModalCancel from '../../../ChatWidget/components/ButtonWhiteModalCancel';
import {
  getFormErrorMessage,
  handleKeyPressForNumber,
  isFormFieldValid,
} from '../../../../common/helpers/utils';
import NoMatchingRecords from '../../../../common/components/NoMatchingRecords';
import SearchWithBorder from '../../../../common/components/common/SearchWithBorder';

function VendorViewCarriersManager({
  show,
  type,
  carrierName,
  formik,
  setShow,
  allCarrierGroups = [],
  isLoading,
  batchList = [],
  // countries = [],
}) {
  const temp = [];
  const selectboxRef = useRef(null);
  const dropdownMenuRef = useRef(null);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [key, setKey] = useState('');
  const [searchResult, setSearchResult] = useState([]);
  const [isAllSelected, setIsAllSelected] = useState(false);
  const [isDropDownOpen, setIsDropDownOpen] = useState(false);

  const handleClose = () => {
    setIsAllSelected(false);
    setKey('');
    setShow({
      isVisible: false,
      type: '',
    });
    formik.resetForm();
  };

  const handleSearch = () => {
    const matchingNames = batchList?.filter((batch) =>
      batch.attributes.name.toLowerCase().includes(key.toLowerCase())
    );
    setSearchResult(matchingNames);
  };

  const handleBatchIdSelection = (batchId) => {
    const index = formik?.values?.batch?.findIndex(
      (obj) => parseInt(obj.id, 10) === parseInt(batchId, 10)
    );
    if (index === -1) {
      const newArray = [...formik.values.batch];
      newArray.push({ type: 'telephony_vendor_batches', id: parseInt(batchId, 10) });
      formik.setFieldValue('batch', newArray);
    } else {
      formik?.values?.batch?.splice(index, 1);
    }
  };

  useEffect(() => {
    if (key) {
      handleSearch();
    }
  }, [key]);

  useEffect(() => {
    if (isAllSelected) {
      batchList?.map((e) => {
        temp.push({ type: 'telephony_vendor_batches', id: parseInt(e?.id, 10) });
        return null;
      });
      formik.setFieldValue('batch', temp);
    } else {
      formik.setFieldValue('batch', []);
    }
  }, [isAllSelected]);

  useEffect(() => {
    if (show === false) {
      setIsAllSelected(false);
    }
  }, [show]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectboxRef?.current && !selectboxRef?.current.contains(event?.target)) {
        setIsDropDownOpen(false);
        if (dropdownMenuRef.current) {
          dropdownMenuRef.current.scrollTop = 0;
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [selectboxRef, dropdownMenuRef, isDropDownOpen]);

  const getSelectedItems = () =>
    formik.values?.batch
      .map((batch) => {
        const selectedLot = batchList.find(
          (item) => parseInt(item.id, 10) === parseInt(batch?.id, 10)
        );
        return selectedLot ? selectedLot.attributes.name : '';
      })
      .join(', ');

  return (
    <>
      <div
        className="modal "
        tabIndex="-1"
        id="newCarrierModal"
        style={show ? { display: 'block' } : { display: 'none' }}
      >
        <div className="modal-dialog modal-lg">
          <div className="modal-content border-0 p-lg-4 p-2">
            <div className="modal-header border-0 d-flex align-items-start justify-content-center ">
              <h4 className="modal-title text-dark fw-medium fs-15px">
                {type} Carrier{' '}
                <span className="fw-normal text-secondary">
                  {`(Carrier group: ${carrierName})`}
                </span>
              </h4>
              <a
                href="#/"
                type="button"
                className="btn-close"
                onClick={(e) => {
                  e.preventDefault();
                  handleClose();
                }}
              />
            </div>
            <div className="modal-body pt-1">
              <div className="row d-flex">
                <div className="col-lg-6">
                  <Input
                    label="Carrier Name"
                    id="carrierName"
                    placeholder="Enter Carrier Name"
                    type="text"
                    disabled=""
                    name="carrierName"
                    onChange={formik.handleChange}
                    value={formik?.values?.carrierName}
                    style={
                      isFormFieldValid(formik, 'carrierName') ? { border: '1px solid red' } : {}
                    }
                  />
                  {getFormErrorMessage(formik, 'carrierName')}
                  <div className="mt-3">
                    <Input
                      label="Carrier Region"
                      id="carrierName"
                      placeholder="Enter carrier region"
                      type="text"
                      disabled=""
                      name="carrierRegion"
                      onChange={formik.handleChange}
                      value={formik?.values?.carrierRegion}
                      style={
                        isFormFieldValid(formik, 'carrierRegion') ? { border: '1px solid red' } : {}
                      }
                    />
                    {getFormErrorMessage(formik, 'carrierRegion')}
                    {/* <div className="mt-3">
                      <label className="mb-1">Carrier Region</label>
                      <select
                        className="form-select bg-white"
                        aria-label="Default select example"
                        name="carrierRegion"
                        onChange={(e) => {
                          formik.setFieldValue('carrierRegion', e?.target?.value);
                        }}
                        value={formik?.values?.carrierRegion || 'select'}
                        style={
                          isFormFieldValid(formik, 'carrierRegion')
                            ? { border: '1px solid red' }
                            : {}
                        }
                      >
                        <option value="select" disabled>
                          select
                        </option>
                        {countries?.length > 0 &&
                          countries?.map((country) => (
                            <option key={country?.id} value={country?.attributes?.name}>
                              {country?.attributes?.name}
                            </option>
                          ))}
                      </select>
                      {getFormErrorMessage(formik, 'carrierRegion')}
                    </div> */}
                  </div>
                </div>
                <div className="col-lg-6">
                  <div>
                    <label className="mb-1">Carrier Group</label>
                    <select
                      className="form-select"
                      aria-label="Default select example"
                      name="carrierGroup"
                      onChange={(e) => {
                        formik.setFieldValue('carrierGroup', parseInt(e?.target?.value, 10));
                      }}
                      value={formik?.values?.carrierGroup || 'select'}
                      style={
                        isFormFieldValid(formik, 'carrierGroup') ? { border: '1px solid red' } : {}
                      }
                      disabled
                    >
                      {allCarrierGroups?.length > 0 &&
                        allCarrierGroups?.map((group) => (
                          <option key={group?.id} value={group?.id}>
                            {group?.attributes?.name}
                          </option>
                        ))}
                    </select>
                    {getFormErrorMessage(formik, 'carrierGroup')}
                  </div>

                  <div className="mt-3">
                    <div className="d-flex flex-column w-100" ref={selectboxRef}>
                      <p className="mb-0 text-primary fs-13px mb-1 mt-lg-0 mt-3">
                        Batch <span className="text-secondary">(Optional)</span>
                      </p>
                      <div className="dropdown-center">
                        <button
                          className="form-control w-100 form-select text-start bg-white"
                          type="button"
                          style={
                            isFormFieldValid(formik, 'batch') ? { border: '1px solid red' } : {}
                          }
                          onClick={(e) => {
                            e.preventDefault();
                            setIsDropDownOpen(!isDropDownOpen);
                          }}
                        >
                          <div className="d-flex gap-2">
                            <span className="p-1">
                              {formik.values?.batch?.length > 0
                                ? getSelectedItems()
                                : '-Select batch(s)-'}
                            </span>
                          </div>
                        </button>

                        <ul
                          className={`dropdown-menu w-100 shadow-6 pb-2 p-3 ${
                            isDropDownOpen ? 'show' : 'd-none'
                          }`}
                        >
                          <div className="d-flex justify-content-between gap-3">
                            <div className="w-100">
                              <SearchWithBorder
                                searchTerm={key}
                                onChange={(e) => {
                                  setKey(e.target.value);
                                }}
                                clearBtn={(e) => setKey(e)}
                              />
                            </div>
                            <div className="d-flex align-items-end">
                              <Link
                                to="/comm-telephony/vendor-batch/"
                                role="button"
                                className="bg-black d-flex align-items-center justify-content-center h-6 w-6 rounded"
                              >
                                <img src="/assets/plus-icon.svg" alt="" />
                              </Link>
                            </div>
                          </div>

                          <div
                            className="scroll-custom scroll-custom-dropdown"
                            ref={dropdownMenuRef}
                          >
                            {key === '' ? (
                              <li className="mt-2">
                                <a
                                  href="/#"
                                  className="dropdown-item-outside py-3 px-2 d-flex"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    setIsAllSelected(!isAllSelected);
                                  }}
                                  style={{ color: '#212529' }}
                                >
                                  <div className="check-box ">
                                    <input
                                      type="checkbox"
                                      id="batch-11"
                                      checked={batchList?.length === formik.values.batch?.length}
                                      onChange={() => {}}
                                    />
                                    <label className="text-primary mb-0" htmlFor="batch-11" />
                                  </div>
                                  Select All
                                </a>
                              </li>
                            ) : null}
                            {(key !== '' ? searchResult : batchList)?.map((batch, index) => (
                              <li key={index}>
                                <a
                                  href="/#"
                                  className="dropdown-item-outside py-3 px-2 d-flex"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    handleBatchIdSelection(batch.id);
                                  }}
                                  style={{ color: '#212529' }}
                                  key={index}
                                >
                                  <div className="check-box ">
                                    <input
                                      type="checkbox"
                                      id="batch-22"
                                      onClick={() => {}}
                                      checked={formik.values?.batch?.find(
                                        (e) => e?.id === parseInt(batch.id, 10)
                                      )}
                                    />
                                    <label className="text-primary mb-0" htmlFor="batch-22" />
                                  </div>
                                  {batch?.attributes?.name}
                                </a>
                              </li>
                            ))}
                            {key !== '' && searchResult?.length === 0 ? (
                              <NoMatchingRecords />
                            ) : null}
                          </div>
                        </ul>
                        {getFormErrorMessage(formik, 'batch')}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="pb-4 rounded bg-input-gray p-3 mt-4">
                <div className="row">
                  <div className="col-lg-6 col-sm-6">
                    <Input
                      label="Carrier IP"
                      id="carrierName"
                      placeholder="00:00:00:00"
                      type="text"
                      disabled=""
                      name="carrierIp"
                      onChange={formik.handleChange}
                      value={formik?.values?.carrierIp}
                      style={
                        isFormFieldValid(formik, 'carrierIp') ? { border: '1px solid red' } : {}
                      }
                    />
                    {getFormErrorMessage(formik, 'carrierIp')}
                  </div>
                  <div className="col-lg-6 col-sm-6">
                    <Input
                      label="Carrier Port"
                      id="carrierName"
                      placeholder="Enter port"
                      type="text"
                      disabled=""
                      name="carrierPort"
                      onChange={formik.handleChange}
                      value={formik?.values?.carrierPort}
                      style={
                        isFormFieldValid(formik, 'carrierPort') ? { border: '1px solid red' } : {}
                      }
                      onKeyPress={handleKeyPressForNumber}
                    />
                    {getFormErrorMessage(formik, 'carrierPort')}
                  </div>
                </div>
              </div>
              <div className="pb-4 rounded bg-input-gray px-4 mt-3 pt-4">
                <div className="d-flex align-items-center justify-content-between">
                  <h6 className="mb-0 text-primary">
                    Carrier Credentials <span className="text-secondary fw-normal">(Optional)</span>
                  </h6>
                  <CheckboxTickChat
                    checkid="carrierEdit"
                    title=""
                    onChange={() => {}}
                    onClick={() => {
                      formik.setFieldValue(
                        'isCarrierCredentialsActive',
                        !formik?.values?.isCarrierCredentialsActive
                      );
                    }}
                    active={formik?.values?.isCarrierCredentialsActive}
                  />
                </div>
                <div
                  className={`row creditials-fileds ${
                    formik?.values?.isCarrierCredentialsActive ? '' : 'd-none'
                  }`}
                >
                  <div className="col-lg-6 col-sm-6 mt-2">
                    <Input
                      label="Username"
                      id="userName"
                      placeholder="Enter username"
                      type="text"
                      disabled=""
                      name="username"
                      onChange={(e) => {
                        formik.setFieldValue('username', e.target.value);
                      }}
                      value={formik?.values?.username}
                      style={
                        isFormFieldValid(formik, 'username') ? { border: '1px solid red' } : {}
                      }
                    />
                    {getFormErrorMessage(formik, 'username')}
                  </div>
                  <div className="col-lg-6 col-sm-6">
                    <div className="form-group form-custom-group">
                      <label className="mt-2 mb-1" htmlFor="group">
                        Password
                      </label>
                      <div className="input-group">
                        <input
                          className="form-control bg-white border-end-0"
                          id="confirmPassword"
                          type={isPasswordVisible ? 'text' : 'password'}
                          name="password"
                          placeholder="Enter password"
                          onChange={(e) => {
                            formik.setFieldValue('password', e.target.value.trim());
                          }}
                          value={formik?.values?.password}
                          style={
                            isFormFieldValid(formik, 'password') ? { border: '1px solid red' } : {}
                          }
                        />
                        <span
                          className="input-group-text bg-transparent confirm-password-showhide"
                          onClick={() => {
                            setIsPasswordVisible(!isPasswordVisible);
                          }}
                          style={
                            isFormFieldValid(formik, 'password') ? { border: '1px solid red' } : {}
                          }
                        >
                          <i
                            className={
                              isPasswordVisible
                                ? 'fa trigger-password pwd-toggle fa-eye'
                                : 'fa fa-eye-slash trigger-password pwd-toggle'
                            }
                            aria-hidden="true"
                            style={{ width: '16px' }}
                          />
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
                    checkid="activeId"
                    title=""
                    onChange={() => {}}
                    onClick={() => {
                      formik.setFieldValue('enable', !formik?.values?.enable);
                    }}
                    active={formik?.values?.enable}
                  />
                </div>
              </div>

              <div className="modal-footer border-0 justify-content-start p-0 d-flex gap-2 mt-3">
                <ButtonToast
                  text={isLoading ? 'Adding...' : 'Add Carrier'}
                  btnID="createCarrier"
                  onClick={(e) => {
                    e.stopPropagation();
                    setKey('');
                    formik.handleSubmit();
                  }}
                  disabled={isLoading}
                />
                <ButtonWhiteModalCancel
                  text="Cancel"
                  onCancel={() => {
                    handleClose();
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="offcanvas-backdrop fade show" style={show ? {} : { display: 'none' }} />
    </>
  );
}

export default VendorViewCarriersManager;
