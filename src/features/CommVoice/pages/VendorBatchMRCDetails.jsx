import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import normalize from 'json-api-normalizer';
import moment from 'moment';
import {
  CSVExportLots,
  DeleteLot,
  ListPaginatedVendorLots,
} from '../../../common/api-collection/Telephony/Lots';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import FilterDropdown from '../../../common/components/common/FilterDropdown';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';
import { GetBatch } from '../../../common/api-collection/Telephony/Batches';
import FilterOption from '../../../common/components/common/FilterOption';
import ToastSuccess from '../../../common/components/toast/ToastSucess';
import ToastError from '../../../common/components/toast/ToastError';
import SidebarMenuList from '../components/common/SidebarMenuList';
import VendorBatchMRCList from '../components/VendorBatchMRCList';
import Pagination from '../components/pagination/Pagination';
import Layout from '../../../common/layout';
import DeleteBatchLotMrc from '../../../common/components/modals/DeleteBatchLotMrc';
import useStore from '../store/store';

function VendorBatchMRCDetails() {
  const temp = [];
  const params = useParams();
  const { vendorBatchSection } = useStore();
  const [page, setPage] = useState();
  const [show, setShow] = useState({ isVisible: false, type: ' ' });
  const [loading, setLoading] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [normalizedData, setNormalizedData] = useState();
  const [batchDetails, setBatchDetails] = useState();
  const [selectedItemsForBulkAction, setSelectedItemsForBulkAction] = useState([]);
  const [isAllLotsSelected, setIsAllLotsSelected] = useState(false);
  const [allAvilableLots, setAllAvilableLots] = useState({});
  const [toastAction, setToastAction] = useState({ isVisible: false, message: '', type: '' });
  const [paginatedLots, setPaginatedLots] = useState({
    data: [],
    links: {},
    meta: {},
    isLoading: false,
  });
  const [selectedFilter, setSelectedFilter] = useState({
    countrie: null,
    carrierGroup: null,
    isEnable: null,
  });
  const [activeFilter, setActiveFilter] = useState({
    countrie: '',
    carrierGroup: '',
    isEnable: '',
  });

  const handleClearFilter = () => {
    setSelectedFilter({
      countrie: null,
      carrierGroup: null,
      isEnable: null,
    });
  };

  const handleCloseFilter = () => {
    setSelectedFilter({
      countrie: null,
      carrierGroup: null,
      isEnable: null,
    });
    setActiveFilter({ countrie: '', isEnable: '', carrierGroup: '' });
  };

  const handleApplyFilter = () => {
    const { countrie, carrierGroup, isEnable } = selectedFilter;
    setActiveFilter({
      ...activeFilter,
      countrie: countrie?.attributes?.name ?? '',
      carrierGroup: carrierGroup?.id ? parseInt(carrierGroup.id, 10) : '',
      isEnable: isEnable?.value ?? '',
    });
  };

  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  const handleBulkSelection = (selectedLot) => {
    const existingItem = selectedItemsForBulkAction.find(
      (carrier) => carrier?.id === selectedLot?.id
    );
    if (existingItem) {
      const newArray = selectedItemsForBulkAction.filter(
        (carrier) => carrier?.id !== selectedLot?.id
      );
      setSelectedItemsForBulkAction(newArray);
    } else {
      setSelectedItemsForBulkAction([...selectedItemsForBulkAction, selectedLot]);
    }
  };

  const handleBulkExport = (type) => {
    if (selectedItemsForBulkAction?.length > 0) {
      CSVExportLots(selectedItemsForBulkAction, type)
        .then((res) => {
          const blob = new Blob([res], { type: 'text/csv' });
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'mrc.csv';
          a.click();
          window.URL.revokeObjectURL(url);
          setToastAction({
            isVisible: true,
            message: 'You have successfully bulkExport mrc details',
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
        })
        ?.finally(() => {
          setSelectedItemsForBulkAction([]);
          setIsAllLotsSelected(false);
        });
    } else {
      setToastAction({
        isVisible: true,
        message: 'Please select at least one record to export.',
        type: 'failed',
      });
    }
  };

  useEffect(() => {
    setPaginatedLots({
      isLoading: true,
    });
    setPaginatedLots({ isLoading: true });
    ListPaginatedVendorLots(searchTerm, page, params?.batchId, activeFilter?.isEnable)?.then(
      (response) => {
        response?.data?.map((lot) => {
          temp.push({ id: parseInt(lot?.id, 10), type: 'telephony_vendor_lots' });
          return null;
        });

        setAllAvilableLots(temp);
        setNormalizedData(normalize(response));

        setPaginatedLots({
          data: response?.data,
          links: response?.links,
          meta: response?.meta,
          isLoading: false,
        });
      }
    );
  }, [page, searchTerm, refresh, activeFilter?.isEnable]);

  useEffect(() => {
    GetBatch(params?.batchId)?.then((response) => {
      setBatchDetails(response?.data);
    });
  }, []);

  useEffect(() => {
    if (isAllLotsSelected) {
      setSelectedItemsForBulkAction(allAvilableLots);
    } else {
      setSelectedItemsForBulkAction([]);
    }
  }, [isAllLotsSelected]);

  const handleDelete = () => {
    setLoading(true);
    DeleteLot(show?.lotId)
      ?.then(() => {
        setToastAction({
          isVisible: true,
          message: 'You have successfully deleted the lot',
          type: 'success',
        });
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
            message: error?.response?.data?.message
              ? error?.response?.data?.message
              : 'Something went wrong.',
            type: 'failed',
          });
        }
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <Layout
      title="Gsoft admin"
      headerTitle="Gsoft admin"
      favIcon="/assets/admin-logos.svg"
      active="/app/comm-telephony/vendor-batch-mrc-details"
      sideNavIcon="/assets/comm-voice-logo.svg"
    >
      <div className="wrapper">
        <div className="bg-gray-bright w-100">
          <div className="gap-3 p-16px p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit">
            <div className="bg-white shadow-1 rounded pt-20px pb-20px ps-20px pe-20px scrollbox-content h-100 roles-mobile-padding">
              <div className="d-flex gap-2 left-mob vendor-left-mob mb-0 mb-lg-4 mb-sm-4 mb-md-4 mb-xl-4 align-items-center">
                <div className="bg-dark-gray-color left-widget d-none d-lg-block">
                  <Link
                    to="/comm-telephony/vendor-management#vendor-batch"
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
                  <SidebarMenuList activeId={2} />
                  <div className="col-lg-9 col-sm-12">
                    <div className="scroll-custom scroll-carrier carrier-pad">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <p className="mb-0 fs-14px fw-medium">
                          {' '}
                          <Link to="/comm-telephony/vendor-management#vendor-batch">Batch</Link>
                          {` (${batchDetails?.attributes?.name})`}{' '}
                          <span className="fs-16px text-secondary">&gt;</span>{' '}
                          <span className="fw-normal">MRC Details</span>
                        </p>
                        <p className="mb-0">
                          <span className="text-primary fw-medium">2 </span>
                          <span className="text-secondary">Records available</span>
                        </p>
                      </div>
                      <div className="d-flex justify-content-between align-items-center mt-lg-2 mt-0 mt-sm-4 mb-2 row">
                        <div className="col-lg-4 col-sm-4 col-md-6 col-10 vendor-mobile-search">
                          <SearchWithBorder
                            placeholderText="Search"
                            searchTerm={searchTerm}
                            onChange={(e) => {
                              setSearchTerm(e?.target?.value);
                            }}
                            clearBtn={() => {
                              setSearchTerm('');
                            }}
                          />
                        </div>
                        <div className="col-lg-4 col-sm-4 col-md-2 col-2 filter-col">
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
                        <div className="col-lg-4 col-sm-4 col-12 mt-4 mt-sm-0 text-end d-flex align-items-center justify-content-start justify-content-sm-end  gap-3">
                          <div className="dropdown">
                            <a href="#/" data-bs-toggle="dropdown">
                              <span className="export-btn d-flex align-items-center justify-content-center text-white h-6 w-6 rounded">
                                <img src="/assets/dot-menu-black.svg" alt="# " />
                              </span>
                            </a>
                            <ul className="dropdown-menu dropdown-menu-group py-2 px-1 mt-1">
                              <a href="#/" data-bs-toggle="dropdown" />
                              <li>
                                <a
                                  href="#/"
                                  className="dropdown-item py-2 px-3"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    handleBulkExport('csv');
                                  }}
                                >
                                  <img className="me-2" src="/assets/export-black.svg" alt="" />
                                  Export
                                </a>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="mb-0 d-flex p-2 rounded align-items-center bg-pattens-blue justify-content-between py-3">
                        <div>
                          <p className="mb-0">
                            <span className="text-secondary">Total Lot MRC/MRC(Inc):</span>
                            <span className="fw-medium text-primary">
                              {' '}
                              {vendorBatchSection?.batchLotMrc}
                            </span>
                          </p>
                        </div>
                        {/* <div>
                          <SelectboxTopbar
                            label=""
                            options={[
                              'Update_05/05/2023',
                              'Update_05/05/2023',
                              'Update_05/05/2023',
                            ]}
                          />
                        </div> */}
                      </div>
                      <div className="table-responsive">
                        <table className="table table-width-mobile">
                          <thead>
                            <tr>
                              <th scope="col">
                                <div className="check-box">
                                  <input
                                    type="checkbox"
                                    id="carrierName"
                                    checked={isAllLotsSelected}
                                    onChange={() => {}}
                                  />
                                  <label
                                    className="text-primary mb-0"
                                    htmlFor="carrierName"
                                    onClick={() => {
                                      setIsAllLotsSelected(!isAllLotsSelected);
                                    }}
                                  >
                                    Lot
                                  </label>
                                </div>
                              </th>
                              <th scope="col">Lot MRC</th>
                              <th scope="col">Lot MRC(Inc)</th>
                              <th scope="col">Last Updated</th>
                              <th scope="col" />
                            </tr>
                          </thead>
                          <tbody>
                            {paginatedLots.data?.map((item) => (
                              <VendorBatchMRCList
                                key={item?.id}
                                lotName={item?.attributes?.name}
                                lotId={item?.id}
                                batchId={item?.attributes?.batch_id}
                                mrc={
                                  normalizedData?.latestMonthlyRecurringCosts[
                                    item?.relationships?.latestMonthlyRecurringCosts?.data[0]?.id
                                  ]?.attributes?.monthlyRecurringCost
                                }
                                mrcInc={
                                  normalizedData?.latestMonthlyRecurringCosts[
                                    item?.relationships?.latestMonthlyRecurringCosts?.data[0]?.id
                                  ]?.attributes?.monthlyRecurringCost
                                }
                                updateDate={moment(item?.attributes?.updated_at)?.format(
                                  'DD/MM/YYYY hh:mm A'
                                )}
                                setShow={setShow}
                                handleBulkSelection={handleBulkSelection}
                                selectedItemsForBulkAction={selectedItemsForBulkAction}
                              />
                            ))}
                          </tbody>
                        </table>
                        {paginatedLots?.isLoading && (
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
                        {paginatedLots?.data?.length === 0 && <NoMatchingRecords />}
                      </div>
                      {paginatedLots?.meta?.pagination && paginatedLots?.data?.length > 0 && (
                        <Pagination
                          handlePagination={handlePaginationFunction}
                          count={paginatedLots?.meta?.pagination?.count}
                          currentPage={paginatedLots?.meta?.pagination?.current_page}
                          perPage={paginatedLots?.meta?.pagination?.per_page}
                          totalPages={paginatedLots?.meta?.pagination?.total_pages}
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
      <DeleteBatchLotMrc
        show={show?.isVisible && show?.type === 'delete-batch'}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        actionKey={handleDelete}
        loading={loading}
        title={show?.name}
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
          <span>
            {toastAction?.statusCode === 500 ? 'something went wrong!' : toastAction?.message}
          </span>
        </ToastError>
      )}
    </Layout>
  );
}

export default VendorBatchMRCDetails;
