/* eslint-disable max-len */
/* eslint-disable indent */
import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useFormik } from 'formik';
import normalize from 'json-api-normalizer';
import Layout from '../../../common/layout';
import {
  ListPaginatedCarrierPlanRateSheets,
  ListPaginatedCarrierPlanRateSheetsCSVExport,
} from '../../../common/api-collection/Telephony/CarrierPlanRateSheets';
import { GetCarrierPlan } from '../../../common/api-collection/Telephony/CarrierPlans';
import AddPlanList from '../components/AddPlanList';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import ToastSuccess from '../../../common/components/toast/ToastSucess';
import ToastError from '../../../common/components/toast/ToastError';
import Pagination from '../components/pagination/Pagination';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';
import FilterDropdown from '../../../common/components/common/FilterDropdown';
import FilterOption from '../../../common/components/common/FilterOption';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';

function VendorCarrierExportPreview() {
  const params = useParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItemsForBulkSelection, setSelectedItemsForBulkSelection] = useState([]);
  const [page, setPage] = useState();
  const [normalizedData, setNormalizedData] = useState();
  const [carrierPlanDetails, setCarrierPlanDetails] = useState();
  const [toastAction, setToastAction] = useState({
    isVisible: false,
    type: 'csv',
    message: '',
  });
  const [paginatedCarriersPlanRates, setPaginatedCarriersPlanRates] = useState({
    data: {},
    links: {},
    meta: {},
    isLoading: false,
  });
  const [selectedFilter, setSelectedFilter] = useState({
    isEnable: null,
    PlanType: null,
  });
  const [activeFilter, setActiveFilter] = useState({
    isEnable: '',
    PlanType: '',
  });

  const updateColumn = [
    // { id: 'prefix', name: 'Prefix', checked: true, disabled: true },
    { id: 'areacode', name: 'Area Code', checked: true, disabled: true },
    { id: 'buyrate', name: 'Buy Rate', checked: true, disabled: true },
    { id: 'buystartnextpulse', name: 'Start/NextPulse(S)', checked: true, disabled: false },
    { id: 'buyeffectiveon', name: 'Effective On', checked: true, disabled: false },
    { id: 'sellrate', name: 'Sell Rate', checked: true, disabled: true },
    { id: 'sellstartnextpulse', name: 'Start/NextPulse(S)', checked: true, disabled: false },
    { id: 'selleffectiveon', name: 'Effective On', checked: true, disabled: false },
    { id: 'country', name: 'Country', checked: true, disabled: false },
    { id: 'state', name: 'State', checked: true, disabled: false },
    { id: 'city', name: 'City', checked: true, disabled: false },
  ];

  const validate = () => {};

  const formik = useFormik({
    initialValues: {
      country: '',
      state: '',
      city: '',
      areaCode: '',

      buyRate: '',
      buyEffectiveOn: '',
      buyStarPulse: '',
      buyNextPluse: '',

      sellRate: '',
      sellEffectiveOn: '',
      sellStarPulse: '',
      sellNextPluse: '',

      enable: false,

      selectField: '',
      setValueTo: '',
      startPulse: '',
      nextPulse: '',
      effectiveDate: '',
      applyValueFilterByType: '',
      applyValueFilterBySelectType: '',
      fileType: 'csv',
    },
    validate,
    onSubmit: () => {},
  });

  const handleApplyFilter = () => {
    setActiveFilter({
      ...activeFilter,
      isEnable: selectedFilter?.isEnable?.value,
      PlanType: selectedFilter?.PlanType?.value,
    });
  };

  const handleClearFilter = () => {
    setSelectedFilter({
      isEnable: null,
      PlanType: null,
    });
  };

  const handleCloseFilter = () => {
    setActiveFilter({ isEnable: '', PlanType: '' });
    setSelectedFilter({
      isEnable: null,
      PlanType: null,
    });
  };

  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  const convertCarriersPlanRatesFormat = (response) => {
    if (!response || !response.data || !response.included) return [];
    const includedMap = response.included.reduce((acc, item) => {
      acc[`${item.type}_${item.id}`] = item;
      return acc;
    }, {});
    return response.data.map((item) => {
      const entryIds = item.relationships?.entries?.data?.map((entry) => entry.id) || [];
      const buyRateEntry =
        includedMap[
          `entries_${entryIds.find(
            (id) => includedMap[`entries_${id}`]?.attributes?.type === 'buy_rate'
          )}`
        ];
      const sellRateEntry =
        includedMap[
          `entries_${entryIds.find(
            (id) => includedMap[`entries_${id}`]?.attributes?.type === 'sell_rate'
          )}`
        ];
      return {
        ...item,
        attributes: {
          ...item.attributes,
          buy_rate: buyRateEntry || null,
          sell_rate: sellRateEntry || null,
        },
      };
    });
  };

  const handleBulkSelection = (selectedplans) => {
    const existingItem = selectedItemsForBulkSelection.find(
      (plan) => plan?.id === selectedplans?.id
    );
    if (existingItem) {
      const newArray = selectedItemsForBulkSelection.filter(
        (plan) => plan?.id !== selectedplans?.id
      );
      setSelectedItemsForBulkSelection(newArray);
    } else {
      setSelectedItemsForBulkSelection([...selectedItemsForBulkSelection, selectedplans]);
    }
  };

  const handleBulkExport = () => {
    const data = {
      carrierPlanId: '',
      countryId: '78',
      stateId: '12',
      cityId: '3',
      areaCode: '',
      isEnabled: '',
      type: activeFilter?.PlanType,
      createdAt: '',
    };
    ListPaginatedCarrierPlanRateSheetsCSVExport(data, 'csv')
      ?.then((res) => {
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
      ?.catch((error) => {
        if (error?.response?.status === 500) {
          setToastAction({
            isVisible: true,
            type: 'failed',
            message: 'Something went wrong.',
          });
        } else if (error) {
          setToastAction({
            isVisible: true,
            type: 'failed',
            message: 'Failed export.',
          });
        }
      });
  };

  useEffect(() => {
    setPaginatedCarriersPlanRates({
      isLoading: true,
    });
    ListPaginatedCarrierPlanRateSheets(
      searchTerm,
      page,
      params.id,
      '',
      '',
      '',
      '',
      activeFilter?.isEnable,
      activeFilter?.PlanType
    )?.then((response) => {
      const transformedArray = convertCarriersPlanRatesFormat(response);

      setPaginatedCarriersPlanRates({
        data: transformedArray,
        links: response?.links,
        meta: response?.meta,
        isLoading: false,
        included: response?.included,
      });
      const normalized = normalize(response);
      setNormalizedData(normalized);
    });
  }, [searchTerm, page, activeFilter?.isEnable]);

  useEffect(() => {
    GetCarrierPlan(params.id)?.then((response) => {
      setCarrierPlanDetails(response);
    });
  }, []);

  return (
    <Layout
      title="Gsoft admin"
      headerTitle="Gsoft admin"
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
                        <Link to="/comm-telephony/vendor-management#vendor-carrier-plan">
                          Carrier Plan
                        </Link>
                      </li>
                      <span className="mx-2">{'>'}</span>
                      <li className="breadcrumb-item breadcrumb-item-vendor fw-medium">
                        <Link to={`/comm-telephony/vendor-carrier-add-plan/${params?.id}`}>
                          Carrier Incoming
                        </Link>
                      </li>
                      <span className="mx-2">{'>'}</span>
                      <li
                        className="breadcrumb-item breadcrumb-item-vendor fw-medium active"
                        aria-current="page"
                      >
                        {carrierPlanDetails?.data?.attributes?.name}
                        <span className="fw-normal text-secondary">(Export Preview)</span>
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
                              label="Enabled/Disabled"
                              selectedOptionName={
                                selectedFilter?.isEnable
                                  ? selectedFilter?.isEnable?.attributes?.name
                                  : 'All'
                              }
                            >
                              {[
                                { id: 1, attributes: { name: 'Active' }, value: true },
                                { id: 2, attributes: { name: 'Inactive' }, value: false },
                              ]?.map((status) => (
                                <li
                                  key={status?.id}
                                  onClick={() => {
                                    setSelectedFilter({
                                      ...selectedFilter,
                                      isEnable: status || '',
                                    });
                                  }}
                                  className={`cursor-pointer bg-titan-water-hover color-blue-active-hover rounded ${
                                    selectedFilter?.isEnable &&
                                    selectedFilter?.isEnable?.id === status?.id &&
                                    'active'
                                  }`}
                                  style={{ padding: '10px', marginBottom: '2px' }}
                                >
                                  {status?.attributes?.name}
                                </li>
                              ))}
                            </FilterOption>
                            {/* <FilterOption
                              label="Value of"
                              selectedOptionName={
                                selectedFilter?.PlanType
                                  ? selectedFilter?.PlanType?.attributes?.name
                                  : 'All'
                              }
                            >
                              {[
                                { id: 1, attributes: { name: 'Buy Rate' }, value: 'buy_rate' },
                                { id: 2, attributes: { name: 'Sell Rate' }, value: 'sell_rate' },
                              ]?.map((status) => (
                                <li
                                  key={status?.id}
                                  onClick={() => {
                                    setSelectedFilter({
                                      ...selectedFilter,
                                      PlanType: status || '',
                                    });
                                  }}
                                  className={`cursor-pointer bg-titan-water-hover color-blue-active-hover rounded ${
                                    selectedFilter?.PlanType &&
                                    selectedFilter?.PlanType?.id === status?.id &&
                                    'active'
                                  }`}
                                  style={{ padding: '10px', marginBottom: '2px' }}
                                >
                                  {status?.attributes?.name}
                                </li>
                              ))}
                            </FilterOption> */}
                          </FilterDropdown>
                        </div>

                        <div className="col-lg-7 col-sm-6 col-12 mt-3 mt-sm-0 text-end d-flex gap-3 align-items-center justify-content-between justify-content-start justify-content-sm-end">
                          <div className="mb-0 text-primary fw-medium">Export</div>

                          <div>
                            <select
                              className="form-select form-control bg-white"
                              name="fileType"
                              aria-label="Default select example"
                              onChange={formik.handleChange}
                              onBlur={formik.handleBlur}
                              value={formik.values.fileType}
                            >
                              <option value="csv">MS Excel</option>
                              <option value="pdf">Pdf</option>
                              <option value="word">Word</option>
                              <option value="three">Three</option>
                            </select>
                          </div>

                          <button
                            type="button"
                            // href="#/"
                            id="export"
                            className="btn bg-black fw-medium fs-14px text-white px-3 py-12px"
                            onClick={(e) => {
                              e.preventDefault();
                              handleBulkExport(formik.values.fileType);
                            }}
                            disabled
                          >
                            Export
                          </button>
                          <Link
                            to={`/comm-telephony/vendor-carrier-add-plan/${params?.id}`}
                            role="button"
                            className="d-flex align-items-center justify-content-center btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px"
                          >
                            Cancel
                          </Link>
                        </div>
                      </div>

                      <div className="table-responsive">
                        <table className="table table-width-mobile">
                          <thead>
                            <tr>
                              <th scope="col"> Area Code</th>
                              <th scope="col">Buy Rate</th>
                              <th scope="col">Start/Next Pulse(S)</th>
                              <th scope="col">Effective On</th>
                              <th scope="col">Sell Rate</th>
                              <th scope="col">Start/Next Pulse(S)</th>
                              <th scope="col">Effective On</th>
                              <th scope="col">Country</th>
                              <th scope="col">State</th>
                              <th scope="col">City</th>
                              <th />
                            </tr>
                          </thead>
                          <tbody>
                            {paginatedCarriersPlanRates?.data?.length > 0 &&
                              paginatedCarriersPlanRates?.data?.map((plan) => (
                                <AddPlanList
                                  key={plan?.id}
                                  formik={formik}
                                  plan={plan}
                                  normalizedData={normalizedData}
                                  updateColumn={updateColumn}
                                  handleBulkSelection={handleBulkSelection}
                                  selectedItemsForBulkSelection={selectedItemsForBulkSelection}
                                  isCheckBox={false}
                                  isMenu={false}
                                />
                              ))}
                          </tbody>
                        </table>
                        {paginatedCarriersPlanRates?.isLoading && (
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
                        {!paginatedCarriersPlanRates?.isLoading &&
                          paginatedCarriersPlanRates?.data?.length === 0 && (
                            <NoMatchingRecords title="NO RECORDS FOUND" />
                          )}
                      </div>

                      {paginatedCarriersPlanRates?.meta?.pagination != null &&
                        paginatedCarriersPlanRates?.data?.length !== 0 && (
                          <Pagination
                            handlePagination={handlePaginationFunction}
                            count={paginatedCarriersPlanRates?.meta?.pagination?.count}
                            currentPage={paginatedCarriersPlanRates?.meta?.pagination?.current_page}
                            perPage={paginatedCarriersPlanRates?.meta?.pagination?.per_page}
                            totalPages={paginatedCarriersPlanRates?.meta?.pagination?.total_pages}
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

export default VendorCarrierExportPreview;
