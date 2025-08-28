import React, { useEffect, useState } from 'react';
import moment from 'moment';
import { Link, useParams } from 'react-router-dom';
import Layout from '../../../common/layout';
import {
  CSVExportCarrierGroupUsage,
  ListAllCarrierGroupUsages,
  ListPaginatedCarrierGroups,
} from '../../../common/api-collection/Telephony/CarrierGroupsUsage';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import VendorCarrierUsageList from './VendorCarrierUsageList';
import Pagination from '../components/pagination/Pagination';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';
import FilterDropdown from '../../../common/components/common/FilterDropdown';
import FilterOption from '../../../common/components/common/FilterOption';
import SidebarMenuList from '../components/common/SidebarMenuList';
import ToastSuccess from '../../../common/components/toast/ToastSucess';
import ToastError from '../../../common/components/toast/ToastError';

function VendorCarrierUsage() {
  const params = useParams();
  const [usageData, setUsageData] = useState([]);
  const [paginationData, setPaginationData] = useState([]);
  const [page, setPage] = useState();
  const [searchTerm, setSearchTerm] = useState('');
  const [pageLoading, setPageLoading] = useState({ isLoading: false, type: '' });
  const [toastAction, setToastAction] = useState({ isVisible: false, message: '', type: '' });
  const [selectedFilter, setSelectedFilter] = useState({
    carrierGroup: null,
    paymentType: null,
    isEnable: null,
  });
  const [activeFilter, setActiveFilter] = useState({
    carrierGroup: '',
    paymentType: '',
    isEnable: '',
  });

  const handleClearFilter = () => {
    setSelectedFilter({
      carrierGroup: null,
      paymentType: null,
      isEnable: null,
    });
  };

  const handleCloseFilter = () => {
    setSelectedFilter({
      carrierGroup: null,
      paymentType: null,
      isEnable: null,
    });
    setActiveFilter({ isEnable: '', paymentType: '', carrierGroup: '' });
  };

  const handleApplyFilter = () => {
    const { isEnable, carrierGroup, paymentType } = selectedFilter;
    setActiveFilter({
      ...activeFilter,
      carrierGroup: carrierGroup?.id ? parseInt(carrierGroup.id, 10) : '',
      paymentType: paymentType?.value ?? '',
      isEnable: isEnable?.value ?? '',
    });
  };

  const handleBulkExport = () => {
    CSVExportCarrierGroupUsage()
      .then((res) => {
        const blob = new Blob([res], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'usage.csv';
        a.click();
        window.URL.revokeObjectURL(url);
        setToastAction({
          isVisible: true,
          message: 'You have successfully Export switch',
          type: 'success',
        });
      })
      ?.catch((error) => {
        if (error?.response?.status === 500) {
          setToastAction({
            isVisible: true,
            message: 'Something went wrong.',
            type: 'failed',
          });
        } else {
          setToastAction({
            isVisible: true,
            type: 'failed',
            message: error?.response?.data?.error?.message,
          });
        }
      });
  };

  const handlePaginationFunction = (data) => {
    setPage(parseInt(data, 10));
  };

  const formatDateTime = (dateTimeString) => {
    const formattedDateTime = moment(dateTimeString).format('DD MMM YYYY hh:mm A');
    return formattedDateTime;
  };

  useEffect(() => {
    ListAllCarrierGroupUsages()
      .then((response) => {
        setPaginationData(response.meta.pagination);
      })
      .finally(() => {});
  }, []);

  useEffect(() => {
    setPageLoading({ isLoading: true, type: '' });
    ListPaginatedCarrierGroups(
      searchTerm,
      page,
      activeFilter?.paymentType,
      activeFilter?.isEnable,
      params?.id
    )
      .then((response) => {
        setUsageData(response?.data);
        setPageLoading({ isLoading: false, type: '' });
      })
      .finally(() => {});
  }, [page, searchTerm, activeFilter?.paymentType, activeFilter?.isEnable, params?.id]);

  return (
    <Layout
      title="Gsoft admin"
      headerTitle="Gsoft admin"
      favIcon="/assets/favIcons/favicon-admin.ico"
      active="/app/comm-telephony/vendor-carrier-usage"
      sideNavIcon="/assets/comm-voice-logo.svg"
    >
      <div className="wrapper">
        <div className="bg-gray-bright w-100">
          <div className="gap-3 p-16px p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit">
            <div className="bg-white shadow-1 rounded pt-20px pb-20px ps-20px pe-20px scrollbox-content h-100 roles-mobile-padding">
              <div className="d-flex gap-2 left-mob vendor-left-mob mb-0 mb-lg-4 mb-sm-4 mb-md-4 mb-xl-4 align-items-center">
                <div className="bg-dark-gray-color left-widget d-none d-lg-block">
                  <Link
                    to="/comm-telephony/vendor-management#vendor-carriers"
                    className="d-flex justify-content-center"
                  >
                    <img src="/assets/leftback.svg" alt="" />
                  </Link>
                </div>
                <div className="roles-top">
                  <h5 className="fs-16px fw-500 d-flex gap-2 mb-0">
                    <Link
                      to="/comm-telephony/vendor-plans-and-packges-mobile/"
                      className="d-block d-lg-none"
                    >
                      <img src="/assets/left-arrow-black.svg" className="me-2" alt="" />
                    </Link>{' '}
                    Vendor Operations
                  </h5>
                </div>
              </div>
              <div className="pb-3 mt-1">
                <div className="row">
                  <SidebarMenuList activeId={1} />
                  <div className="col-lg-9 col-sm-12">
                    <div className="scroll-custom scroll-carrier carrier-pad">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <p className="mb-0 fs-14px fw-medium">
                          <Link to="/comm-telephony/vendor-management#vendor-carriers">
                            Carrier Group
                          </Link>{' '}
                          (Carrier 01) <span className="fs-16px text-secondary">&gt;</span>{' '}
                          <span className="fw-normal">Usage</span>
                        </p>
                        <p className="mb-0">
                          <span className="text-primary fw-medium">{usageData?.length} </span>
                          <span className="text-secondary">Records available</span>
                        </p>
                      </div>
                      <div className="d-flex justify-content-between align-items-center mt-lg-2 mt-0 mt-sm-4 mb-2 row">
                        <div className="col-lg-4 col-sm-4 col-md-6 col-8 vendor-mobile-search">
                          <SearchWithBorder
                            placeholderText="Search User"
                            onChange={(e) => {
                              setSearchTerm(e.target.value);
                            }}
                            clearBtn={() => {
                              setSearchTerm('');
                            }}
                            searchTerm={searchTerm}
                          />
                        </div>
                        <div className="col-lg-4 col-sm-4 col-md-2 col-2 filter-col d-none">
                          <FilterDropdown
                            onApplyFilter={handleApplyFilter}
                            onClearFilter={handleClearFilter}
                            onCloseFilter={handleCloseFilter}
                          >
                            <FilterOption
                              label="Type"
                              selectedOptionName={
                                selectedFilter?.paymentType
                                  ? selectedFilter?.paymentType?.attributes?.name
                                  : 'All'
                              }
                            >
                              {[
                                {
                                  id: 1,
                                  attributes: { name: 'Bank Transfer' },
                                  value: 'bank_transfer',
                                },
                                {
                                  id: 2,
                                  attributes: { name: 'Charge' },
                                  value: 'charge',
                                },
                              ].map((status) => (
                                <li
                                  key={status?.id}
                                  onClick={() => {
                                    setSelectedFilter({
                                      ...selectedFilter,
                                      paymentType: status,
                                    });
                                  }}
                                  className={`cursor-pointer bg-titan-water-hover color-blue-active-hover rounded ${
                                    selectedFilter?.paymentType &&
                                    selectedFilter?.paymentType?.id === status?.id &&
                                    'active'
                                  }`}
                                  style={{ padding: '10px', marginBottom: '2px' }}
                                >
                                  {status?.attributes?.name}
                                </li>
                              ))}
                            </FilterOption>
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
                              ].map((status) => (
                                <li
                                  key={status?.id}
                                  onClick={() => {
                                    setSelectedFilter({
                                      ...selectedFilter,
                                      isEnable: status,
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
                          </FilterDropdown>
                        </div>
                        <div className="col-lg-4 col-sm-4 col-2  mt-sm-0 text-end d-flex align-items-center justify-content-start justify-content-end justify-content-lg-end">
                          <div className="dropdown">
                            <a
                              href="#/"
                              className="hor-dots"
                              data-bs-toggle="dropdown"
                              aria-expanded="false"
                              onClick={(e) => e.preventDefault()}
                            >
                              <img src="/assets/3-dots-horizontal.svg" alt="" />
                            </a>
                            <ul className="dropdown-menu dropdown-menu-group py-2 px-1 mt-1">
                              <li>
                                <button
                                  type="button"
                                  className="dropdown-item py-2 px-3"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    handleBulkExport();
                                  }}
                                  disabled
                                >
                                  <img
                                    src="/assets/export-black.svg"
                                    alt=""
                                    style={{ opacity: 0.5 }}
                                  />{' '}
                                  Export
                                </button>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>

                      <div className="d-flex mt-3 mb-3 gap-4 rounded align-items-center bg-secondary-light-blue p-3">
                        <p className="mb-0">
                          Usage: <b>---</b>
                        </p>
                        <p className="mb-0">
                          Total MRC:
                          {!paginationData?.top_bar && ' ---'}
                          {paginationData?.top_bar ? (
                            <Link to="/comm-telephony/carrier-mrc-details">
                              <img className="ps-2" src="/assets/actions-new.svg" alt="" />
                            </Link>
                          ) : (
                            <img
                              className="ps-2"
                              src="/assets/actions-new.svg"
                              alt=""
                              style={{ opacity: '60%' }}
                            />
                          )}
                        </p>
                      </div>
                      <div className="table-responsive">
                        <table className="table table-width-mobile">
                          <thead>
                            <tr>
                              <th scope="col">Particular</th>
                              <th scope="col">Transaction Date</th>
                              <th scope="col">Amount</th>
                              <th scope="col">Credit Balance</th>
                            </tr>
                          </thead>
                          <tbody>
                            {!pageLoading?.isLoading &&
                              usageData?.map((data, index) => (
                                <VendorCarrierUsageList
                                  key={index}
                                  particular={data.attributes.type}
                                  transactionDate={formatDateTime(data.attributes.created_at)}
                                  amount={Number(data?.attributes?.tax_amount).toFixed(1)}
                                  creditBalance={Number(data.attributes.total).toFixed(1)}
                                />
                              ))}
                          </tbody>
                        </table>
                        {pageLoading?.isLoading && (
                          <div
                            style={{
                              width: '100%',
                              height: 'max-content',
                              display: 'flex',
                              justifyContent: 'center',
                              alignItems: 'center',
                              paddingTop: '10px',
                              paddingBottom: '20px',
                            }}
                          >
                            <SpinningLoader />
                          </div>
                        )}
                        {usageData.length === 0 && !pageLoading?.isLoading && <NoMatchingRecords />}
                      </div>
                      {usageData.length > 0 && !pageLoading?.isLoading && (
                        <Pagination
                          handlePagination={handlePaginationFunction}
                          count={paginationData.count}
                          currentPage={paginationData.current_page}
                          perPage={paginationData.per_page}
                          totalPages={paginationData.total_pages}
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
          id="smsSendButtonMsg"
          onClose={() => {
            setToastAction({ isVisible: false });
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

export default VendorCarrierUsage;
