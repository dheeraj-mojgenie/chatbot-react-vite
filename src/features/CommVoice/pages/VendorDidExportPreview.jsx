/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable indent */
import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useFormik } from 'formik';
import moment from 'moment';
import normalize from 'json-api-normalizer';
import {
  VendorNumberPlanRecordsListPaginatedTelephony,
  VendorNumberPlanRecordBulkExport,
} from '../../../common/api-collection/Telephony/NumberPlanRecords';
import Layout from '../../../common/layout';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import ToastSuccess from '../../../common/components/toast/ToastSucess';
import ToastError from '../../../common/components/toast/ToastError';
import Pagination from '../components/pagination/Pagination';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';
import NumberAddPlanList from '../components/NumberAddPlanList';
import { GetNumberPlans } from '../../../common/api-collection/Telephony/NumberPlans';
import FilterDropdown from '../../../common/components/common/FilterDropdown';
import FilterOption from '../../../common/components/common/FilterOption';
import GetCountries from '../../../common/api-collection/Common/Countries';
import GetCities from '../../../common/api-collection/Common/Cities';
import GetStates from '../../../common/api-collection/Common/States';
import useStore from '../store/store';

function VendorDidExportPreview() {
  const params = useParams();
  const { vendorCarrierPlanSection } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState();
  const [normalizedData, setNormalizedData] = useState();
  const [numberPlanRecordDetails, setNumberPlanRecordDetails] = useState();
  const [countrys, setCountrys] = useState();
  const [cities, setCities] = useState([]);
  const [states, setStates] = useState([]);
  const [numberPlanRecords, setNumberPlanRecords] = useState({
    data: {},
    links: {},
    meta: {},
    isLoading: false,
  });
  const [toastAction, setToastAction] = useState({
    isVisible: false,
    type: '',
    message: '',
  });
  const [selectedFilter, setSelectedFilter] = useState({
    country: null,
    city: null,
    state: null,
  });
  const [activeFilter, setActiveFilter] = useState({
    country: '',
    state: '',
    city: '',
  });

  const updateColumn = [
    { id: 'number', name: 'Number', checked: true, disabled: true },
    { id: 'mrc', name: 'MRC', checked: true, disabled: true },
    { id: 'channels', name: 'Channels', checked: true, disabled: false },
    { id: 'country', name: 'Country', checked: true, disabled: false },
    { id: 'state', name: 'State', checked: true, disabled: false },
    { id: 'city', name: 'City', checked: true, disabled: false },
    { id: 'status', name: 'Status', checked: true, disabled: false },
    { id: 'date', name: 'Date', checked: true, disabled: false },
  ];

  const validate = () => {};

  const formik = useFormik({
    initialValues: {
      fileType: 'csv',
      country: '',
      state: '',
      city: '',
    },
    validate,
    onSubmit: () => {},
  });

  const handleClearFilter = () => {
    setSelectedFilter({
      country: null,
      city: null,
      state: null,
    });
  };

  const handleCloseFilter = () => {
    setActiveFilter({ country: '', city: '', state: '' });
  };

  const handleApplyFilter = () => {
    const { country, city, state } = selectedFilter;
    setActiveFilter({
      country,
      city,
      state,
    });
  };

  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  const handleBulkExport = () => {
    VendorNumberPlanRecordBulkExport(
      'csv',
      '',
      activeFilter?.country?.id || 78,
      activeFilter?.state?.id,
      activeFilter?.city?.id
    )
      .then((res) => {
        const blob = new Blob([res], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'carrier_plan.csv';
        a.click();
        window.URL.revokeObjectURL(url);

        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'You have successfully Exported',
        });
      })
      .catch((error) => {
        setToastAction({
          isVisible: true,
          type: 'failed',
          message: 'Something went wrong.',
        });
        if (error?.response?.status === 500) {
          setToastAction({
            isVisible: true,
            type: 'failed',
            message: 'Something went wrong.',
          });
        } else if (error?.response?.status === 422) {
          if (error?.response?.data?.message) {
            setToastAction({
              isVisible: true,
              type: 'failed',
              message: error?.response?.data?.message,
            });
          }
        }
      });
  };

  useEffect(() => {
    setNumberPlanRecords({ isLoading: true });
    VendorNumberPlanRecordsListPaginatedTelephony(
      searchTerm,
      page,
      params?.id,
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
      const normalized = normalize(response);
      setNormalizedData(normalized);
    });
  }, [searchTerm, page, activeFilter]);

  useEffect(() => {
    GetNumberPlans(params.id)?.then((response) => {
      setNumberPlanRecordDetails(response);
    });
  }, []);

  useEffect(() => {
    GetCountries().then((response) => {
      setCountrys(response?.data);
    });
  }, []);

  useEffect(() => {
    if (formik.values?.country) {
      GetStates(formik.values?.country)?.then((response) => {
        setStates(response?.data);
      });
    }
  }, [formik.values?.country, selectedFilter]);

  useEffect(() => {
    if (formik.values?.country && formik.values?.state) {
      GetCities(formik.values?.country, formik.values?.state)?.then((response) => {
        setCities(response?.data);
      });
    }
  }, [formik.values?.state, selectedFilter]);

  return (
    <Layout
      title="Gsoft admin"
      headerTitle="Admin Settings"
      favIcon="/favicon-admin.ico"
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
                        <Link to={`/comm-telephony/vendor-did/${params?.id}`}>
                          {vendorCarrierPlanSection?.type === 'did' ? 'DID Plan' : 'TF Plan'}
                        </Link>
                      </li>
                      <span className="mx-2">{'>'}</span>
                      <li
                        className="breadcrumb-item breadcrumb-item-vendor fw-medium text-primary active"
                        aria-current="page"
                      >
                        {numberPlanRecordDetails?.data?.attributes?.name}{' '}
                        <span className="text-secondary">(Export Preview)</span>
                      </li>
                    </ol>
                  </nav>
                </div>

                <div className="col-12 col-sm-6 d-flex justify-content-start justify-content-sm-end mt-3 mt-sm-0 ">
                  <p className="text-primary mb-0 ">Update_05/05/2023</p>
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
                              setSearchTerm(e.target.value);
                            }}
                            clearBtn={() => {
                              setSearchTerm('');
                            }}
                            searchTerm={searchTerm}
                          />
                        </div>
                        <div className="col-2 col-sm-2 col-lg-2 filter-col d-flex">
                          <FilterDropdown
                            onApplyFilter={handleApplyFilter}
                            onClearFilter={handleClearFilter}
                            onCloseFilter={handleCloseFilter}
                          >
                            <FilterOption
                              label="Region"
                              selectedOptionName={
                                selectedFilter?.country?.attributes?.name
                                  ? selectedFilter?.country?.attributes?.name
                                  : '-No country selected-'
                              }
                            >
                              {countrys?.map((item) => (
                                <li
                                  key={item?.id}
                                  onMouseDown={() => {
                                    setSelectedFilter({
                                      ...selectedFilter,
                                      country: item,
                                      state: '',
                                      city: '',
                                    });
                                    formik.setFieldValue('country', item?.id);
                                  }}
                                  className={`cursor-pointer bg-titan-water-hover color-blue-active-hover rounded ${
                                    selectedFilter?.country &&
                                    selectedFilter?.country?.id === item?.id
                                      ? 'active'
                                      : ''
                                  }`}
                                  style={{
                                    padding: '10px',
                                    marginBottom: '2px',
                                  }}
                                >
                                  {item?.attributes?.name}
                                </li>
                              ))}
                            </FilterOption>
                            <FilterOption
                              label="State"
                              selectedOptionName={
                                selectedFilter?.state?.attributes?.name
                                  ? selectedFilter?.state?.attributes?.name
                                  : '-No state selected-'
                              }
                            >
                              {states?.map((item) => (
                                <li
                                  key={item?.id}
                                  onMouseDown={() => {
                                    setSelectedFilter({
                                      ...selectedFilter,
                                      state: item,
                                      city: '',
                                    });
                                    formik.setFieldValue('state', item?.id);
                                  }}
                                  className={`cursor-pointer bg-titan-water-hover color-blue-active-hover rounded ${
                                    selectedFilter?.state && selectedFilter?.state?.id === item?.id
                                      ? 'active'
                                      : ''
                                  }`}
                                  style={{ padding: '10px', marginBottom: '2px' }}
                                >
                                  {item?.attributes?.name}
                                </li>
                              ))}
                            </FilterOption>
                            <FilterOption
                              label="City"
                              selectedOptionName={
                                selectedFilter?.city?.attributes?.name
                                  ? selectedFilter?.city?.attributes?.name
                                  : '-No city selected-'
                              }
                            >
                              {cities?.map((item) => (
                                <li
                                  key={item?.id}
                                  onMouseDown={() => {
                                    setSelectedFilter({
                                      ...selectedFilter,
                                      city: item,
                                    });
                                    formik.setFieldValue('city', item?.id);
                                  }}
                                  className={`cursor-pointer bg-titan-water-hover color-blue-active-hover rounded ${
                                    selectedFilter?.city && selectedFilter?.city?.id === item?.id
                                      ? 'active'
                                      : ''
                                  }`}
                                  style={{ padding: '10px', marginBottom: '2px' }}
                                >
                                  {item?.attributes?.name}
                                </li>
                              ))}
                            </FilterOption>
                          </FilterDropdown>
                        </div>

                        <div className="col-lg-7 col-sm-6 col-12 mt-3 mt-sm-0 text-end d-flex gap-3 align-items-center justify-content-between justify-content-start justify-content-sm-end">
                          <div className="mb-0 text-primary fw-medium ">Export </div>

                          <div>
                            <select
                              id="fileType"
                              className="form-select form-control bg-white"
                              aria-label="Default select example"
                              onChange={formik.handleChange}
                              onBlur={formik.handleBlur}
                              value={formik.values.fileType}
                            >
                              <option value="csv">Csv</option>
                              <option value="excel">MS Excel</option>
                              <option value="pdf">Pdf</option>
                              <option value="word">word</option>
                              <option value="three">Three</option>
                            </select>
                          </div>
                          <a
                            href="#/"
                            id="export"
                            className="btn bg-black fw-medium fs-14px text-white px-3 py-12px "
                            onMouseDown={(e) => {
                              e.preventDefault();
                              handleBulkExport(formik.values.fileType);
                            }}
                          >
                            Export
                          </a>
                          <Link
                            to={`/comm-telephony/vendor-did/${params?.id}`}
                            type="button"
                            className="d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px"
                          >
                            Cancel{' '}
                          </Link>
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
                                      {column.name}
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
                                  plan={plan}
                                  updateColumn={updateColumn}
                                  // planName={planDetails?.attributes?.name}
                                  setShow={() => {}}
                                  handleBulkSelection={() => {}}
                                  selectedItemsForBulkSelection={[]}
                                  isCheckbox={false}
                                  isDropdown={false}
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
                        numberPlanRecords?.data?.length !== 0 && (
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

export default VendorDidExportPreview;
