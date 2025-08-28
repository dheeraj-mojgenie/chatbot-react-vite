/* eslint-disable function-paren-newline */
/* eslint-disable implicit-arrow-linebreak */
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import TextArea from '../forms/TextArea';
import SearchWithBorder from './SearchWithBorder';
import Input from '../forms/Input';
import { getFormErrorMessage, isFormFieldValid } from '../../helpers/utils';
import '../../../styles/formvalidation.css';
import NoMatchingRecords from '../NoMatchingRecords';

function AddNewBatchModal({
  show,
  formik,
  carriersList,
  incomingPlans,
  outgoingPlans,
  unPaginatedLots,
  isLoading,
  onClose,
  isDisabled = false,
  carrierName = null,
}) {
  const [searchResult, setSearchResult] = useState({ in: [], out: [] });
  const [key, setKey] = useState('');
  const [searchResultLot, setSearchResultLot] = useState([]);
  const [isDropDownOpen, setIsDropDownOpen] = useState(false);
  const [isAllLotsSelected, setIsAllLotsSelected] = useState(false);
  const [searchTerm, setSearchTerm] = useState({
    carrierPlanInPackage: '',
    carrierPlanOutPackage: '',
  });
  const [priority, setPriority] = useState('');
  const selectboxRef = useRef(null);

  const handleClose = () => {
    formik.resetForm();
    setSearchTerm({
      carrierPlanInPackage: '',
      carrierPlanOutPackage: '',
    });
    onClose();
  };

  const handleLotSelection = (lot) => {
    const index = formik.values.lots.findIndex((obj) => obj.id === lot.id);
    if (index === -1) {
      formik.setFieldValue('lots', [...formik.values.lots, lot]);
    } else {
      const updatedLots = formik.values.lots.filter((e) => e.id !== lot.id);
      formik.setFieldValue('lots', updatedLots);
    }
  };

  const handleSearch = () => {
    const matchingNames = unPaginatedLots?.filter((batch) =>
      batch.attributes.name.toLowerCase().includes(key.toLowerCase())
    );
    setSearchResultLot(matchingNames || unPaginatedLots);
  };

  const getSelectedItems = () =>
    formik.values.lots
      .map((lotId) => {
        const selectedLot = unPaginatedLots.find((lot) => lot.id === lotId?.id);
        return selectedLot ? selectedLot.attributes.name : '';
      })
      .join(', ');

  useEffect(() => {
    if (searchTerm?.carrierPlanInPackage && searchTerm?.type === 'in') {
      const filteredNamesIn = incomingPlans.filter((carrier) =>
        carrier?.attributes?.name
          ?.toLowerCase()
          .includes(searchTerm?.carrierPlanInPackage?.toLowerCase())
      );
      setSearchResult({ ...searchResult, in: filteredNamesIn });
    } else {
      setSearchResult([]);
    }
  }, [searchTerm?.carrierPlanInPackage]);

  useEffect(() => {
    if (searchTerm?.carrierPlanOutPackage && searchTerm?.type === 'out') {
      const filteredNamesOut = outgoingPlans.filter((carrier) =>
        carrier?.attributes?.name
          ?.toLowerCase()
          .includes(searchTerm?.carrierPlanOutPackage?.toLowerCase())
      );
      setSearchResult({ ...searchResult, out: filteredNamesOut });
    } else {
      setSearchResult([]);
    }
  }, [searchTerm?.carrierPlanOutPackage]);

  useEffect(() => {
    if (key) {
      handleSearch();
    }
  }, [key]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (selectboxRef?.current && !selectboxRef?.current.contains(event?.target)) {
        setIsDropDownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [selectboxRef]);

  useEffect(() => {
    const data = [];
    if (isAllLotsSelected) {
      unPaginatedLots?.map((lots) => {
        data.push({ type: 'lots', id: lots?.id });
        return null;
      });

      formik.setFieldValue('lots', data);
    }
  }, [isAllLotsSelected]);

  useEffect(() => {
    if (unPaginatedLots?.length > 0 && formik.values.lots?.length !== unPaginatedLots?.length) {
      setIsAllLotsSelected(false);
    }

    if (unPaginatedLots?.length > 0 && formik.values.lots?.length === unPaginatedLots?.length) {
      setIsAllLotsSelected(true);
    }
  }, [formik.values.lots.length]);

  return (
    <>
      <div
        className="modal "
        tabIndex="-1"
        id="newBatchModal"
        style={{ display: show ? 'block' : 'none' }}
      >
        <div className="modal-dialog modal-lg">
          <div className="modal-content border-0">
            <div className="modal-content p-lg-4 p-2">
              <div className="modal-header border-0">
                <div className="d-flex flex-column">
                  <h4 className="modal-title text-dark fw-medium fs-15px">Add Batch</h4>
                </div>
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
              <div className="modal-body pt-0">
                <div className="row gx-5">
                  <div className="col-lg-6 col-sm-6">
                    <Input
                      label="Batch name"
                      id="batchName"
                      placeholder="Enter batch Name"
                      type="text"
                      name="batchName"
                      onChange={formik.handleChange}
                      value={formik?.values?.batchName}
                      style={
                        isFormFieldValid(formik, 'batchName') ? { border: '1px solid red' } : {}
                      }
                    />
                    {getFormErrorMessage(formik, 'batchName')}
                  </div>
                  <div className="col-lg-6 col-sm-6">
                    <div className="form-group">
                      <label className="text-primary mb-1" htmlFor="attachBatch">
                        Carrier
                      </label>
                      <select
                        className="form-control form-select bg-input-gray"
                        id="attachBatch"
                        name="carrier"
                        onChange={(e) => {
                          formik.setFieldValue('carrier', parseInt(e?.target?.value, 10));
                        }}
                        style={
                          isFormFieldValid(formik, 'carrier') ? { border: '1px solid red' } : {}
                        }
                        value={formik?.values?.carrier || 'select'}
                        disabled={isDisabled}
                      >
                        <option value="select" disabled>
                          {isDisabled ? carrierName : '-No carrer selected-'}
                        </option>
                        {carriersList?.map((carrier, index) => (
                          <option key={index} value={carrier?.id}>
                            {carrier?.attributes?.name}
                          </option>
                        ))}
                      </select>
                      {getFormErrorMessage(formik, 'carrier')}
                    </div>
                  </div>
                  <div className="col-lg-6 col-sm-12">
                    <div className="mt-3">
                      <div className="d-flex flex-column w-100" ref={selectboxRef}>
                        <p className="mb-0 text-secondary fs-13px mb-1 mt-lg-0 mt-3">
                          Lot (optional)
                        </p>
                        <div className="dropdown-center">
                          <button
                            className="form-control w-100 form-select text-start bg-white"
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              e.preventDefault();
                              setIsDropDownOpen(!isDropDownOpen);
                            }}
                            style={
                              isFormFieldValid(formik, 'lots') ? { border: '1px solid red' } : {}
                            }
                          >
                            <div className="d-flex gap-2">
                              <span className="p-1">
                                {formik.values.lots.length > 0
                                  ? getSelectedItems()
                                  : '-Select Lot-'}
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
                                <div className="d-none input-group search-input-group border-0 custom-search-sidebar-border rounded overflow-hidden">
                                  <span
                                    className="input-group-text border-0 bg-white h-6"
                                    id="basic-addon1"
                                  >
                                    <img src="/assets/search-form.svg" alt="" />
                                  </span>
                                  <input
                                    type="text"
                                    className="form-control border-0 px-0 bg-white search-input pe-5 h-6 custom_search"
                                    style={{ height: '3rem' }}
                                    placeholder="Search lot"
                                    aria-label="search"
                                    aria-describedby="basic-addon1"
                                    id=""
                                  />
                                  <img
                                    src="/bot-admin/search-close.svg"
                                    alt=""
                                    className="search-close search-clear"
                                    style={{
                                      width: '10px',
                                      height: '10px',
                                      position: 'absolute',
                                      top: '50%',
                                      transform: 'translateY(-50%)',
                                      right: '10px',
                                      zIndex: 99,
                                      cursor: 'pointer',
                                    }}
                                    id=""
                                  />
                                </div>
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
                                  to="/comm-telephony/vendor-lot-new-lot/new"
                                  role="button"
                                  className="bg-black d-flex align-items-center justify-content-center h-6 w-6 rounded"
                                >
                                  <img src="/assets/plus-icon.svg" alt="" />
                                </Link>
                              </div>
                            </div>
                            <div className="scroll-custom scroll-custom-dropdown">
                              {key === '' && (
                                <li className="mt-2">
                                  <a
                                    href="#/"
                                    className="dropdown-item-outside py-2 px-2 d-flex"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      if (isAllLotsSelected) {
                                        formik.setFieldValue('lots', []);
                                      }
                                      setIsAllLotsSelected(!isAllLotsSelected);
                                    }}
                                  >
                                    <div className="check-box">
                                      <input
                                        type="checkbox"
                                        id="batch-1"
                                        checked={isAllLotsSelected}
                                        onChange={(e) => {
                                          e.preventDefault();
                                        }}
                                      />
                                      <label className="text-primary mb-0" htmlFor="batch-1">
                                        Select All
                                      </label>
                                    </div>
                                  </a>
                                </li>
                              )}
                              {(key !== '' ? searchResultLot : unPaginatedLots)?.map(
                                (lot, index) => (
                                  <li key={index}>
                                    <a
                                      href="/#"
                                      className="dropdown-item-outside py-2 px-2 d-flex"
                                      onClick={(e) => {
                                        e.preventDefault();
                                      }}
                                    >
                                      <div className="check-box">
                                        <input
                                          type="checkbox"
                                          id={`batch-${index + 2}`}
                                          onChange={(e) => {
                                            e.preventDefault();
                                          }}
                                          checked={formik.values.lots?.some(
                                            (e) => e?.id === lot?.id
                                          )}
                                        />
                                        <label
                                          className="text-primary mb-0"
                                          htmlFor={`batch-${index + 2}`}
                                          onClick={() => {
                                            handleLotSelection({
                                              type: 'lots',
                                              id: lot?.id,
                                            });
                                          }}
                                        >
                                          {lot?.attributes?.name}
                                        </label>
                                      </div>
                                    </a>
                                  </li>
                                )
                              )}
                              {key !== '' && searchResultLot?.length === 0 ? (
                                <NoMatchingRecords />
                              ) : null}
                            </div>
                          </ul>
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
                        <p className="mb-0 text-primary fs-13px mb-1">Carrier Plan Out Package</p>
                        <div className="dropdown-center">
                          <button
                            className="form-control w-100 form-select text-start bg-white"
                            type="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                            style={
                              isFormFieldValid(formik, 'carrierPlanOutPackage')
                                ? { border: '1px solid red' }
                                : {}
                            }
                          >
                            <div className="d-flex gap-2">
                              <span className="p-1">
                                {formik?.values?.carrierPlanOutPackage?.name || '-Select Package-'}
                              </span>
                            </div>
                          </button>

                          <ul className="dropdown-menu w-100 shadow-6 pb-2 p-3">
                            <div className="d-flex justify-content-between gap-3">
                              <div className="w-100">
                                <SearchWithBorder
                                  placeholderText="Search plan"
                                  onChange={(e) => {
                                    setSearchTerm({
                                      ...searchTerm,
                                      carrierPlanOutPackage: e?.target?.value,
                                      type: 'out',
                                    });
                                  }}
                                  searchTerm={searchTerm?.carrierPlanOutPackage}
                                  clearBtn={() => {
                                    setSearchTerm({
                                      ...searchTerm,
                                      carrierPlanOutPackage: '',
                                      type: 'out',
                                    });
                                  }}
                                />
                              </div>
                              <div className="d-flex align-items-end">
                                <Link
                                  to="/comm-telephony/vendor-did-plan"
                                  role="button"
                                  className="bg-black d-flex align-items-center justify-content-center h-6 w-6 rounded"
                                >
                                  <img src="/assets/plus-icon.svg" alt="" />
                                </Link>
                              </div>
                            </div>

                            <div className="scroll-custom scroll-custom-flow">
                              {(searchResult?.out?.length > 0
                                ? searchResult?.out
                                : outgoingPlans
                              )?.map((carrierPackage, index) => (
                                <li className="mt-2" key={index}>
                                  <a
                                    href="#/"
                                    className="dropdown-item py-3 px-2"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      formik.setFieldValue('carrierPlanOutPackage', {
                                        id: parseInt(carrierPackage?.id, 10),
                                        name: carrierPackage?.attributes?.name,
                                      });
                                    }}
                                  >
                                    {' '}
                                    {carrierPackage?.attributes?.name}
                                  </a>
                                </li>
                              ))}
                            </div>
                          </ul>
                          {getFormErrorMessage(formik, 'carrierPlanOutPackage')}
                        </div>
                      </div>
                    </div>

                    <div className="col-lg-6">
                      <div className="d-flex flex-column w-100 mt-3 mt-sm-3 mt-lg-0">
                        <p className="mb-0 text-primary fs-13px mb-1">Carrier Plan In Package</p>
                        <div className="dropdown-center">
                          <button
                            className="form-control w-100 form-select text-start bg-white"
                            type="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                            style={
                              isFormFieldValid(formik, 'carrierPlanInPackage')
                                ? { border: '1px solid red' }
                                : {}
                            }
                          >
                            <div className="d-flex gap-2">
                              <span className="p-1">
                                {formik?.values?.carrierPlanInPackage?.name || '-Select Package-'}
                              </span>
                            </div>
                          </button>
                          <ul className="dropdown-menu w-100 shadow-6 pb-2 p-3">
                            <div className="d-flex justify-content-between gap-3">
                              <div className="w-100">
                                <SearchWithBorder
                                  placeholderText="Search plan"
                                  onChange={(e) => {
                                    setSearchTerm({
                                      ...searchTerm,
                                      carrierPlanInPackage: e?.target?.value,
                                      type: 'in',
                                    });
                                  }}
                                  searchTerm={searchTerm?.carrierPlanInPackage}
                                  clearBtn={() => {
                                    setSearchTerm({
                                      ...searchTerm,
                                      carrierPlanInPackage: '',
                                      type: 'in',
                                    });
                                  }}
                                />
                              </div>
                              <div className="d-flex align-items-end">
                                <Link
                                  to="/comm-telephony/vendor-did-plan"
                                  role="button"
                                  className="bg-black d-flex align-items-center justify-content-center h-6 w-6 rounded"
                                >
                                  <img src="/assets/plus-icon.svg" alt="" />
                                </Link>
                              </div>
                            </div>
                            <div className="scroll-custom scroll-custom-flow">
                              {(searchResult?.in?.length > 0
                                ? searchResult?.in
                                : incomingPlans
                              )?.map((carrierPackage, index) => (
                                <li className="mt-2" key={index}>
                                  <a
                                    href="#/"
                                    className="dropdown-item py-3 px-2"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      formik.setFieldValue('carrierPlanInPackage', {
                                        id: parseInt(carrierPackage?.id, 10),
                                        name: carrierPackage?.attributes?.name,
                                      });
                                    }}
                                  >
                                    {' '}
                                    {carrierPackage?.attributes?.name}
                                  </a>
                                </li>
                              ))}
                            </div>
                          </ul>
                          {getFormErrorMessage(formik, 'carrierPlanInPackage')}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="row">
                  <div className="col-lg-12 mt-2">
                    <div className="w-100">
                      <TextArea
                        label="Batch Description (Optional)"
                        placeholder="Enter description"
                        rowCount="4"
                        name="batchDescription"
                        onChange={formik.handleChange}
                        value={formik?.values?.batchDescription}
                        style={
                          isFormFieldValid(formik, 'batchDescription')
                            ? { border: '1px solid red' }
                            : {}
                        }
                      />
                      {getFormErrorMessage(formik, 'batchDescription')}
                      <div />
                    </div>
                  </div>
                  <div className="col-lg-6">
                    <div id="localSwitch" className="d-flex flex-column mt-3 d-none">
                      <div className="d-flex align-items-center gap-3">
                        <div>
                          <p className="mb-0 text-primary">Priority</p>
                          <input
                            type="text"
                            className="form-control bg-white"
                            id="priority1"
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                            readOnly
                          />
                        </div>
                        <div className="w-100">
                          <p className="mb-0 text-primary">Server</p>
                          <div
                            className="alert alert-dismissible bg-secondary-light-blue p-2 mt-1 mb-0 fade show d-flex justify-content-between"
                            role="alert"
                          >
                            Local_Switch_001
                            <a
                              href="#/"
                              data-bs-dismiss="alert"
                              aria-label="Close"
                              onClick={(e) => {
                                e.preventDefault();
                              }}
                            >
                              <img src="/assets/close-alert.svg" alt="" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <div className="d-flex align-items-center gap-3 mt-3">
                        <div>
                          <input
                            type="text"
                            className="form-control bg-white"
                            id="priority1"
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                            readOnly
                          />
                        </div>
                        <div className="w-100">
                          <div
                            className="alert alert-dismissible bg-secondary-light-blue p-2 mt-1 mb-0 fade show d-flex justify-content-between"
                            role="alert"
                          >
                            Local_Switch_002
                            <a
                              href="#/"
                              data-bs-dismiss="alert"
                              aria-label="Close"
                              onClick={(e) => {
                                e.preventDefault();
                              }}
                            >
                              <img src="/assets/close-alert.svg" alt="" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="d-flex justify-content-start align-items-center gap-3 border-0 ps-0 mt-4">
                  <a
                    href="#/"
                    id="addBatch"
                    className="btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px"
                    onClick={(e) => {
                      e.preventDefault();
                      formik.handleSubmit();
                    }}
                    disabled={isLoading}
                  >
                    {isLoading ? 'Loading...' : 'Add Batch'}
                  </a>
                  <button
                    type="button"
                    className="d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px"
                    onClick={(e) => {
                      e.preventDefault();
                      handleClose();
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="offcanvas-backdrop fade show" style={show ? {} : { display: 'none' }} />
    </>
  );
}

export default AddNewBatchModal;
