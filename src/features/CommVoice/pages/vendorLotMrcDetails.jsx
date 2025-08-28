/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import normalize from 'json-api-normalizer';
import { useFormik } from 'formik';
import moment from 'moment';
import {
  CreateLotMrc,
  CsvExportLotMrc,
  GetLot,
  ListPaginatedLotMrc,
  ListPaginatedVendorLots,
} from '../../../common/api-collection/Telephony/Lots';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import FilterDropdown from '../../../common/components/common/FilterDropdown';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';
import FilterOption from '../../../common/components/common/FilterOption';
import ToastSuccess from '../../../common/components/toast/ToastSucess';
import ToastError from '../../../common/components/toast/ToastError';
import SidebarMenuList from '../components/common/SidebarMenuList';
import VendorLotMRCList from '../components/VendorLotMRCList';
import Pagination from '../components/pagination/Pagination';
import AddMrcEntry from '../components/AddMrcEntry';
import Layout from '../../../common/layout';

function vendorLotMrcDetails() {
  const params = useParams();
  const [show, setShow] = useState({ isVisible: false, type: ' ' });
  const [page, setPage] = useState();
  const [refresh, setRefresh] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [dataSubmitting, setDataSubmitting] = useState(false);
  const [toastAction, setToastAction] = useState({ isVisible: false, message: '', type: '' });
  const [lotDetails, setLotDetails] = useState({});
  const [lastUpdatedOn, setLastUpdatedOn] = useState('');
  const [mrcDetails, setMrcDetails] = useState({
    mrc: '',
    mrcInc: '',
  });
  const [paginatedLotMrc, setPaginatedPaginatedLotMrc] = useState({
    data: {},
    links: {},
    meta: {},
    isLoading: false,
  });
  const [selectedFilter, setSelectedFilter] = useState({
    mrcType: null,
    isEnable: null,
  });
  const [activeFilter, setActiveFilter] = useState({
    mrcType: '',
    isEnable: '',
  });

  const validate = (data) => {
    const errors = {};
    if (!data.mrc) {
      errors.mrc = 'mrc amount is required';
    }
    if (!data.mrcIncAmount) {
      errors.mrcIncAmount = 'mrc(inc) amount is required';
    }
    if (!data.channelCount) {
      errors.channelCount = 'channel count is required';
    }
    if (!data.description) {
      errors.description = 'description is required';
    }
    return errors;
  };

  const handleCreateLotMrc = (formik) => {
    setDataSubmitting(true);
    const data = {
      type: 'telephony_vendor_carriers',
      attributes: {
        lot_id: parseInt(params?.lotId, 10),
        monthly_recurring_cost: formik?.values?.mrc,
        monthly_free_usage_amount: formik?.values?.mrcIncAmount,
        channel_count: formik?.values?.channelCount,
        description: formik?.values?.description,
      },
    };
    CreateLotMrc(data)
      ?.then(() => {
        setToastAction({
          isVisible: true,
          message: 'Lot MRC Details created You have successfully',
          type: 'success',
        });
        formik.resetForm();
        setShow({ isVisible: false, type: '' });
        setRefresh(!refresh);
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
            message: error?.response?.data?.message
              ? error?.response?.data?.message
              : 'Something went wrong!',
          });
        }
      })
      .finally(() => {
        setDataSubmitting(false);
        formik.resetForm();
        setShow({ isVisible: false, type: '' });
      });
  };

  const formik = useFormik({
    initialValues: {
      mrc: null,
      mrcIncAmount: null,
      channelCount: null,
      description: null,
      lotId: null,
    },
    validate,
    onSubmit: () => {
      handleCreateLotMrc(formik);
    },
  });

  const handleApplyFilter = () => {
    setActiveFilter({
      ...activeFilter,
      mrcType: selectedFilter?.mrcType?.attributes?.name,
      isEnable: selectedFilter?.isEnable?.value,
    });
  };

  const handleClearFilter = () => {
    setSelectedFilter({
      mrcType: null,
      isEnable: null,
    });
  };

  const handleCloseFilter = () => {
    setActiveFilter({ mrcType: '', isEnable: '' });
    setSelectedFilter({
      mrcType: null,
      isEnable: null,
    });
  };

  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  const handleBulkExport = () => {
    CsvExportLotMrc()
      .then((res) => {
        const blob = new Blob([res], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'group.csv';
        a.click();
        window.URL.revokeObjectURL(url);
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
      })
      ?.finally(() => {});
  };

  useEffect(() => {
    const fetchAndSetData = async () => {
      const response = await ListPaginatedVendorLots(
        searchTerm,
        page,
        activeFilter?.batchId,
        activeFilter?.isEnable
      );
      const normalizedData = normalize(response);
      const lotId = parseInt(params?.lotId, 10);
      const matchingItems = response.data.find((item) => parseInt(item.id, 10) === lotId);
      if (matchingItems) {
        const mrcId = matchingItems.relationships.latestMonthlyRecurringCosts.data[0]?.id;
        const mrc =
          normalizedData.latestMonthlyRecurringCosts[mrcId]?.attributes?.monthlyRecurringCost;
        const mrcInc =
          normalizedData.latestMonthlyRecurringCosts[mrcId]?.attributes?.monthlyFreeUsageAmount;
        const lastUpdated =
          normalizedData.latestMonthlyRecurringCosts[mrcId]?.attributes?.updatedAt;
        const formattedMrc = mrc ? parseFloat(mrc).toFixed(2) : '0.00';
        const formattedMrcInc = mrcInc ? parseFloat(mrcInc).toFixed(2) : '0.00';
        setMrcDetails({ mrc: formattedMrc, mrcInc: formattedMrcInc });
        setLastUpdatedOn(moment(lastUpdated)?.format('DD/MM/YYYY'));
      }
    };

    fetchAndSetData();
  }, [params?.lotId]);

  useEffect(() => {
    setPaginatedPaginatedLotMrc({ isLoading: true });
    ListPaginatedLotMrc(searchTerm, page, params?.lotId, activeFilter?.mrcType)?.then(
      (response) => {
        setPaginatedPaginatedLotMrc({
          data: response?.data,
          links: response?.links,
          meta: response?.meta,
          isLoading: false,
        });
      }
    );
  }, [refresh, page, searchTerm, params?.lotId, activeFilter]);

  useEffect(() => {
    GetLot(params?.lotId).then((response) => {
      setLotDetails(response?.data?.attributes);
    });
  }, [params?.lotId]);

  return (
    <Layout
      title="Gsoft admin"
      headerTitle="Gsoft admin"
      favIcon="/assets/admin-logos.svg"
      active="/app/comm-telephony/vendor-account-due"
      sideNavIcon="/assets/comm-voice-logo.svg"
    >
      <div className="wrapper">
        <div className="bg-gray-bright w-100">
          <div className="gap-3 p-16px p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit">
            <div className="bg-white shadow-1 rounded pt-20px pb-20px ps-20px pe-20px scrollbox-content h-100 roles-mobile-padding">
              <div className="d-flex gap-2 left-mob vendor-left-mob mb-0 mb-lg-4 mb-sm-4 mb-md-4 mb-xl-4 align-items-center">
                <div className="bg-dark-gray-color left-widget d-none d-lg-block">
                  <Link
                    to="/comm-telephony/vendor-management#vendor-lot"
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
                  {/* <div className="col-lg-3 col-sm-3 d-none d-lg-block">
                    <div className="h-100 shadow-6 rounded">
                      <div className="scroll-custom scroll-carrier pt-2">
                        <SidebarMenuList activeId={3} />
                      </div>
                    </div>
                  </div> */}
                  <SidebarMenuList activeId={3} />
                  <div className="col-lg-9 col-sm-12">
                    <div className="scroll-custom scroll-carrier carrier-pad">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <p className="mb-0 fs-14px fw-medium">
                          <Link to="/comm-telephony/vendor-management#vendor-lot">Lot</Link>{' '}
                          {`(${lotDetails?.name})`}{' '}
                          <span className="fs-16px text-secondary">&gt;</span>
                          <span className="fw-normal"> MRC Details</span>
                        </p>
                        <p className="mb-0">
                          <span className="text-primary fw-medium">6</span>
                          <span className="text-secondary">Records available</span>
                        </p>
                      </div>
                      <div className="d-flex justify-content-between align-items-center mt-lg-2 mt-0 mt-sm-4 mb-2 row">
                        <div className="col-lg-4 col-sm-4 col-md-6 col-10 vendor-mobile-search">
                          <SearchWithBorder
                            placeholderText="Search"
                            onChange={(e) => {
                              setSearchTerm(e.target.value);
                            }}
                            clearBtn={() => {
                              setSearchTerm('');
                            }}
                            searchTerm={searchTerm || ''}
                          />
                        </div>
                        <div className="col-lg-4 col-sm-4 col-md-2 col-2 filter-col">
                          <FilterDropdown
                            onApplyFilter={handleApplyFilter}
                            onClearFilter={handleClearFilter}
                            onCloseFilter={handleCloseFilter}
                          >
                            <FilterOption
                              label="Type"
                              selectedOptionName={
                                selectedFilter?.mrcType
                                  ? selectedFilter?.mrcType?.attributes?.name
                                  : 'All'
                              }
                            >
                              {[
                                { id: 1, attributes: { name: 'DID' }, value: 'did' },
                                { id: 2, attributes: { name: 'Channel' }, value: 'channel' },
                              ].map((item) => (
                                <li
                                  key={item?.id}
                                  onClick={() => {
                                    setSelectedFilter({
                                      ...selectedFilter,
                                      mrcType: item || '',
                                    });
                                  }}
                                  className={`cursor-pointer bg-titan-water-hover color-blue-active-hover rounded ${
                                    selectedFilter?.mrcType &&
                                    selectedFilter?.mrcType?.id === item?.id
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
                        <div className="col-lg-4 col-sm-4 col-12 gap-3 mt-4 mt-sm-0 text-end d-flex align-items-center justify-content-start justify-content-sm-between justify-content-lg-end">
                          <a
                            href="#/"
                            className="btn bg-black fw-medium fs-14px text-white px-3 py-12px plan-btn-mob"
                            onClick={(e) => {
                              e.preventDefault();
                              setShow({ isVisible: true, type: 'add-mrc-entry' });
                            }}
                          >
                            Add Entry
                          </a>
                          <div className="dropdown">
                            <a data-bs-toggle="dropdown" href="#/">
                              <span className="export-btn d-flex align-items-center justify-content-center text-white h-6 w-6 rounded">
                                <img src="/assets/dot-menu-black.svg" alt="# " />
                              </span>
                            </a>
                            <ul className="dropdown-menu dropdown-menu-group py-2 px-1 mt-1">
                              <a href="#/" data-bs-toggle="dropdown">
                                {' '}
                              </a>
                              <li>
                                <button
                                  type="button"
                                  className="dropdown-item py-2 px-3"
                                  onClick={() => {
                                    handleBulkExport();
                                  }}
                                  disabled
                                >
                                  <img
                                    className="me-2"
                                    src="/assets/export-black.svg"
                                    alt=""
                                    style={{ opacity: '0.5' }}
                                  />
                                  Export
                                </button>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="mb-0 d-flex p-3 rounded align-items-center bg-pattens-blue justify-content-between gap-3">
                        <div>
                          <p className="mb-0">
                            <span className="text-secondary">Total Lot MRC/MRC(Inc):</span>
                            <span className="fw-medium text-primary">
                              {' '}
                              {mrcDetails?.mrc}/{mrcDetails?.mrcInc}
                            </span>
                          </p>
                        </div>
                        <div>
                          <p className="mb-0">
                            <span className="text-secondary">Last updated on:</span>
                            <span className="fw-medium text-primary"> {lastUpdatedOn}</span>
                          </p>
                        </div>
                      </div>

                      <div className="table-responsive">
                        <table className="table table-width-mobile">
                          <thead>
                            <tr>
                              <th scope="col">MRC</th>
                              <th scope="col">MRC(Inc)</th>
                              {/* <th scope="col">Type</th> */}
                              <th scope="col">No.of Channels</th>
                              <th scope="col">Date</th>
                              <th className="text-center" scope="col">
                                Description
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {paginatedLotMrc?.data?.length > 0 &&
                              paginatedLotMrc?.data?.map((group, index) => (
                                <VendorLotMRCList
                                  key={index}
                                  id={group?.id}
                                  mrc={group?.attributes?.monthly_free_usage_amount}
                                  mrcInc={group?.attributes?.monthly_recurring_cost}
                                  type="_"
                                  channel={group?.attributes?.channel_count}
                                  date={group?.attributes?.created_at}
                                  title={group?.attributes?.description}
                                  description={group?.attributes?.description}
                                />
                              ))}
                          </tbody>
                        </table>
                        {paginatedLotMrc?.isLoading && (
                          <div className="row justify-content-center align-items-center p-2 p-lg-4 p-sm-2 py-4 py-lg-2 rounded mt-3  roles-box mx-1 flex-wrap">
                            <SpinningLoader />
                          </div>
                        )}
                        {paginatedLotMrc?.data?.length === 0 && <NoMatchingRecords />}
                      </div>

                      {paginatedLotMrc?.meta?.pagination && (
                        <Pagination
                          handlePagination={handlePaginationFunction}
                          count={paginatedLotMrc?.meta?.pagination?.count}
                          currentPage={paginatedLotMrc?.meta?.pagination?.current_page}
                          perPage={paginatedLotMrc?.meta?.pagination?.per_page}
                          totalPages={paginatedLotMrc?.meta?.pagination?.total_pages}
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

      <AddMrcEntry
        show={show?.isVisible && show?.type === 'add-mrc-entry'}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        formik={formik}
        handleSubmit={formik?.handleSubmit}
        dataSubmitting={dataSubmitting}
      />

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

export default vendorLotMrcDetails;
