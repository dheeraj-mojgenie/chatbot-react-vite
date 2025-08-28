/* eslint-disable function-paren-newline */
/* eslint-disable implicit-arrow-linebreak */
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

import Input from '../../../common/components/forms/Input';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import TextArea from '../../../common/components/forms/TextArea';
import { getFormErrorMessage, isFormFieldValid } from '../../../common/helpers/utils';
import ButtonToast from '../../../common/components/toast/ButtonToast';
import ButtonWhiteModalCancel from '../../ChatWidget/components/ButtonWhiteModalCancel';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';

function CarrierAddNewBatchModal({
  show,
  formik,
  carrierName,
  outgoingPlans,
  incomingPlans,
  dataSubmitting,
  lotData,
  onClose,
}) {
  const selectboxRef = useRef(null);
  const dropdownMenuRef = useRef(null);
  const temp = [];
  const [isDropDownOpen, setIsDropDownOpen] = useState(false);
  const [key, setKey] = useState('');
  const [carrierPlanInTerm, setCarrierPlanInTerm] = useState('');
  const [carrierPlanOutTerm, setCarrierPlanOutTerm] = useState('');
  const [isAllSelected, setIsAllSelected] = useState(false);
  const [searchResult, setSearchResult] = useState([]);
  const [searchResultIn, setSearchResultIn] = useState([]);
  const [searchResultOut, setSearchResultOut] = useState([]);

  const [selectedIncomingPlan, setSelectedIncomingPlan] = useState(null);
  const [selectedOutgoingPlan, setSelectedOutgoingPlan] = useState(null);

  const handleClose = () => {
    formik.resetForm();
    setCarrierPlanInTerm('');
    setCarrierPlanOutTerm('');
    setSelectedIncomingPlan('');
    setSelectedOutgoingPlan('');
    onClose();
  };

  useEffect(() => {
    const matchingNames = incomingPlans?.filter((item) =>
      item.attributes.name.toLowerCase().includes(carrierPlanInTerm.toLowerCase())
    );
    setSearchResultIn(matchingNames);
  }, [carrierPlanInTerm]);

  useEffect(() => {
    const matchingNames = outgoingPlans?.filter((item) =>
      item.attributes.name.toLowerCase().includes(carrierPlanOutTerm.toLowerCase())
    );
    setSearchResultOut(matchingNames);
  }, [carrierPlanOutTerm]);

  const handleSearch = () => {
    const matchingNames = lotData?.filter((item) =>
      item.attributes.name.toLowerCase().includes(key.toLowerCase())
    );
    setSearchResult(matchingNames);
  };

  const handleBatchIdSelection = (batchId) => {
    const index = formik?.values?.lots?.findIndex(
      (obj) => parseInt(obj.id, 10) === parseInt(batchId, 10)
    );
    if (index === -1) {
      const newArray = [...formik.values.lots];
      newArray.push({ type: 'telephony_vendor_batches', id: parseInt(batchId, 10) });
      formik.setFieldValue('lots', newArray);
    } else {
      formik?.values?.lots?.splice(index, 1);
    }
  };

  useEffect(() => {
    if (key) {
      handleSearch();
    }
  }, [key]);

  useEffect(() => {
    if (isAllSelected) {
      lotData?.map((e) => {
        temp.push({ type: 'telephony_vendor_batches', id: parseInt(e?.id, 10) });
        return null;
      });

      formik.setFieldValue('lots', temp);
    } else {
      formik.setFieldValue('lots', []);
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
    formik.values?.lots
      ?.map((lots) => {
        const selectedLot = lotData?.find(
          (item) => parseInt(item.id, 10) === parseInt(lots?.id, 10)
        );
        return selectedLot ? selectedLot.attributes.name : '';
      })
      .join(', ');

  return (
    <>
      <div
        className="modal mt-65"
        style={show ? { display: 'block' } : { display: 'none' }}
        tabIndex="-1"
        id="newBatchModal"
      >
        <div className="modal-dialog modal-lg">
          <div className="modal-content border-0">
            <div className="modal-content p-lg-4 p-2">
              {/* <!-- Modal Header --> */}
              <div className="modal-header border-0">
                <div className="d-flex flex-column">
                  <h4 className="modal-title text-dark fw-medium fs-15px">
                    Add Batch - {carrierName}
                  </h4>
                </div>

                <a
                  href="/#"
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  onClick={(e) => {
                    e.preventDefault();
                    handleClose();
                  }}
                />
              </div>

              <div className="modal-body pt-0">
                <div className="row gx-5">
                  <div className="col-lg-6 col-sm-6">
                    <Input
                      label="Batch name"
                      id="batchName"
                      placeholder="Enter batch Name"
                      type="text"
                      name="name"
                      onChange={formik.handleChange}
                      value={formik?.values?.name}
                      style={isFormFieldValid(formik, 'name') ? { border: '1px solid red' } : {}}
                    />
                    {getFormErrorMessage(formik, 'name')}
                  </div>
                  <div className="col-lg-6 col-sm-6">
                    <div className="form-group mt-3">
                      <label className="text-primary mb-1" htmlFor="attachBatch">
                        Carrier
                      </label>
                      <select
                        disabled
                        className="form-control form-select bg-input-gray"
                        id="attachBatch"
                      >
                        <option>{carrierName}</option>
                        <option>-No carrer selected-</option>
                        <option>-No carrer selected-</option>
                        <option>-No batch selected-</option>
                      </select>
                    </div>
                  </div>
                  <div className="col-lg-6 col-sm-6">
                    <div className="mt-3">
                      <div className="d-flex flex-column w-100" ref={selectboxRef}>
                        <p className="mb-0 text-secondary fs-13px mb-1 mt-lg-0 mt-3">Lot</p>
                        <div className="dropdown-center">
                          <button
                            className="form-control w-100 form-select text-start bg-white"
                            type="button"
                            style={
                              isFormFieldValid(formik, 'lots') ? { border: '1px solid red' } : {}
                            }
                            onClick={(e) => {
                              e.preventDefault();
                              setIsDropDownOpen(!isDropDownOpen);
                            }}
                          >
                            <div className="d-flex gap-2">
                              <span className="p-1">
                                {formik.values?.lots?.length > 0
                                  ? getSelectedItems()
                                  : '-Select lots-'}
                              </span>
                            </div>
                          </button>

                          <ul
                            className={`dropdown-menu w-100 shadow-6 pb-2 p-3 ${
                              isDropDownOpen ? 'show' : 'd-none'
                            }`}
                          >
                            <div className="d-flex justify-content-between gap-3 ">
                              <div className="w-100">
                                <SearchWithBorder
                                  placeholderText="Search lot"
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
                                        id="lots"
                                        checked={lotData?.length === formik.values.lots?.length}
                                        onChange={() => {}}
                                      />
                                      <label className="text-primary mb-0" htmlFor="lots-11" />
                                    </div>
                                    Select All
                                  </a>
                                </li>
                              ) : null}

                              {(key !== '' ? searchResult : lotData)?.map((lots, index) => (
                                <li key={index}>
                                  <a
                                    href="/#"
                                    className="dropdown-item-outside py-3 px-2 d-flex"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      handleBatchIdSelection(lots.id);
                                    }}
                                    style={{ color: '#212529' }}
                                    key={index}
                                  >
                                    <div className="check-box ">
                                      <input
                                        type="checkbox"
                                        id="lots"
                                        onClick={() => {}}
                                        checked={formik.values?.lots?.find(
                                          (e) => e?.id === parseInt(lots.id, 10)
                                        )}
                                      />
                                      <label className="text-primary mb-0" htmlFor="lots-22" />
                                    </div>
                                    {lots?.attributes?.name}
                                  </a>
                                </li>
                              ))}
                              {key !== '' && searchResult?.length === 0 ? (
                                <NoMatchingRecords />
                              ) : null}
                            </div>
                          </ul>
                          {/* {getFormErrorMessage(formik, 'lots')} */}
                        </div>
                        {getFormErrorMessage(formik, 'lots')}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-input-gray rounded mt-4 p-4">
                  <div className="row gx-5">
                    <div className="col-lg-6">
                      <div className="d-flex flex-column w-100">
                        <p className="mb-0 text-secondary fs-13px mb-1">Carrier Plan In Package</p>
                        <div className="dropdown-center">
                          <button
                            className="form-control w-100 form-select text-start bg-white"
                            type="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                            style={
                              isFormFieldValid(formik, 'inwardId')
                                ? { border: '1px solid red' }
                                : {}
                            }
                          >
                            <div className="d-flex gap-2">
                              <span className="p-1">
                                {selectedIncomingPlan || '-Select Package-'}
                              </span>
                            </div>
                          </button>

                          <ul className="dropdown-menu w-100 shadow-6 p-3">
                            <div className="d-flex justify-content-between gap-3">
                              <div className="w-100">
                                <SearchWithBorder
                                  placeholderText="Search plan"
                                  searchTerm={carrierPlanInTerm}
                                  onChange={(e) => {
                                    setCarrierPlanInTerm(e.target.value);
                                  }}
                                  clearBtn={(e) => setCarrierPlanInTerm(e)}
                                />
                              </div>
                              <div className="d-flex align-items-end">
                                <div
                                  role="button"
                                  className="bg-black d-flex align-items-center justify-content-center h-5 w-5 rounded"
                                >
                                  <img src="/assets/plus-icon.svg" alt="" />
                                </div>
                              </div>
                            </div>

                            <div className="scroll-custom scroll-custom-flow">
                              {(carrierPlanInTerm !== '' ? searchResultIn : incomingPlans)?.map(
                                (plan, index) => (
                                  <li key={index} className="mt-2">
                                    <a
                                      href="/#"
                                      className="dropdown-item py-3 px-2"
                                      onClick={(e) => {
                                        e.preventDefault();
                                        setSelectedIncomingPlan(plan?.attributes?.name);
                                        formik.setFieldValue('inwardId', plan?.id);
                                      }}
                                    >
                                      {plan?.attributes?.name}
                                    </a>
                                  </li>
                                )
                              )}
                              {carrierPlanInTerm !== '' && searchResultIn?.length === 0 ? (
                                <NoMatchingRecords />
                              ) : null}
                            </div>
                          </ul>
                          {getFormErrorMessage(formik, 'inwardId')}
                        </div>
                      </div>
                    </div>

                    <div className="col-lg-6">
                      <div className="d-flex flex-column w-100">
                        <p className="mb-0 text-secondary fs-13px mb-1">Carrier Plan Out Package</p>
                        <div className="dropdown-center">
                          <button
                            className="form-control w-100 form-select text-start bg-white"
                            type="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                            style={
                              isFormFieldValid(formik, 'outwardId')
                                ? { border: '1px solid red' }
                                : {}
                            }
                          >
                            <div className="d-flex gap-2">
                              <span className="p-1">
                                {selectedOutgoingPlan || '-Select Package-'}
                              </span>
                            </div>
                          </button>

                          <ul className="dropdown-menu w-100 shadow-6 p-3">
                            <div className="d-flex justify-content-between gap-3">
                              <div className="w-100">
                                <SearchWithBorder
                                  placeholderText="Search plan"
                                  searchTerm={carrierPlanOutTerm}
                                  onChange={(e) => {
                                    setCarrierPlanOutTerm(e.target.value);
                                  }}
                                  clearBtn={(e) => setCarrierPlanOutTerm(e)}
                                />
                              </div>
                              <div className="d-flex align-items-end">
                                <div
                                  role="button"
                                  className="bg-black d-flex align-items-center justify-content-center h-5 w-5 rounded"
                                >
                                  <img src="/assets/plus-icon.svg" alt="" />
                                </div>
                              </div>
                            </div>

                            <div className="scroll-custom scroll-custom-flow">
                              {(carrierPlanOutTerm !== '' ? searchResultOut : outgoingPlans)?.map(
                                (plan, index) => (
                                  <li key={index} className="mt-2">
                                    <a
                                      href="/#"
                                      className="dropdown-item py-3 px-2"
                                      onClick={(e) => {
                                        e.preventDefault();
                                        setSelectedOutgoingPlan(plan?.attributes?.name);
                                        formik.setFieldValue('outwardId', plan?.id);
                                      }}
                                    >
                                      {plan?.attributes?.name}
                                    </a>
                                  </li>
                                )
                              )}
                              {carrierPlanOutTerm !== '' && searchResultOut?.length === 0 ? (
                                <NoMatchingRecords />
                              ) : null}
                            </div>
                          </ul>
                          {getFormErrorMessage(formik, 'outwardId')}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col-lg-12 mt-3">
                    <div className="w-100">
                      <TextArea
                        label="Batch Description"
                        placeholder="Enter description"
                        rowCount="4"
                        name="description"
                        onChange={formik.handleChange}
                        value={formik?.values?.description}
                        style={
                          isFormFieldValid(formik, 'description') ? { border: '1px solid red' } : {}
                        }
                      />
                      {getFormErrorMessage(formik, 'description')}

                      <div />
                    </div>
                  </div>
                </div>
                <div className="modal-footer border-top-0 justify-content-start">
                  <ButtonToast
                    text={dataSubmitting ? 'Adding...' : 'Add Batch'}
                    btnID="addBatch"
                    onClick={() => {
                      formik.handleSubmit();
                    }}
                    disabled={dataSubmitting}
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
      </div>
      {show && <div className="modal-backdrop fade show" />}
    </>
  );
}

export default CarrierAddNewBatchModal;
