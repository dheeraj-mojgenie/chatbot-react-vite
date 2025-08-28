/* eslint-disable implicit-arrow-linebreak */
import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import normalize from 'json-api-normalizer';
import Layout from '../../../common/layout';
import {
  CSVExportLots,
  DeleteLot,
  ListPaginatedLots,
} from '../../../common/api-collection/Telephony/Lots';
import { GetBatch } from '../../../common/api-collection/Telephony/Batches';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import VendorBatchLotList from '../components/VendorBatchLotList';
import Pagination from '../components/pagination/Pagination';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';
import ToastSuccess from '../../../common/components/toast/ToastSucess';
import ToastError from '../../../common/components/toast/ToastError';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';
import FilterDropdown from '../../../common/components/common/FilterDropdown';
import FilterOption from '../../../common/components/common/FilterOption';
import SidebarMenuList from '../components/common/SidebarMenuList';
import DeleteBatchLotDetails from '../../../common/components/modals/DeleteBatchLotDetails';
import useStore from '../store/store';

function VendorBatchLotDetails() {
  const temp = [];
  const params = useParams();
  const { setVendorLotType } = useStore();
  const [batchDetails, setBatchDetails] = useState([]);
  const [refresh, setRefresh] = useState(false);
  const [page, setPage] = useState();
  const [searchTerm, setSearchTerm] = useState('');
  const [normalizedData, setNormalizedData] = useState();
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState({ isVisible: false, type: ' ' });
  const [toastAction, setToastAction] = useState({ isVisible: false, message: '', type: '' });
  const [paginatedLotData, setPaginatedLotData] = useState({
    data: {},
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
  const [isAllSelected, setIsAllSelected] = useState(false);
  const [selectedItemsForBulkExport, setSelectedItemsForBulkExport] = useState([]);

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

  const handleBulkExport = (data, type) => {
    CSVExportLots(data, type)
      .then((res) => {
        const blob = new Blob([res], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Lots.csv';
        a.click();
        window.URL.revokeObjectURL(url);
        setToastAction({
          isVisible: true,
          message: 'You have successfully bulkExport lots',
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
        setSelectedItemsForBulkExport([]);
      });
  };

  const handleBulkSelection = (selectedGroup) => {
    const existingItem = selectedItemsForBulkExport.find(
      (group) => group?.id === selectedGroup?.id
    );
    if (existingItem) {
      const newArray = selectedItemsForBulkExport.filter(
        (group) => group?.id !== selectedGroup?.id
      );
      setSelectedItemsForBulkExport(newArray);
    } else {
      setSelectedItemsForBulkExport([...selectedItemsForBulkExport, selectedGroup]);
    }
  };

  // const handleBulkDelete = () => {
  //   setLoading(true);
  //   if (selectedItemsForBulkExport?.length === 0) {
  //     setToastAction({
  //       isVisible: true,
  //       type: 'failed',
  //       message: 'Select at least one Lot',
  //     });
  //     setShow({ isVisible: false, type: '' });
  //   } else {
  //     BulkDeleteLots(selectedItemsForBulkExport)
  //       ?.then(() => {
  //         setToastAction({
  //           isVisible: true,
  //           message: 'lot deleted You have successfully deleted the lot',
  //           type: 'success',
  //         });
  //         setShow({ isVisible: false, type: '' });
  //         setRefresh(!refresh);
  //       })
  //       ?.catch((error) => {
  //         if (error?.response?.status === 500) {
  //           setToastAction({
  //             isVisible: true,
  //             message: 'Something went wrong.',
  //             type: 'failed',
  //           });
  //         } else {
  //           setToastAction({
  //             isVisible: true,
  //             message: error?.response?.data?.message
  //               ? error?.response?.data?.message
  //               : 'Something went wrong.',
  //             type: 'failed',
  //           });
  //         }
  //       })
  //       .finally(() => {
  //         setLoading(false);
  //       });
  //   }
  // };

  useEffect(() => {
    setPaginatedLotData({
      isLoading: true,
    });
    ListPaginatedLots(searchTerm, params?.id, activeFilter?.isEnable, page)?.then((response) => {
      setPaginatedLotData({
        data: response?.data,
        links: response?.links,
        meta: response?.meta?.pagination,
        isLoading: false,
      });
      setNormalizedData(normalize(response));
    });
    GetBatch(params?.id)?.then((response) => {
      setBatchDetails(response.data);
    });
  }, [page, searchTerm, refresh, activeFilter?.isEnable]);

  useEffect(() => {
    if (isAllSelected) {
      paginatedLotData?.data?.map((batch) => {
        temp.push({ type: 'telephony_vendor_carrier_plans', id: parseInt(batch?.id, 10) });
        return null;
      });
      setSelectedItemsForBulkExport(temp);
    } else {
      setSelectedItemsForBulkExport([]);
    }
  }, [isAllSelected]);

  return (
    <Layout
      title="Gsoft admin"
      headerTitle="Gsoft admin"
      favIcon="/assets/admin-logos.svg"
      active="/app/comm-telephony/vendor-batch-lot-details"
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
                      to="/comm-telephony/vendor-management#vendor-batch"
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
                          <Link to="/comm-telephony/vendor-management#vendor-batch">Batch </Link>{' '}
                          {`(${batchDetails?.attributes?.name}) `}{' '}
                          <span className="fs-16px text-secondary">&gt;</span>{' '}
                          <span className="fw-normal">Lots</span>
                        </p>
                        <p className="mb-0">
                          <span className="text-primary fw-medium">
                            {paginatedLotData?.meta?.pagination?.total}{' '}
                          </span>
                          <span className="text-secondary">Lots are available</span>
                        </p>
                      </div>
                      <div className="d-flex justify-content-between align-items-center mt-lg-2 mt-0 mt-sm-4 mb-2 row">
                        <div className="col-lg-4 col-sm-4 col-md-6 col-10 vendor-mobile-search">
                          <SearchWithBorder
                            placeholderText="Search Lot"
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
                        <div
                          className="col-lg-4 col-sm-4 col-12 mt-4 mt-sm-0 gap-3 text-end d-flex align-items-center justify-content-start justify-content-sm-end"
                          onClick={(e) => {
                            e.preventDefault();
                            setVendorLotType('new');
                          }}
                        >
                          <Link
                            to={`/comm-telephony/vendor-lot-new-batch-lot/${params?.id}`}
                            className="btn bg-black fw-medium fs-14px text-white px-3 py-12px  newCarrier plan-btn-mob"
                          >
                            Add Lot
                          </Link>
                          <div className="dropdown">
                            <a href="#/" data-bs-toggle="dropdown">
                              <span className="export-btn d-flex align-items-center justify-content-center text-white h-6 w-6 rounded">
                                <img src="/assets/dot-menu-black.svg" alt="#" />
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
                                    handleBulkExport(selectedItemsForBulkExport, 'csv');
                                  }}
                                >
                                  <img className="me-2" src="/assets/export-black.svg" alt="" />
                                  Export
                                </a>
                              </li>
                              {/* <li>
                                <a
                                  href="/#"
                                  className="dropdown-item py-2 px-4"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    handleBulkDelete(selectedItemsForBulkExport);
                                  }}
                                >
                                  <img src="/assets/Trash-img.svg" alt="" />
                                  Delete
                                </a>
                              </li> */}
                            </ul>
                          </div>
                        </div>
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
                                    checked={
                                      selectedItemsForBulkExport?.length ===
                                        paginatedLotData?.data?.length || false
                                    }
                                    onChange={(e) => {
                                      e.preventDefault();
                                    }}
                                  />
                                  <label
                                    className="text-primary mb-0"
                                    htmlFor="carrierName"
                                    onClick={() => {
                                      setIsAllSelected(!isAllSelected);
                                    }}
                                  >
                                    Lot Name
                                  </label>
                                </div>
                              </th>
                              <th scope="col">Carrier</th>
                              <th scope="col">MRC/MRC(Inc)</th>
                              <th scope="col">DID/TF Plan</th>
                              <th scope="col">DID/TF Count</th>
                              <th scope="col">Type</th>
                              <th scope="col" />
                            </tr>
                          </thead>
                          <tbody>
                            {paginatedLotData?.data?.length > 0 &&
                              paginatedLotData?.data?.map((lot, index) => (
                                <VendorBatchLotList
                                  datas={lot}
                                  lotId={lot?.id}
                                  batchId={lot?.attributes?.batch_id}
                                  key={index}
                                  lotName={lot?.attributes?.name}
                                  carrier={
                                    normalizedData?.carrier[
                                      normalizedData?.batch[lot?.attributes?.batch_id]?.attributes
                                        ?.carrierId
                                    ]?.attributes?.name
                                  }
                                  carrierId={
                                    normalizedData?.carrier[
                                      normalizedData?.batch[lot?.attributes?.batch_id]?.attributes
                                        ?.carrierId
                                    ]?.id
                                  }
                                  mrc={
                                    normalizedData?.latestMonthlyRecurringCosts[
                                      lot?.relationships?.latestMonthlyRecurringCosts?.data[0]?.id
                                    ]?.attributes?.monthlyRecurringCost
                                  }
                                  mrcInc={
                                    normalizedData?.latestMonthlyRecurringCosts[
                                      lot?.relationships?.latestMonthlyRecurringCosts?.data[0]?.id
                                    ]?.attributes?.monthlyFreeUsageAmount
                                  }
                                  didPlan={
                                    normalizedData?.numberPlan[
                                      lot?.relationships?.numberPlan?.data?.id
                                    ]?.attributes?.name
                                  }
                                  didPlanId={lot?.relationships?.numberPlan?.data?.id}
                                  didCount={
                                    Object.values(normalizedData.records || '')?.filter(
                                      (itm) =>
                                        itm.attributes.numberPlanId ===
                                        lot?.attributes?.number_plan_id
                                    )?.length
                                  }
                                  type={
                                    normalizedData?.numberPlan[
                                      lot?.relationships?.numberPlan?.data?.id
                                    ]?.attributes?.numberType
                                  }
                                  setShow={setShow}
                                  handleBulkSelection={handleBulkSelection}
                                  selectedItemsForBulkExport={selectedItemsForBulkExport}
                                />
                              ))}
                          </tbody>
                        </table>
                        {paginatedLotData?.isLoading && (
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
                        {paginatedLotData?.data?.length === 0 &&
                          paginatedLotData?.isLoading === false && <NoMatchingRecords />}
                      </div>
                      {paginatedLotData?.meta && paginatedLotData?.data?.length > 0 && (
                        <Pagination
                          handlePagination={handlePaginationFunction}
                          count={paginatedLotData?.meta?.count}
                          currentPage={paginatedLotData?.meta?.current_page}
                          perPage={paginatedLotData?.meta?.per_page}
                          totalPages={paginatedLotData?.meta?.total_pages}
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
      <DeleteBatchLotDetails
        show={show?.isVisible && show?.type === 'delete-lot'}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        actionKey={handleDelete}
        loading={loading}
        title={show?.lotName}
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

export default VendorBatchLotDetails;
