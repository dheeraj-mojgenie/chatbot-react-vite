/* eslint-disable no-unsafe-optional-chaining */
/* eslint-disable no-lonely-if */
/* eslint-disable function-paren-newline */
/* eslint-disable implicit-arrow-linebreak */
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

import TextArea from '../forms/TextArea';
import SearchWithBorder from './SearchWithBorder';
import Input from '../forms/Input';
import { getFormErrorMessage, isFormFieldValid } from '../../helpers/utils';
import '../../../styles/formvalidation.css';
import '../../../styles/css/editBatchModal.css';
import NoMatchingRecords from '../NoMatchingRecords';

function EditBatchModal({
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
  const [isPartiallySelected, setIsPartiallySelected] = useState(false);
  const [searchTerm, setSearchTerm] = useState({
    carrierPlanInPackage: '',
    carrierPlanOutPackage: '',
  });

  const selectboxRef = useRef(null);

  const handleClose = () => {
    formik.resetForm();
    setSearchTerm({
      carrierPlanInPackage: '',
      carrierPlanOutPackage: '',
    });
    onClose();
  };

  const getSelectableLotsCount = () => {
    const allLots = key !== '' ? searchResultLot : unPaginatedLots;
    return allLots.filter(
      (lot) => !formik?.values?.currentLots?.some((currentLot) => currentLot.id === lot.id)
    ).length;
  };

  const handleLotSelection = (lot) => {
    const isCurrentLot = formik?.values?.currentLots?.some(
      (currentLot) => currentLot.id === lot.id
    );
    if (isCurrentLot) {
      return;
    }
    const index = formik?.values?.lots?.findIndex(
      (obj) => parseInt(obj.id, 10) === parseInt(lot.id, 10)
    );
    if (index === -1) {
      formik.setFieldValue('lots', [...formik.values.lots, lot]);
    } else {
      const updatedLots = formik.values.lots?.filter((e) => e?.id !== lot.id);
      formik.setFieldValue('lots', updatedLots);
    }
  };

  const handleSelectAll = () => {
    const allLots = key !== '' ? searchResultLot : unPaginatedLots;
    if (isAllLotsSelected) {
      const updatedLots = formik.values.lots.filter((lot) =>
        formik?.values?.currentLots?.some((currentLot) => currentLot.id === lot.id)
      );
      formik.setFieldValue('lots', updatedLots);
    } else {
      const allLotsData = allLots.map((lot) => ({
        type: 'lots',
        id: lot.id,
      }));
      const updatedLots = [
        ...new Map(
          [...formik?.values?.currentLots, ...allLotsData]?.map((lot) => [lot.id, lot])
        ).values(),
      ];
      formik.setFieldValue('lots', updatedLots);
    }
  };

  useEffect(() => {
    if (searchTerm?.carrierPlanInPackage && searchTerm?.type === 'in') {
      const filteredNamesIn = incomingPlans?.filter((carrier) =>
        carrier?.attributes?.name
          ?.toLowerCase()
          .includes(searchTerm?.carrierPlanInPackage?.toLowerCase())
      );
      setSearchResult({ ...searchResult, in: filteredNamesIn });
    } else {
      setSearchResult({ ...searchResult, in: [] });
    }
  }, [searchTerm?.carrierPlanInPackage]);

  useEffect(() => {
    if (searchTerm?.carrierPlanOutPackage && searchTerm?.type === 'out') {
      const filteredNamesOut = outgoingPlans?.filter((carrier) =>
        carrier?.attributes?.name
          ?.toLowerCase()
          .includes(searchTerm?.carrierPlanOutPackage?.toLowerCase())
      );
      setSearchResult({ ...searchResult, out: filteredNamesOut });
    } else {
      setSearchResult({ ...searchResult, out: [] });
    }
  }, [searchTerm?.carrierPlanOutPackage]);

  const handleSearch = () => {
    const matchingNames = unPaginatedLots?.filter((batch) =>
      batch.attributes.name.toLowerCase().includes(key.toLowerCase())
    );
    setSearchResultLot(matchingNames || unPaginatedLots);
  };

  useEffect(() => {
    if (key) {
      handleSearch();
    } else {
      setSearchResultLot([]);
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
    const selectableLots = getSelectableLotsCount();
    const selectedNonCurrentLots = formik.values.lots.filter(
      (lot) => !formik?.values?.currentLots?.some((currentLot) => currentLot.id === lot.id)
    ).length;

    if (selectableLots === 0) {
      setIsAllLotsSelected(false);
      setIsPartiallySelected(false);
    } else if (selectedNonCurrentLots === 0) {
      setIsAllLotsSelected(false);
      setIsPartiallySelected(false);
    } else if (selectedNonCurrentLots === selectableLots) {
      setIsAllLotsSelected(true);
      setIsPartiallySelected(false);
    } else {
      setIsAllLotsSelected(false);
      setIsPartiallySelected(true);
    }
  }, [formik.values.lots, key, searchResultLot, unPaginatedLots]);

  const getSelectedItems = () =>
    formik.values.lots
      .map((lotId) => {
        const selectedLot = unPaginatedLots.find((lot) => lot.id === lotId?.id);
        return selectedLot ? selectedLot.attributes.name : '';
      })
      .join(', ');

  const activeColor = {
    background: '#ebefff',
    color: '#645df6',
    borderRadius: '6px',
  };

  return (
    <>
      <div
        className="modal "
        tabIndex="-1"
        id="editBatchModal"
        style={{ display: show ? 'block' : 'none' }}
      >
        <div className="modal-dialog modal-lg">
          <div className="modal-content border-0">
            <div className="modal-content p-4">
              <div className="modal-header border-0">
                <div className="d-flex align-items-center gap-2">
                  <h4 className="modal-title text-dark fw-medium fs-15px">Edit Batch</h4>
                  <p className="text-secondary mb-0">{carrierName ? `(${carrierName})` : ''}</p>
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
                        disabled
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
                      >
                        <option value="select" disabled>
                          {isDisabled ? carrierName : '-No carrier selected-'}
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
                                    className="dropdown-item-outside py-3 px-2 d-flex"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      handleSelectAll();
                                    }}
                                  >
                                    <div className="check-box">
                                      <input
                                        type="checkbox"
                                        id="select-all"
                                        checked={isAllLotsSelected}
                                        className={isPartiallySelected ? 'partially-checked' : ''}
                                        onChange={(e) => {
                                          e.preventDefault();
                                        }}
                                      />
                                      <label className="text-primary mb-0" htmlFor="select-all">
                                        Select All
                                        {getSelectableLotsCount() === 0
                                          ? ' (No selectable lots)'
                                          : ''}
                                      </label>
                                    </div>
                                  </a>
                                </li>
                              )}

                              {(key !== '' ? searchResultLot : unPaginatedLots)?.map(
                                (lot, index) => {
                                  const isCurrentLot = formik?.values?.currentLots?.some(
                                    (currentLot) => currentLot.id === lot.id
                                  );

                                  return (
                                    <li key={index}>
                                      <a
                                        href="#/"
                                        className="dropdown-item-outside py-3 px-2 d-flex"
                                        onClick={(e) => {
                                          e.preventDefault();
                                        }}
                                        style={isCurrentLot ? { cursor: 'not-allowed' } : {}}
                                      >
                                        <div
                                          className={`check-box ${
                                            isCurrentLot ? 'current-lot' : ''
                                          } `}
                                        >
                                          <input
                                            type="checkbox"
                                            id={`batch-${index + 2}`}
                                            checked={formik.values.lots?.some(
                                              (e) => e?.id === lot?.id
                                            )}
                                            onChange={(e) => {
                                              e.preventDefault();
                                            }}
                                            disabled={isCurrentLot}
                                          />
                                          <label
                                            className={`text-primary mb-0 ${
                                              isCurrentLot ? 'cursor-not-allowed' : 'cursor-pointer'
                                            }`}
                                            htmlFor={`batch-${index + 2}`}
                                            onClick={() => {
                                              if (!isCurrentLot) {
                                                handleLotSelection({
                                                  type: 'lots',
                                                  id: lot?.id,
                                                });
                                              }
                                            }}
                                          >
                                            {lot?.attributes?.name}
                                          </label>
                                        </div>
                                      </a>
                                    </li>
                                  );
                                }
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
                        <p className="mb-0 text-secondary fs-13px mb-1">Carrier Plan In Package</p>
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
                                {' '}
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
                                  <img src="/assets/plus-icon.svg" alt="" />{' '}
                                </Link>
                              </div>
                            </div>

                            <div className="scroll-custom scroll-custom-flow">
                              {(searchResult?.out?.length > 0
                                ? searchResult?.out
                                : outgoingPlans
                              )?.map((carrierPackage, index) => (
                                <li
                                  className="mt-2"
                                  key={index}
                                  style={
                                    parseInt(carrierPackage?.id, 10) ===
                                    parseInt(formik?.values?.carrierPlanOutPackage?.id, 10)
                                      ? activeColor
                                      : {}
                                  }
                                >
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
                        <p className="mb-0 text-secondary fs-13px mb-1">Carrier Plan Out Package</p>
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
                                  <img src="/assets/plus-icon.svg" alt="" />{' '}
                                </Link>
                              </div>
                            </div>

                            <div className="scroll-custom scroll-custom-flow">
                              {(searchResult?.in?.length > 0
                                ? searchResult?.in
                                : incomingPlans
                              )?.map((carrierPackage, index) => (
                                <li
                                  className="mt-2"
                                  key={index}
                                  style={
                                    parseInt(carrierPackage?.id, 10) ===
                                    parseInt(formik?.values?.carrierPlanInPackage?.id, 10)
                                      ? activeColor
                                      : {}
                                  }
                                >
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
                        label="Batch Description"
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
                    </div>
                  </div>
                </div>
                <div className="d-flex justify-content-start align-items-center gap-3 border-0 ps-0 mt-4">
                  <a
                    href="#/"
                    id="editBatch"
                    className="btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px"
                    onClick={(e) => {
                      e.preventDefault();
                      formik.handleSubmit();
                    }}
                    disabled={isLoading}
                  >
                    {' '}
                    {isLoading ? 'Saving...' : 'Save'}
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

export default EditBatchModal;
