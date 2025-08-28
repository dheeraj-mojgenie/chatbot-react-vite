/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable indent */
import React, { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import { Link, useParams } from 'react-router-dom';
import normalize from 'json-api-normalizer';
import moment from 'moment';
import Layout from '../../../common/layout';
import {
  VendorNumberPlanRecordsListPaginatedTelephony,
  VendorNumberPlanRecordCreate,
  VendorNumberPlanRecordsEditPaginatedTelephony,
  VendorNumberPlanRecordsDelete,
  VendorNumberPlanRecordSetValueBulkUpdate,
  VendorNumberPlanRecordSetValuePreview,
  VendorNumberPlanRecordDidPlanHistory,
  VendorNumberPlanRecordDidPlanHistoryExport,
  VendorNumberPlanRecordImport,
} from '../../../common/api-collection/Telephony/NumberPlanRecords';
import { GetNumberPlans } from '../../../common/api-collection/Telephony/NumberPlans';
import GetCountries from '../../../common/api-collection/Common/Countries';
import GetStates from '../../../common/api-collection/Common/States';
import GetCities from '../../../common/api-collection/Common/Cities';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import NumberAddPlanList from '../components/NumberAddPlanList';
import Pagination from '../components/pagination/Pagination';
import EditRecord from '../components/EditRecord';
import AddNewRecord from '../components/AddNewRecord';
import SetValue from '../components/SetValue';
import ToastSuccess from '../../../common/components/toast/ToastSucess';
import ToastError from '../../../common/components/toast/ToastError';
import PreviewSetValue from '../components/PreviewSetValue';
import SetValueConformationBox from '../components/SetValueConformationBox';
import Delete from '../components/Delete';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';
import UpdateHistory from '../components/UpdateHistory';
import ImportPlan from '../components/ImportPlan';
import ColumnSelector from '../components/ColumnSelector';
import DidPlanDetails from '../components/DidPlanDetails';
import CommonModal from '../../../common/components/modals/CommonModal';
import useStore from '../store/store';

function VendorDid() {
  const temp = [];
  const params = useParams();
  const { vendorDidPlanSection } = useStore();
  const [isAllSelected, setIsAllSelected] = useState(false);
  const [selectedItemsForBulkSelection, setSelectedItemsForBulkSelection] = useState([]);
  const [page, setPage] = useState();
  const [key, setKey] = useState('');
  const [updateHistory, setUpdateHistory] = useState([]);
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [dataSubmitting, setDataSubmitting] = useState(false);
  const [show, setShow] = useState({ isVisible: false, type: ' ' });
  const [normalizedData, setNormalizedData] = useState();
  const [refresh, setRefresh] = useState(false);
  const [planDetails, setPlanDetails] = useState();
  const [toastAction, setToastAction] = useState({ isVisible: false, message: '', type: '' });
  const [isToggled, setIsToggled] = useState({ type: 'country', isVisible: false });
  const [updateHistoryFilter, setUpdateHistoryFilter] = useState({
    year: moment().year(),
    month: moment().format('M'),
  });
  const [numberPlanRecords, setNumberPlanRecords] = useState({
    data: {},
    links: {},
    meta: {},
    isLoading: false,
  });
  const [previewSetValue, setPreviewSetValue] = useState({
    data: {},
    links: {},
    meta: {},
    isLoading: false,
  });
  const [filter, setFilter] = useState({
    mrc: '',
    channels: '',
    status: '',
    country: { name: '', id: '' },
    state: { name: '', id: '' },
    city: { name: '', id: '' },
  });
  const [activeFilter, setActiveFilter] = useState({
    mrc: '',
    channels: '',
    status: '',
    country: { name: '', id: '' },
    state: { name: '', id: '' },
    city: { name: '', id: '' },
  });
  const initialColumns = [
    { id: 'number', name: 'Number', checked: true, disabled: true },
    { id: 'mrc', name: 'MRC', checked: true, disabled: true },
    { id: 'channels', name: 'Channels', checked: true, disabled: false },
    { id: 'country', name: 'Country', checked: true, disabled: false },
    { id: 'state', name: 'State', checked: true, disabled: false },
    { id: 'city', name: 'City', checked: true, disabled: false },
    { id: 'status', name: 'Status', checked: true, disabled: false },
    { id: 'date', name: 'Date', checked: true, disabled: false },
  ];
  const [updateColumn, setUpdateColumn] = useState(initialColumns);

  const handleActiveFilter = () => {
    setActiveFilter({
      ...activeFilter,
      country: { id: filter.country.id },
      state: { id: filter.state.id },
      city: { id: filter.city.id },
      mrc: filter.mrc,
      channels: filter.channels,
      status: filter.status,
    });
  };

  const validate = (errorData) => {
    const errors = {};
    if (show?.type === 'add-new-record' || show?.type === 'edit-record') {
      if (!errorData.country) {
        errors.country = 'country is required';
      }
      if (!errorData.state) {
        errors.state = 'state is required';
      }
      if (!errorData.city) {
        errors.city = 'city is required';
      }
      if (!errorData.number) {
        errors.number = 'number is required';
      }
      if (!errorData.countryCode) {
        errors.countryCode = 'country code is required';
      }
      if (!errorData.channels) {
        errors.channels = 'channels is required';
      }
      if (!errorData.prefix) {
        errors.prefix = 'prefix is required';
      }
      if (!errorData.mrc) {
        errors.mrc = 'mrc is required';
      }
    }

    if (show?.type === 'set-value') {
      if (!errorData.country) {
        errors.country = 'country is required';
      }
      if (!errorData.state) {
        errors.state = 'state is required';
      }
      if (!errorData.city) {
        errors.city = 'city is required';
      }
      if (!errorData.field) {
        errors.field = 'select a field';
      }
      if (!errorData.rate) {
        errors.rate = 'rate is required';
      }
      if (!errorData.status) {
        errors.status = 'status is required';
      }
    }
    return errors;
  };

  const formik = useFormik({
    initialValues: {
      country: '',
      state: '',
      city: '',
      number: '',
      countryCode: '',
      channels: '',
      prefix: '',
      mrc: '',
      field: '',
      rate: '',
      status: '',
      effectiveDate: '',
      filterBy: '',
      all: '',
    },
    validate,
    onSubmit: () => {
      if (show?.type === 'add-new-record') {
        setDataSubmitting(true);
        const data = {
          type: 'telephony_vendor_number_plan_records',
          attributes: {
            number_plan_id: params?.planId,
            country_id: parseInt(formik?.values?.country, 10),
            state_id: parseInt(formik?.values?.state, 10),
            city_id: parseInt(formik?.values?.city, 10),
            number_international: `+${formik?.values?.countryCode}${formik?.values?.number}`,
            number: formik?.values?.number,
            country_code: formik?.values?.countryCode,
            channels: parseInt(formik?.values?.channels, 10),
            prefix: formik?.values?.prefix,
            monthly_recurring_cost: formik?.values?.mrc,
          },
        };

        VendorNumberPlanRecordCreate(data)
          ?.then(() => {
            setToastAction({
              isVisible: true,
              message: 'You have successfully added the record',
              type: 'success',
            });
            formik.resetForm();
            setShow({ isVisible: false, type: '' });
            setRefresh(!refresh);
          })
          ?.catch((error) => {
            if (error?.response?.status === 500 || error?.response?.status === 404) {
              setToastAction({
                isVisible: true,
                message: 'Something went wrong.',
                type: 'failed',
              });
            } else {
              setToastAction({
                isVisible: true,
                type: 'failed',
                message: error?.response?.data?.message
                  ? error?.response?.data?.message
                  : 'Something went wrong!',
              });
            }
          })
          .finally(() => {
            setDataSubmitting(false);
          });
      } else if (show?.type === 'set-value') {
        setPreviewSetValue({ isLoading: true });
        const data = {
          type: 'telephony_vendor_number_plan_records',
          attributes: {
            country_id: parseInt(formik?.values?.country, 10),
            state_id: parseInt(formik?.values?.state, 10),
            city_id: parseInt(formik?.values?.city, 10),
            key: formik?.values?.field,
            value: formik?.values?.rate,
          },
        };
        VendorNumberPlanRecordSetValuePreview(data)?.then((response) => {
          setPreviewSetValue({
            data: response?.data,
            links: response?.links,
            meta: response?.meta,
            isLoading: false,
          });
          setShow({ isVisible: true, type: 'set-value-preview' });
        });
      }
      if (show?.type === 'edit-record') {
        setDataSubmitting(true);
        const data = {
          type: 'telephony_vendor_number_plan_records',
          id: parseInt(show?.id, 10),
          attributes: {
            number_plan_id: params?.planId,
            country_id: parseInt(formik?.values?.country, 10),
            state_id: parseInt(formik?.values?.state, 10),
            city_id: parseInt(formik?.values?.city, 10),
            number_international: `+${formik?.values?.countryCode}${formik?.values?.number}`,
            number: formik?.values?.number,
            country_code: formik?.values?.countryCode,
            channels: parseInt(formik?.values?.channels, 10),
            prefix: formik?.values?.prefix,
            monthly_recurring_cost: formik?.values?.mrc,
          },
        };

        VendorNumberPlanRecordsEditPaginatedTelephony(data)
          ?.then(() => {
            setToastAction({
              isVisible: true,
              message: 'You have successfully Edit the record',
              type: 'success',
            });
            formik.resetForm();
            setShow({ isVisible: false, type: '' });
            setRefresh(!refresh);
          })
          ?.catch((error) => {
            if (error?.response?.status === 500 || error?.response?.status === 404) {
              setToastAction({
                isVisible: true,
                message: 'Something went wrong.',
                type: 'failed',
              });
            } else {
              setToastAction({
                isVisible: true,
                type: 'failed',
                message: error?.response?.data?.message
                  ? error?.response?.data?.message
                  : 'Something went wrong!',
              });
            }
          })
          .finally(() => {
            setDataSubmitting(false);
          });
      }
    },
  });

  const handleSetValueBulkUpdate = () => {
    setDataSubmitting(true);
    const data = {
      type: 'telephony_vendor_number_plan_records',
      attributes: {
        country_id: parseInt(formik?.values?.country, 10),
        state_id: parseInt(formik?.values?.state, 10),
        city_id: parseInt(formik?.values?.city, 10),
        key: formik?.values?.field,
        value: formik?.values?.rate,
      },
    };
    VendorNumberPlanRecordSetValueBulkUpdate(data)
      ?.then(() => {
        setToastAction({
          isVisible: true,
          message: 'You have successfully updated the value',
          type: 'success',
        });
        formik.resetForm();
        setShow({ isVisible: false, type: '' });
        setRefresh(!refresh);
      })
      ?.catch((error) => {
        if (error?.response?.status === 500 || error?.response?.status === 404) {
          setToastAction({
            isVisible: true,
            message: 'Something went wrong.',
            type: 'failed',
          });
        } else {
          setToastAction({
            isVisible: true,
            type: 'failed',
            message: error?.response?.data?.message
              ? error?.response?.data?.message
              : 'Something went wrong!',
          });
        }
      })
      .finally(() => {
        setDataSubmitting(false);
      });
  };

  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  const handlePaginationFunctionPreview = () => {};

  const handleDelete = (id) => {
    setDataSubmitting(true);
    VendorNumberPlanRecordsDelete(id)
      ?.then(() => {
        setToastAction({
          isVisible: true,
          message: 'You have successfully delete number plan records',
          type: 'success',
        });
        setRefresh(!refresh);
        setShow({ isVisible: false, type: ' ' });
      })
      ?.catch((error) => {
        if (error?.response?.status === 500 || error?.response?.status === 404) {
          setToastAction({
            isVisible: true,
            message: 'Something went wrong.',
            type: 'failed',
          });
        } else {
          setToastAction({
            isVisible: true,
            type: 'failed',
            message: error?.response?.data?.message
              ? error?.response?.data?.message
              : 'Something went wrong!',
          });
        }
      })
      .finally(() => {
        setDataSubmitting(false);
        setShow({ isVisible: false, type: ' ' });
      });
  };

  const handleExportUpdateHistory = () => {
    VendorNumberPlanRecordDidPlanHistoryExport('2024-12-4', 'csv', [])
      ?.then(() => {
        setToastAction({
          isVisible: true,
          message: 'You have successfully download',
          type: 'success',
        });
      })
      .catch((error) => {
        setToastAction({
          isVisible: true,
          type: 'failed',
          message: error?.response?.data?.message
            ? error?.response?.data?.message
            : 'Something went wrong!',
        });
      });
  };

  const handleImportPlanFile = (file, formattedData) => {
    setDataSubmitting(true);
    VendorNumberPlanRecordImport(formattedData, 'csv')
      ?.then(() => {
        setToastAction({
          isVisible: true,
          message: 'You have successfully Import number plan records',
          type: 'success',
        });
        setRefresh(!refresh);
        setShow({ isVisible: false, type: ' ' });
      })
      ?.catch((error) => {
        if (error?.response?.status === 500 || error?.response?.status === 404) {
          setToastAction({
            isVisible: true,
            message: 'Something went wrong.',
            type: 'failed',
          });
        } else {
          setToastAction({
            isVisible: true,
            type: 'failed',
            message: error?.response?.data?.message
              ? error?.response?.data?.message
              : 'Something went wrong!',
          });
        }
      })
      .finally(() => {
        setDataSubmitting(false);
        setShow({ isVisible: false, type: ' ' });
      });
  };

  const handleBulkSelection = (selectedplans) => {
    const existingItem = selectedItemsForBulkSelection.find(
      (plan) => plan?.id === selectedplans?.id
    );
    if (existingItem) {
      const newArray = selectedItemsForBulkSelection?.filter(
        (plan) => plan?.id !== selectedplans?.id
      );
      setSelectedItemsForBulkSelection(newArray);
    } else {
      setSelectedItemsForBulkSelection([...selectedItemsForBulkSelection, selectedplans]);
    }
  };

  useEffect(() => {
    setNumberPlanRecords({ isLoading: true });
    VendorNumberPlanRecordsListPaginatedTelephony(
      key,
      page,
      params.planId,
      activeFilter?.country?.id,
      activeFilter?.state?.id,
      activeFilter?.city?.id
    )?.then((response) => {
      setNumberPlanRecords({
        data: response?.data,
        links: response?.links,
        meta: response?.meta,
        isLoading: false,
      });
      setNormalizedData(normalize(response));
    });
  }, [
    key,
    page,
    params.planId,
    activeFilter?.country?.id,
    activeFilter?.state?.id,
    activeFilter?.city?.id,
    refresh,
  ]);

  useEffect(() => {
    if (params?.planId) {
      GetNumberPlans(params?.planId)?.then((response) => {
        setPlanDetails(response?.data);
      });
    }
  }, [params?.planId]);

  useEffect(() => {
    GetCountries().then((response) => {
      setCountries(response?.data);
    });
  }, [params?.planId, formik.values.country]);

  useEffect(() => {
    if (formik.values.country) {
      GetStates(formik.values.country)?.then((response) => {
        setStates(response?.data);
      });
    }
  }, [formik.values.country]);

  useEffect(() => {
    if (formik.values.state) {
      GetCities(formik.values.country, formik.values.state)?.then((response) => {
        setCities(response?.data);
      });
    }
  }, [formik.values.state]);

  useEffect(() => {
    if (isAllSelected) {
      numberPlanRecords?.data?.map((response) => {
        temp.push({
          type: 'telephony_vendor_carrier_plan_rate_sheets',
          id: parseInt(response?.id, 10),
        });
        return null;
      });
      setSelectedItemsForBulkSelection(temp);
    } else {
      setSelectedItemsForBulkSelection([]);
    }
  }, [isAllSelected]);

  useEffect(() => {
    if (updateHistoryFilter.year && updateHistoryFilter.month) {
      VendorNumberPlanRecordDidPlanHistory(
        updateHistoryFilter.year,
        updateHistoryFilter.month
      )?.then((response) => {
        setUpdateHistory(response);
      });
    }
  }, [updateHistoryFilter, refresh]);

  return (
    <Layout
      title="Gsoft admin"
      headerTitle="Admin Settings"
      favIcon="/assets/favIcons/favicon-voice.ico"
      sideNavIcon="/assets/sidenav/comm-voice-logo.svg"
      active="/app/comm-telephony/vendor-management"
    >
      <div className="wrapper">
        <div className="bg-gray-bright w-100">
          <div className="gap-3 p-16px p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit">
            <div className="bg-white shadow-1 rounded pt-20px pb-20px ps-20px pe-20px scrollbox-content h-100 roles-mobile-padding">
              <div className="row carrier-pad mb-3 pt-3 pt-sm-0">
                <div className="col-12 col-sm-6 d-flex align-items-center">
                  <nav aria-label="breadcrumb">
                    <ol className="breadcrumb">
                      <li className="breadcrumb-item breadcrumb-item-vendor fw-medium">
                        <Link to="/comm-telephony/vendor-management#vendor-did-plan">
                          DID/TF Plan{' '}
                        </Link>
                      </li>
                      <span className="mx-2">{'>'}</span>
                      <li className="breadcrumb-item breadcrumb-item-vendor fw-medium">
                        <Link to={`/comm-telephony/vendor-did/${params?.planId}`}>
                          {vendorDidPlanSection?.type === 'did' ? 'DID Plan' : 'TF Plan'}
                        </Link>
                      </li>
                      <span className="mx-2">{'>'}</span>
                      <li
                        className="breadcrumb-item breadcrumb-item-vendor fw-medium text-primary active"
                        aria-current="page"
                      >
                        {planDetails?.attributes?.name}
                      </li>
                    </ol>
                  </nav>
                </div>

                <div className="col-12 col-sm-6 d-flex justify-content-start justify-content-sm-end mt-3 mt-sm-0">
                  <p className="text-primary mb-0">Update_05/05/2023</p>
                </div>
              </div>

              <div className="pb-3 mt-1">
                <div className="row">
                  <div className="col-lg-12 col-sm-12">
                    <div className="scroll-custom scroll-carrier carrier-pad">
                      <div className="d-flex align-items-center mt-lg-0 mt-2 mt-sm-4 mb-3 row">
                        <div className="col-10 col-sm-4 col-lg-3">
                          <SearchWithBorder
                            placeholderText="Search"
                            onChange={(e) => {
                              setKey(e.target.value);
                            }}
                            clearBtn={() => {
                              setKey('');
                            }}
                            searchTerm={key}
                          />
                        </div>
                        <div className="col-2 col-sm-2 col-lg-2 filter-col d-flex">
                          <div id="" className="filter-wrap roleSelection">
                            <button
                              id="vendorFilter"
                              type="button"
                              data-bs-toggle="collapse"
                              data-bs-target="#vendorSearchResult"
                              aria-expanded="false"
                              aria-controls="vendorSearchResult"
                              className="filter-btn p-10px fw-medium rounded-3 border vendorFilter"
                            >
                              <img className="" src="/assets/black-filter.svg" alt="" />
                            </button>
                          </div>
                        </div>

                        <div className="col-lg-7 col-sm-6 col-12 mt-3 mt-sm-0 text-end d-flex gap-3 align-items-center justify-content-between justify-content-start justify-content-sm-end">
                          <a
                            href="#/"
                            id="newCarrier"
                            className="blue-btn d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-blue-active px-4 py-12px"
                            onClick={(e) => {
                              e.preventDefault();
                              setShow({ isVisible: true, type: 'set-value' });
                            }}
                          >
                            Set Value
                          </a>
                          <a
                            href="#/"
                            id="setRoleCanwas"
                            className="btn bg-black fw-medium fs-14px text-white px-3 py-12px"
                            onClick={(e) => {
                              e.preventDefault();
                              setShow({ isVisible: true, type: 'add-new-record' });
                            }}
                          >
                            Add New
                          </a>
                          <div className="dropdown">
                            <a href="#/" data-bs-toggle="dropdown">
                              <span className="export-btn d-flex align-items-center justify-content-center text-white h-6 w-6 rounded">
                                <img src="/assets/dot-menu-black.svg" alt="# " />
                              </span>
                            </a>
                            <ul className="dropdown-menu dropdown-menu dropdown-menu-start dropdown-menu-lg-end dropdown-menu-group p-3">
                              <li>
                                <a
                                  href="#/"
                                  className="dropdown-item py-3 px-2"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    setShow({ isVisible: true, type: 'update-history' });
                                  }}
                                >
                                  <img
                                    className="me-2"
                                    src="/assets/ClockCounterClockwise.svg"
                                    alt=""
                                  />
                                  Update history
                                </a>
                              </li>

                              <li>
                                <button
                                  type="button"
                                  className="dropdown-item py-3 px-3"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    setShow({ isVisible: true, type: 'import' });
                                  }}
                                  // disabled
                                >
                                  <img
                                    className="me-2"
                                    src="/assets/import_icon.svg"
                                    alt=""
                                    // style={{ opacity: 0.5 }}
                                  />
                                  Import
                                </button>
                              </li>

                              <li>
                                <a
                                  href="#/"
                                  className="dropdown-item py-3 px-3"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    setShow({ isVisible: true, type: 'column-selector' });
                                  }}
                                >
                                  <img className="me-2" src="/assets/coulmn-selcter.svg" alt="" />
                                  Column selector
                                </a>
                              </li>

                              <li>
                                <Link
                                  to={`/comm-telephony/vendor-did-export-preview/${params.planId}`}
                                  className="dropdown-item py-3 px-3"
                                >
                                  <img className="me-2" src="/assets/Export.svg" alt="" />
                                  Export{' '}
                                </Link>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div className="vendor-search-wrap mb-4 ">
                        <div
                          className="collapse vendor-result bg-white rounded-3 p-4 collapse"
                          id="vendorSearchResult"
                        >
                          <div className="">
                            <div className="row align-items-center mb-3">
                              <div className="col-lg-3 col-sm-6">
                                <div className="row align-items-center">
                                  <div className="col-lg-4">
                                    <label
                                      className="w-100 text-primary fw-500 text-start text-lg-end"
                                      htmlFor="value-set"
                                    >
                                      MRC:
                                    </label>
                                  </div>

                                  <div className="col-lg-8">
                                    <div className="select mb-0">
                                      <div
                                        className="selectBtn"
                                        data-type="firstOption"
                                        onClick={() => {
                                          setIsToggled({
                                            type: 'mrc',
                                            isVisible: !isToggled.isVisible,
                                          });
                                        }}
                                      >
                                        {filter.mrc || 'Enter MRC'}
                                      </div>
                                      <div
                                        className={`selectDropdown ${
                                          isToggled?.type === 'mrc' && isToggled.isVisible === true
                                            ? 'toggle'
                                            : ''
                                        }`}
                                      >
                                        <div
                                          className="option"
                                          data-type="firstOption"
                                          onClick={() => {
                                            setFilter({ ...filter, mrc: 'Current value' });
                                            setIsToggled({ type: '', isVisible: false });
                                          }}
                                        >
                                          Current value
                                        </div>
                                        <div
                                          className="option"
                                          data-type="secondOption"
                                          onClick={() => {
                                            setFilter({ ...filter, mrc: 'Future value' });
                                            setIsToggled({ type: '', isVisible: false });
                                          }}
                                        >
                                          Future value
                                        </div>
                                        <div
                                          className="option"
                                          data-type="fourthOption"
                                          onClick={() => {
                                            setFilter({ ...filter, mrc: 'Old value' });
                                            setIsToggled({ type: '', isVisible: false });
                                          }}
                                        >
                                          Old value
                                        </div>
                                      </div>
                                    </div>{' '}
                                  </div>
                                </div>
                              </div>
                              <div className="col-lg-3 col-sm-6">
                                <div className="row align-items-center">
                                  <div className="col-lg-4">
                                    <label
                                      className="w-100 text-primary fw-500 text-start text-lg-end"
                                      htmlFor="value-set"
                                    >
                                      Channels:
                                    </label>
                                  </div>

                                  <div className="col-lg-8">
                                    <div className="select mb-0">
                                      <div
                                        className="selectBtn"
                                        data-type="firstOption"
                                        onClick={() => {
                                          setIsToggled({
                                            type: 'channels',
                                            isVisible: !isToggled.isVisible,
                                          });
                                        }}
                                      >
                                        {filter.channels || 'Enter channels'}
                                      </div>
                                      <div
                                        className={`selectDropdown ${
                                          isToggled?.type === 'channels' &&
                                          isToggled.isVisible === true
                                            ? 'toggle'
                                            : ''
                                        }`}
                                      >
                                        <div
                                          className="option"
                                          data-type="firstOption"
                                          onClick={() => {
                                            setFilter({ ...filter, channels: 'Buy Rate' });
                                            setIsToggled({ type: '', isVisible: false });
                                          }}
                                        >
                                          Buy Rate
                                        </div>

                                        <div
                                          className="option"
                                          data-type="secondOption"
                                          onClick={() => {
                                            setFilter({ ...filter, channels: 'Sell Rate' });
                                            setIsToggled({ type: '', isVisible: false });
                                          }}
                                        >
                                          Sell Rate
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <div className="col-lg-3 col-sm-6">
                                <div className="row align-items-center">
                                  <div className="col-lg-4">
                                    <label
                                      className="w-100 text-primary fw-500 text-start text-lg-end"
                                      htmlFor="value-set"
                                    >
                                      Status:
                                    </label>
                                  </div>

                                  <div className="col-lg-8">
                                    <div className="select mb-0">
                                      <div
                                        className="selectBtn"
                                        data-type="firstOption"
                                        onClick={() => {
                                          setIsToggled({
                                            type: 'status',
                                            isVisible: !isToggled.isVisible,
                                          });
                                        }}
                                      >
                                        {filter.status || 'Select status'}
                                      </div>
                                      <div
                                        className={`selectDropdown ${
                                          isToggled?.type === 'status' &&
                                          isToggled.isVisible === true
                                            ? 'toggle'
                                            : ''
                                        }`}
                                      >
                                        <div
                                          className="option"
                                          data-type="firstOption"
                                          onClick={() => {
                                            setFilter({ ...filter, status: 'All' });
                                            setIsToggled({ type: '', isVisible: false });
                                          }}
                                        >
                                          All
                                        </div>
                                        <div
                                          className="option"
                                          data-type="secondOption"
                                          onClick={() => {
                                            setFilter({ ...filter, status: 'Assigned' });
                                            setIsToggled({ type: '', isVisible: false });
                                          }}
                                        >
                                          Assigned
                                        </div>
                                        <div
                                          className="option"
                                          data-type="fourthOption"
                                          onClick={() => {
                                            setFilter({ ...filter, status: 'Unassigned' });
                                            setIsToggled({ type: '', isVisible: false });
                                          }}
                                        >
                                          Unassigned
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              <div className="col-lg-3 col-sm-6">
                                <div className="row align-items-center">
                                  <div className="col-lg-4">
                                    <label
                                      className="w-100 text-primary fw-500 text-start text-lg-end"
                                      htmlFor="value-set"
                                    >
                                      Country :
                                    </label>
                                  </div>

                                  <div className="col-lg-8">
                                    <div className="select mb-0">
                                      <div
                                        className="selectBtn"
                                        data-type="firstOption"
                                        onClick={() => {
                                          setIsToggled({
                                            type: 'country',
                                            isVisible: !isToggled.isVisible,
                                          });
                                        }}
                                      >
                                        {filter?.country?.name || 'select'}
                                      </div>
                                      <div
                                        className={`selectDropdown ${
                                          isToggled?.type === 'country' &&
                                          isToggled.isVisible === true
                                            ? 'toggle'
                                            : ''
                                        }`}
                                        style={{ maxHeight: '200px', overflowY: 'scroll' }}
                                      >
                                        {countries?.map((country, index) => (
                                          <div
                                            key={index}
                                            className="option"
                                            data-type="firstOption"
                                            onClick={() => {
                                              setFilter({
                                                ...filter,
                                                country: {
                                                  name: country.attributes.name,
                                                  id: country.id,
                                                },
                                              });
                                              formik.setFieldValue('country', country.id);
                                              setIsToggled({ type: '', isVisible: false });
                                            }}
                                          >
                                            {country?.attributes?.name}
                                          </div>
                                        ))}
                                      </div>
                                    </div>{' '}
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="row align-items-center mb-3">
                              <div className="col-lg-3 col-sm-6">
                                <div className="row align-items-center">
                                  <div className="col-lg-4">
                                    <label
                                      className="w-100 text-primary fw-500 text-start text-lg-end"
                                      htmlFor="value-set"
                                    >
                                      State:
                                    </label>
                                  </div>

                                  <div className="col-lg-8">
                                    <div className="select mb-0">
                                      <div
                                        className="selectBtn"
                                        data-type="firstOption"
                                        onClick={() => {
                                          setIsToggled({
                                            type: 'state',
                                            isVisible: !isToggled.isVisible,
                                          });
                                        }}
                                      >
                                        {filter?.state?.name || 'select'}
                                      </div>
                                      <div
                                        className={`selectDropdown ${
                                          isToggled?.type === 'state' &&
                                          isToggled.isVisible === true
                                            ? 'toggle'
                                            : ''
                                        }`}
                                        style={{ maxHeight: '200px', overflowY: 'scroll' }}
                                      >
                                        {states?.map((state, index) => (
                                          <div
                                            key={index}
                                            className="option"
                                            data-type="firstOption"
                                            onClick={() => {
                                              setFilter({
                                                ...filter,
                                                state: {
                                                  name: state.attributes.name,
                                                  id: state.id,
                                                },
                                              });
                                              formik.setFieldValue('state', state.id);
                                              setIsToggled({ type: '', isVisible: false });
                                            }}
                                          >
                                            {state?.attributes?.name}
                                          </div>
                                        ))}
                                      </div>
                                    </div>{' '}
                                  </div>
                                </div>
                              </div>

                              <div className="col-lg-3 col-sm-6">
                                <div className="row align-items-center">
                                  <div className="col-lg-4">
                                    <label
                                      className="w-100 text-primary fw-500 text-start text-lg-end"
                                      htmlFor="value-set"
                                    >
                                      City:
                                    </label>
                                  </div>

                                  <div className="col-lg-8">
                                    <div className="select mb-0">
                                      <div
                                        className="selectBtn"
                                        data-type="firstOption"
                                        onClick={() => {
                                          setIsToggled({
                                            type: 'city',
                                            isVisible: !isToggled.isVisible,
                                          });
                                        }}
                                      >
                                        {filter?.city?.name || 'select'}
                                      </div>
                                      <div
                                        className={`selectDropdown ${
                                          isToggled?.type === 'city' && isToggled.isVisible === true
                                            ? 'toggle'
                                            : ''
                                        }`}
                                        style={{ maxHeight: '200px', overflowY: 'scroll' }}
                                      >
                                        {cities?.map((city, index) => (
                                          <div
                                            key={index}
                                            className="option"
                                            data-type="firstOption"
                                            onClick={() => {
                                              setFilter({
                                                ...filter,
                                                city: {
                                                  name: city.attributes.name,
                                                  id: city.id,
                                                },
                                              });
                                              formik.setFieldValue('city', city.id);
                                              setIsToggled({ type: '', isVisible: false });
                                            }}
                                          >
                                            {city?.attributes?.name}
                                          </div>
                                        ))}
                                      </div>
                                    </div>{' '}
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className=" d-flex gap-3 align-items-center justify-content-end">
                              <button
                                type="button"
                                className="btn bg-black d-flex align-items-center justify-content-center text-white px-3 py-12px"
                                onClick={() => {
                                  handleActiveFilter();
                                }}
                              >
                                Apply
                              </button>
                              <div>
                                <a
                                  id="roleCancel"
                                  href="#/"
                                  className="d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    setFilter({
                                      mrc: '',
                                      channels: '',
                                      status: '',
                                      country: { name: '', id: '' },
                                      state: { name: '', id: '' },
                                      city: { name: '', id: '' },
                                    });
                                    setActiveFilter({
                                      mrc: '',
                                      channels: '',
                                      status: '',
                                      country: { name: '', id: '' },
                                      state: { name: '', id: '' },
                                      city: { name: '', id: '' },
                                    });
                                    setRefresh(!refresh);
                                  }}
                                >
                                  Reset
                                </a>
                              </div>
                              <a
                                href="#/"
                                type="button"
                                data-bs-toggle="collapse"
                                data-bs-target="#vendorSearchResult"
                                aria-expanded="false"
                                aria-controls="vendorSearchResult"
                                className="close-filter d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px"
                              >
                                Close
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="table-responsive">
                        <table className="table table-width-mobile">
                          <thead>
                            <tr>
                              {updateColumn?.map(
                                (column) =>
                                  column.checked && (
                                    <th scope="col" key={column.id}>
                                      {column.id === 'number' ? (
                                        <div className="check-box">
                                          <input
                                            type="checkbox"
                                            id={column.id}
                                            checked={
                                              selectedItemsForBulkSelection?.length ===
                                              numberPlanRecords?.data?.length
                                            }
                                            onChange={() => {}}
                                          />
                                          <label
                                            className="text-primary mb-0"
                                            htmlFor={column.id}
                                            onClick={() => setIsAllSelected(!isAllSelected)}
                                          >
                                            {column.name}
                                          </label>
                                        </div>
                                      ) : (
                                        column.name
                                      )}
                                    </th>
                                  )
                              )}
                              <th scope="col" />
                            </tr>
                          </thead>
                          <tbody>
                            {numberPlanRecords?.data?.length > 0 &&
                              numberPlanRecords?.data?.map((plan, index) => (
                                <NumberAddPlanList
                                  key={index}
                                  PlanId={plan?.id}
                                  carrierDateId="date1"
                                  number={plan?.attributes?.number}
                                  countryCode={plan?.attributes?.country_code}
                                  prefix={plan?.attributes?.prefix}
                                  mrc={parseFloat(
                                    plan?.attributes?.monthly_recurring_cost,
                                    10
                                  )?.toFixed(2)}
                                  channel={plan?.attributes?.channels}
                                  country={
                                    normalizedData?.country[plan?.attributes?.country_id]
                                      ?.attributes?.name
                                  }
                                  state={
                                    normalizedData?.state[plan?.attributes?.state_id]?.attributes
                                      ?.name
                                  }
                                  city={
                                    normalizedData?.city[plan?.attributes?.city_id]?.attributes
                                      ?.name
                                  }
                                  status={plan?.attributes?.status || '---'}
                                  carrierDate={moment(plan?.attributes?.created_at)?.format(
                                    'DD-MM-YYYY'
                                  )}
                                  setShow={setShow}
                                  plan={plan}
                                  handleBulkSelection={handleBulkSelection}
                                  selectedItemsForBulkSelection={selectedItemsForBulkSelection}
                                  updateColumn={updateColumn}
                                  planName={planDetails?.attributes?.name}
                                />
                              ))}
                          </tbody>
                        </table>
                        {numberPlanRecords?.isLoading && (
                          <div
                            style={{
                              width: '100%',
                              height: 'max-content',
                              display: 'flex',
                              justifyContent: 'center',
                              alignItems: 'center',
                            }}
                          >
                            <SpinningLoader />
                          </div>
                        )}
                        {numberPlanRecords?.data?.length === 0 && <NoMatchingRecords />}
                      </div>

                      {numberPlanRecords?.meta?.pagination != null &&
                        numberPlanRecords?.data?.length > 0 && (
                          <Pagination
                            handlePagination={handlePaginationFunction}
                            count={numberPlanRecords?.meta?.pagination?.count}
                            currentPage={numberPlanRecords?.meta?.pagination?.current_page}
                            perPage={numberPlanRecords?.meta?.pagination?.per_page}
                            totalPages={numberPlanRecords?.meta?.pagination?.total_pages}
                          />
                        )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <AddNewRecord
        show={show?.isVisible && show?.type === 'add-new-record'}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        formik={formik}
        countries={countries}
        states={states}
        cities={cities}
        dataSubmitting={dataSubmitting}
      />
      <EditRecord
        show={show?.isVisible && show?.type === 'edit-record'}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        formik={formik}
        dataSubmitting={dataSubmitting}
        data={show?.data}
        countries={countries}
        states={states}
        cities={cities}
      />
      <SetValue
        show={show?.isVisible && show?.type === 'set-value'}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        formik={formik}
        data={show?.data}
        countries={countries}
        states={states}
        cities={cities}
        dataSubmitting={dataSubmitting}
        setShow={setShow}
      />
      <PreviewSetValue
        show={show?.isVisible && show?.type === 'set-value-preview'}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        setShow={setShow}
        searchTerm={(e) => setKey(e)}
        formik={formik}
        planName={planDetails?.attributes?.name}
        paginatedDataForPreview={previewSetValue}
        normalizedData={normalizedData}
        handlePaginationFunctionPreview={handlePaginationFunctionPreview}
        planId={params?.planId}
        params={params}
      />
      <SetValueConformationBox
        show={show?.isVisible && show?.type === 'set-value-confirm'}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        formik={formik}
        handleSetValue={handleSetValueBulkUpdate}
      />
      <Delete
        heading={`Delete ${show?.data?.name}`}
        part1="This action will Delete the number "
        part2={show?.data?.number}
        tail=" from the list."
        show={show?.isVisible && show?.type === 'delete-plan'}
        loading={dataSubmitting}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        deleteSwitch={() => {
          handleDelete(show?.id);
        }}
      />
      <UpdateHistory
        show={show?.isVisible && show?.type === 'update-history'}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        setUpdateHistoryFilter={setUpdateHistoryFilter}
        updateHistoryFilter={updateHistoryFilter}
        updateHistory={updateHistory}
        exportUpdateHistory={handleExportUpdateHistory}
      />
      <ImportPlan
        show={show?.isVisible && show?.type === 'import'}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        importPlanFile={handleImportPlanFile}
      />
      <ColumnSelector
        show={show?.isVisible && show?.type === 'column-selector'}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        updateColumn={updateColumn}
        setUpdateColumn={setUpdateColumn}
      />

      <DidPlanDetails
        show={show?.isVisible && show?.type === 'did-plan-details'}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        planDetails={show?.data}
      />

      <CommonModal
        isVisible={
          show?.isVisible && (show?.type === 'enable-did-plan' || show?.type === 'disable-did-plan')
        }
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        title={show?.type === 'enable-did-plan' ? 'Enable DID Plan' : ' Disable DID Plan'}
        text=" the plan."
        label={`To confirm this action please type “${show?.key}”`}
        actionType={show?.key}
        btnLabel={show?.key}
        actionKey={show?.key}
        isProcessing={dataSubmitting}
        handleAction={() => {
          setToastAction({
            isVisible: true,
            type: 'error',
            message: 'You have no api adding',
          });
          setShow({ isVisible: false, type: '' });
        }}
      />
      {toastAction.type === 'success' ? (
        <ToastSuccess
          id="RenameWidgetMsg"
          onClose={() => {
            setToastAction({ isVisible: false, message: '' });
          }}
          showToast={toastAction?.isVisible}
        >
          <span>{toastAction?.message}</span>
        </ToastSuccess>
      ) : (
        <ToastError
          id="RenameWidgetMsg"
          onClose={() => {
            setToastAction({ isVisible: false, message: '' });
          }}
          showToast={toastAction?.isVisible}
          isSuccess={false}
        >
          <span>{toastAction?.message}</span>
        </ToastError>
      )}
    </Layout>
  );
}

export default VendorDid;
