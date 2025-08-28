/* eslint-disable implicit-arrow-linebreak */
import React, { useEffect, useRef, useState } from 'react';
import { useFormik } from 'formik';
import { getFormErrorMessage, isFormFieldValid } from '../../../common/helpers/utils';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import Checkbox from '../../../common/components/forms/Checkbox';
import Input from '../../ChatWidget/components/InputLabel';
import '../../../styles/formvalidation.css';
import { GetCarrierGroup } from '../../../common/api-collection/Telephony/VendorCarrierGroups';

function EditCarrierGroup({ groupId, show, carriersList, actionKey, isLoading, onClose }) {
  const [isAllCarriersSelected, setIsAllCarriersSelected] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResult, setSearchResult] = useState([]);
  const [carrierGroupDetails, setCarrierGroupDetails] = useState();
  const [isDropDownOpen, setIsDropDownOpen] = useState(false);
  const selectboxRef = useRef(null);

  const validate = (data) => {
    const errors = {};
    if (!data.groupName) {
      errors.groupName = 'group name is required';
    }
    return errors;
  };

  const formik = useFormik({
    initialValues: {
      groupName: '',
      carriers: [],
    },
    validate,
    onSubmit: () => {
      const data = {
        type: 'telephony_vendor_carrier_groups',
        id: parseInt(carrierGroupDetails?.data?.id, 10),
        attributes: {
          name: formik.values.groupName,
        },
        relationships: {
          carriers: {
            data: formik?.values?.carriers,
          },
        },
      };
      setIsAllCarriersSelected(false);
      actionKey(formik, data, carrierGroupDetails?.data?.id);
    },
  });

  const handleCarrierSelection = (carrier) => {
    const index = formik?.values?.carriers?.findIndex((obj) => obj.id === carrier.id);
    if (index === -1) {
      formik.setFieldValue('carriers', [...formik.values.carriers, carrier]);
    } else {
      formik?.values?.carriers?.splice(index, 1);
    }
  };

  const handleRemoveCarrier = (carrierId) => {
    formik.setValues((prevValues) => ({
      ...prevValues,
      carriers: prevValues.carriers.filter((obj) => obj.id !== carrierId),
    }));
  };

  const handleClose = () => {
    setSearchTerm('');
    formik.resetForm();
    setIsAllCarriersSelected(false);
    onClose();
  };

  useEffect(() => {
    const data = [];
    if (isAllCarriersSelected) {
      carriersList?.map((carrier) => {
        data.push({ type: 'telephony_vendor_carriers', id: carrier?.id });
        return null;
      });
      formik.setFieldValue('carriers', data);
    }
  }, [isAllCarriersSelected]);

  useEffect(() => {
    if (searchTerm) {
      const searctTermValue = searchTerm?.toLowerCase();
      const filteredNames = carriersList.filter((carrier) => {
        const name = carrier?.attributes?.name?.toLowerCase();
        return name.includes(searctTermValue);
      });
      setSearchResult(filteredNames);
    } else {
      setSearchResult([]);
    }
  }, [searchTerm]);

  useEffect(() => {
    if (carriersList?.length > 0 && formik.values.carriers?.length !== carriersList?.length) {
      setIsAllCarriersSelected(false);
    }
    if (carriersList?.length > 0 && formik.values.carriers?.length === carriersList?.length) {
      setIsAllCarriersSelected(true);
    }
  }, [formik.values.carriers.length]);

  useEffect(() => {
    if (carrierGroupDetails?.data?.id) {
      formik.setFieldValue('groupName', carrierGroupDetails?.data?.attributes?.name);
      formik.setFieldValue('carriers', carrierGroupDetails?.data?.relationships?.carriers?.data);
    }
    if (carrierGroupDetails?.data?.relationships?.carriers?.data?.length === carriersList?.length) {
      setIsAllCarriersSelected(true);
    } else {
      setIsAllCarriersSelected(false);
    }
  }, [carrierGroupDetails, carriersList]);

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

  const getSelectedItems = () =>
    formik.values?.carriers
      ?.map((batch) => {
        const selectedLot = carriersList.find(
          (item) => parseInt(item.id, 10) === parseInt(batch?.id, 10)
        );
        return selectedLot ? selectedLot.attributes.name : '';
      })
      .join(', ');

  useEffect(() => {
    if (groupId) {
      GetCarrierGroup(groupId)?.then((response) => {
        setCarrierGroupDetails(response);
      });
    }
  }, [groupId]);

  return (
    <>
      <div
        className={`offcanvas offcanvas-end ${show ? 'show' : 'hiding'}`}
        tabIndex="-1"
        id="offcanvasRightEditCarrierGroup"
        aria-labelledby="offcanvasRightEditCarrierGroupLabel"
      >
        <div className="offcanvas-header offcanvas-header-title p-23px pb-10px justify-content-between align-items-start">
          <div>
            <p className="fs-14px text-primary fw-medium mb-3">
              Edit Carrier group -{' '}
              <span className="text-secondary">{formik?.values?.groupName}</span>
            </p>
          </div>
          <div>
            <button
              type="button"
              className="btn-close"
              onClick={() => {
                formik.resetForm();
                handleClose();
              }}
            />
          </div>
        </div>
        <div className="offcanvas-body p-23px pt-0px">
          <div>
            <Input
              label="Group Name"
              id="property"
              placeholder="Enter group name"
              type="text"
              disabled={false}
              class1="mt-0"
              name="groupName"
              onChange={formik.handleChange}
              value={formik?.values?.groupName}
              style={isFormFieldValid(formik, 'groupName') ? { border: '1px solid red' } : {}}
              maxLength={50}
            />
            {getFormErrorMessage(formik, 'groupName')}
          </div>
          <div>
            <div className="d-flex flex-column mt-3" ref={selectboxRef}>
              <div className="d-flex justify-content-between align-items-center">
                <p className="mb-0 text-secondary  fs-13px mb-2">
                  Carriers <span className="fw-normal text-secondary">(optional)</span>
                </p>
                <p className="text-secondary mb-0">
                  <span className="fw-medium text-primary pe-1">
                    {formik?.values?.carriers?.length}
                  </span>
                  Carriers selected
                </p>
              </div>
              <div className="dropdown-center">
                <button
                  className={`form-control w-100 form-select text-start bg-white py-12px ${
                    isDropDownOpen ? 'mb-1' : 'mb-4'
                  }`}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    setIsDropDownOpen(!isDropDownOpen);
                  }}
                >
                  {formik.values?.carriers?.length > 0
                    ? getSelectedItems()
                    : ' -No Carriers selected-'}
                </button>
                <ul
                  className={`dropdown-menu shadow-6 p-3 w-100 ${
                    isDropDownOpen ? 'show' : 'd-none'
                  }`}
                  style={{
                    maxHeight: '400px',
                    overflowY: 'scroll',
                  }}
                >
                  <div className="d-flex justify-content-between gap-3">
                    <div className="w-100">
                      <SearchWithBorder
                        placeholderText="Search carrier"
                        onChange={(e) => {
                          setSearchTerm(e.target.value);
                        }}
                        clearBtn={() => {
                          setSearchTerm('');
                        }}
                        searchTerm={searchTerm}
                      />
                    </div>
                    <div className="d-flex align-items-end">
                      <div
                        role="button"
                        className="bg-black d-flex align-items-center justify-content-center h-6 w-6 rounded"
                        onClick={(e) => {
                          e.preventDefault();
                        }}
                      >
                        <img src="/assets/plus-icon.svg" alt="" />
                      </div>
                    </div>
                  </div>
                  <div className="">
                    {!searchTerm && (
                      <div
                        className="mb-0 search-carrier"
                        style={searchResult?.length > 0 ? { display: 'none' } : {}}
                      >
                        <Checkbox
                          title="All carriers"
                          id="allCarriersSelected"
                          onClick={() => {
                            if (isAllCarriersSelected) {
                              formik.setFieldValue('carriers', []);
                            }
                            setIsAllCarriersSelected(!isAllCarriersSelected);
                          }}
                          checked={isAllCarriersSelected}
                          onChange={() => {}}
                        />
                      </div>
                    )}
                    {(searchTerm ? searchResult : carriersList)?.map((carrier, index) => (
                      <div className="mb-0 search-carrier" key={index}>
                        <Checkbox
                          title={carrier?.attributes?.name}
                          onClick={() => {
                            handleCarrierSelection({
                              type: 'telephony_vendor_carriers',
                              id: carrier?.id,
                            });
                          }}
                          checked={formik.values.carriers?.some((e) => e?.id === carrier?.id)}
                          onChange={() => {}}
                        />
                      </div>
                    ))}
                    {searchTerm && searchResult?.length === 0 && (
                      <div
                        className="mt-3 search-carrier"
                        style={{
                          display: 'flex',
                          justifyContent: 'center',
                          background: '#ebefff',
                          fontWeight: '600',
                        }}
                      >
                        NO RESULT FOUND
                      </div>
                    )}
                  </div>
                </ul>
                <div
                  id="selectedCarriers"
                  className={`${formik.values?.carriers?.length !== 0 ? 'show' : 'd-none'}`}
                >
                  <div className="d-flex gap-2 flex-wrap bg-white shadow-6 p-3 rounded mb-4">
                    {carriersList?.map((carrier, index) => {
                      if (formik?.values?.carriers?.some((e) => e?.id === carrier?.id)) {
                        return (
                          <div
                            key={index}
                            className="alert alert-dismissible bg-original-gray p-2 fade show w-100 py-2 d-flex justify-content-between mb-0"
                            role="alert"
                            id="virginBanglurSelected"
                          >
                            {carrier?.attributes?.name}
                            <a
                              href="/#"
                              aria-label="Close"
                              onClick={(e) => {
                                e.preventDefault();
                                handleRemoveCarrier(carrier?.id);
                              }}
                            >
                              <img src="/assets/close-alert.svg" alt="" />
                            </a>
                          </div>
                        );
                      }
                      return null;
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="d-flex justify-content-start align-items-center gap-3 border-0 ps-0">
            <button
              id="addCarrierButton"
              type="button"
              className="btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px"
              onClick={(e) => {
                e.preventDefault();
                setSearchTerm('');
                formik.handleSubmit();
              }}
              disabled={isLoading}
            >
              {isLoading ? 'Saving...' : 'Save'}
            </button>
            <button
              type="button"
              className="d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px"
              onClick={() => {
                formik.resetForm();
                handleClose();
              }}
            >
              cancel
            </button>
          </div>
        </div>
      </div>
      <div className="offcanvas-backdrop fade show" style={show ? {} : { display: 'none' }} />
    </>
  );
}

export default EditCarrierGroup;
