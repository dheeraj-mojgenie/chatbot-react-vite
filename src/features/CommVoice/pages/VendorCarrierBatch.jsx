/* eslint-disable indent */
import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import normalize from 'json-api-normalizer';
import { useFormik } from 'formik';
import {
  AddBatch,
  DeleteBatch,
  ExportVendorBatch,
  GetCarrier,
  GetCarrierPlansPackage,
  GetPaginatedBatches,
} from '../../../common/api-collection/Telephony/VendorCarriers';
import { ListAllCarrierGroups } from '../../../common/api-collection/Telephony/VendorCarrierGroups';
import { ListPaginatedVendorLots } from '../../../common/api-collection/Telephony/Lots';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import AddNewBatchModal from '../../../common/components/common/AddNewBatchModal';
import { UpdateBatch } from '../../../common/api-collection/Telephony/Batches';
import EditBatchModal from '../../../common/components/common/EditBatchModal';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';
import VendorCarrierBatchList from '../components/VendorCarrierBatchList';
import ToastSuccess from '../../../common/components/toast/ToastSucess';
import ToastError from '../../../common/components/toast/ToastError';
import SidebarMenuList from '../components/common/SidebarMenuList';
import Pagination from '../components/pagination/Pagination';
import Layout from '../../../common/layout';
import Delete from '../components/Delete';
import FilterDropdown from '../../../common/components/common/FilterDropdown';
import FilterOption from '../../../common/components/common/FilterOption';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';

function VendorCarrierBatch() {
  const params = useParams();
  const temp = [];
  const [show, setShow] = useState({ isVisible: false, type: ' ' });
  const [page, setPage] = useState();
  const [searchTerm, setSearchTerm] = useState('');
  const [dataSubmitting, setDataSubmitting] = useState(false);
  const [toastAction, setToastAction] = useState({ isVisible: false, message: '', type: '' });
  const [refresh, setRefresh] = useState(false);
  const [carrierDetails, setCarrierDetails] = useState();
  const [incomingPlans, setIncomingPlans] = useState([]);
  const [outgoingPlans, setOutgoingPlans] = useState([]);
  const [allCarrierGroups, setAllCarrierGroups] = useState([]);
  const [isAllbatchsSelected, setIssAllbatchsSelected] = useState(false);
  const [selectedItemsForBulkExport, setSelectedItemsForBulkExport] = useState([]);
  const [normalizedBatch, setNormalizedBatch] = useState();
  const [paginatedLots, setPaginatedLots] = useState([]);
  const [paginatedBatches, setPaginatedBatches] = useState({
    data: undefined,
    links: {},
    meta: {},
    isLoading: false,
  });
  const [selectedFilter, setSelectedFilter] = useState({
    countrie: null,
    isEnable: null,
  });
  const [activeFilter, setActiveFilter] = useState({
    countrie: '',
    isEnable: '',
  });

  const validate = (data) => {
    const errors = {};
    if (!data.batchName) {
      errors.batchName = 'bath name is required';
    }
    if (!data.carrierPlanInPackage.name) {
      errors.carrierPlanInPackage = 'package is required';
    }
    if (!data.carrierPlanOutPackage.name) {
      errors.carrierPlanOutPackage = 'package is required';
    }
    if (!data.batchDescription) {
      errors.batchDescription = 'bath description is required';
    }
    return errors;
  };

  const formik = useFormik({
    initialValues: {
      name: '',
      batchId: '',
      batchName: '',
      carrierId: params?.id,
      lots: [],
      carrierPlanInPackage: { id: '', name: '' },
      carrierPlanOutPackage: { id: '', name: '' },
      batchDescription: '',
      currentLots: [],
    },
    validate,
    onSubmit: () => {
      if (show?.type === 'add-batch') {
        setDataSubmitting(true);
        const data = {
          type: 'telephony_vendor_batches',
          attributes: {
            carrier_id: parseInt(params?.id, 10),
            inward_carrier_package_id: parseInt(formik.values.carrierPlanInPackage?.id, 10),
            outward_carrier_package_id: parseInt(formik.values.carrierPlanOutPackage?.id, 10),
            name: formik.values.batchName,
            description: formik.values.batchDescription,
          },
          relationships: {
            lots: { data: formik.values.lots },
          },
        };
        AddBatch(data)
          ?.then(() => {
            setToastAction({
              isVisible: true,
              message: 'You have successfully created batch',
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

      if (show?.type === 'edit-batch') {
        setDataSubmitting(true);
        const data = {
          type: 'telephony_vendor_batches',
          id: parseInt(formik.values?.batchId, 10),
          attributes: {
            carrier_id: parseInt(params?.id, 10),
            inward_carrier_package_id: parseInt(formik.values.carrierPlanInPackage.id, 10),
            outward_carrier_package_id: parseInt(formik.values.carrierPlanOutPackage.id, 10),
            name: formik?.values?.batchName,
            description: formik?.values?.batchDescription,
          },
          relationships: {
            lots: {
              data: formik?.values?.lots,
            },
          },
        };
        UpdateBatch(data)
          ?.then(() => {
            setToastAction({
              isVisible: true,
              message: 'You have successfully saved the changes',
              type: 'success',
            });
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
            setDataSubmitting(false);
            formik.resetForm();
            setShow({ isVisible: false, type: '' });
          });
      }
    },
  });

  const handleClearFilter = () => {
    setSelectedFilter({
      countrie: null,
      isEnable: null,
    });
  };

  const handleCloseFilter = () => {
    setSelectedFilter({
      countrie: null,
      isEnable: null,
    });
    setActiveFilter({ countrie: '', isEnable: '' });
  };

  const handleApplyFilter = () => {
    const { countrie, isEnable } = selectedFilter;
    setActiveFilter({
      ...activeFilter,
      countrie: countrie?.attributes?.name ?? '',
      isEnable: isEnable?.value ?? '',
    });
  };

  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  const handleDeleteBatch = () => {
    setDataSubmitting(true);
    DeleteBatch(show?.carrierBatchId)
      ?.then(() => {
        setToastAction({
          isVisible: true,
          message: 'You have successfully Deleted the batch',
          type: 'success',
        });
        setRefresh(!refresh);
      })
      ?.catch((error) => {
        setToastAction({
          isVisible: true,
          type: 'failed',
          message: error?.response?.data?.message
            ? error?.response?.data?.message
            : 'Something went wrong!',
          statusCode: error?.response.status,
        });
      })
      .finally(() => {
        setDataSubmitting(false);
        setShow({ isVisible: false, type: '' });
      });
  };

  const handleBulkSelection = (selectedGroup) => {
    const existingItem = selectedItemsForBulkExport.find((lot) => lot?.id === selectedGroup?.id);
    if (existingItem) {
      const newArray = selectedItemsForBulkExport.filter((lot) => lot?.id !== selectedGroup?.id);
      setSelectedItemsForBulkExport(newArray);
    } else {
      setSelectedItemsForBulkExport([...selectedItemsForBulkExport, selectedGroup]);
    }
  };

  const handleBulkExport = () => {
    if (selectedItemsForBulkExport?.length > 0) {
      ExportVendorBatch(selectedItemsForBulkExport, 'csv')
        .then((res) => {
          const blob = new Blob([res], { type: 'text/csv' });
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'Carriers.csv';
          a.click();
          window.URL.revokeObjectURL(url);
          setToastAction({
            isVisible: true,
            message: 'You have successfully bulkExport carrier groups',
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
    } else {
      setToastAction({
        isVisible: true,
        message: 'Please select at least one record to export.',
        type: 'failed',
      });
    }
  };

  useEffect(() => {
    setPaginatedBatches({ isLoading: true });
    GetPaginatedBatches(searchTerm, page, params?.id, activeFilter?.isEnable)?.then((response) => {
      const normalizedData = normalize(response);
      setNormalizedBatch(normalizedData);
      setPaginatedBatches({
        data: response?.data,
        links: response?.links,
        meta: response?.meta,
        isLoading: false,
      });
    });
  }, [searchTerm, dataSubmitting, activeFilter?.isEnable, page]);

  useEffect(() => {
    ListAllCarrierGroups({ searchTerm })?.then((response) => {
      setAllCarrierGroups(response?.data);
    });
  }, []);

  useEffect(() => {
    GetCarrier(params?.id).then((response) => {
      setCarrierDetails(response?.data);
    });
  }, []);

  useEffect(() => {
    GetCarrierPlansPackage('incoming').then((response) => {
      setIncomingPlans(response?.data);
    });
  }, []);

  useEffect(() => {
    GetCarrierPlansPackage('outgoing').then((response) => {
      setOutgoingPlans(response?.data);
    });
  }, []);

  useEffect(() => {
    ListPaginatedVendorLots()?.then((response) => {
      setPaginatedLots(response?.data);
    });
  }, []);

  useEffect(() => {
    if (isAllbatchsSelected === true) {
      paginatedBatches?.data?.map((lot) => {
        temp.push({ type: 'telephony_vendor_batches', id: parseInt(lot?.id, 10) });
        return null;
      });
      setSelectedItemsForBulkExport(temp);
    } else {
      setSelectedItemsForBulkExport([]);
    }
  }, [isAllbatchsSelected]);

  return (
    <Layout
      title="Gsoft admin"
      headerTitle="Gsoft admin"
      favIcon="/assets/admin-logos.svg"
      sideNavIcon="/assets/comm-voice-logo.svg"
      active="/app/comm-telephony/vendor-carrier-batch"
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
                          </Link>
                          {` (${carrierDetails?.attributes?.name}) `}
                          <span className="fs-16px text-secondary">&gt;</span>
                          <span className="fw-normal"> Local Switch</span>
                        </p>
                        <p className="mb-0">
                          <span className="text-primary fw-medium">
                            {carrierDetails?.attributes?.batches_count}{' '}
                          </span>
                          <span className="text-secondary">Batches are available</span>
                        </p>
                      </div>
                      <div className="d-flex justify-content-between align-items-center mt-lg-2 mt-0 mt-sm-4 mb-2 row">
                        <div className="col-lg-4 col-sm-4 col-md-6 col-10 vendor-mobile-search">
                          <SearchWithBorder
                            placeholderText="Search Batch"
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
                        <div className="col-lg-4 col-sm-4 col-12 mt-4 mt-lg-0 mt-sm-0 text-end d-flex align-items-center gap-3 justify-content-start justify-content-sm-between justify-content-md-end">
                          <a
                            href="#/"
                            className="btn bg-black fw-medium fs-14px text-white px-3 py-12px plan-btn-mob"
                            onClick={(e) => {
                              e.preventDefault();
                              setShow({ isVisible: true, type: 'add-batch' });
                            }}
                          >
                            Add Batch
                          </a>
                          <div className="dropdown">
                            <a
                              href="#/"
                              className="hor-dots"
                              data-bs-toggle="dropdown"
                              aria-expanded="false"
                            >
                              <img src="/assets/3-dots-horizontal.svg" alt="" />
                            </a>
                            <ul className="dropdown-menu dropdown-menu-group py-2 px-1 mt-1">
                              <li>
                                <a
                                  href="#/"
                                  className="dropdown-item py-2 px-3"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    handleBulkExport(selectedItemsForBulkExport, 'csv');
                                  }}
                                >
                                  <img src="/assets/export-black.svg" alt="" /> Export
                                </a>
                              </li>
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
                                    id="batchName"
                                    checked={
                                      selectedItemsForBulkExport?.length ===
                                      paginatedBatches?.data?.length
                                    }
                                    onChange={() => {}}
                                  />
                                  <label
                                    className="text-primary mb-0"
                                    htmlFor="batchName"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      setIssAllbatchsSelected(!isAllbatchsSelected);
                                    }}
                                  >
                                    Batch name
                                  </label>
                                </div>
                              </th>
                              <th scope="col">Lot</th>
                              <th scope="col">DID/TF Count</th>
                              <th scope="col">Channels</th>
                              <th scope="col">MRC / MRC(Inc)</th>
                              <th />
                            </tr>
                          </thead>
                          <tbody>
                            {paginatedBatches?.data?.map((batch, index) => (
                              <VendorCarrierBatchList
                                key={index}
                                formik={formik}
                                batchAttributes={batch?.attributes}
                                batchRelationships={batch?.relationships}
                                normalizedBatch={normalizedBatch}
                                carrierBatchId={batch?.id}
                                setShow={setShow}
                                handleBulkSelection={handleBulkSelection}
                                selectedItemsForBulkExport={selectedItemsForBulkExport}
                              />
                            ))}
                          </tbody>
                        </table>
                        {paginatedBatches?.isLoading && (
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
                        {paginatedBatches?.data?.length === 0 && <NoMatchingRecords />}
                      </div>
                      {paginatedBatches?.meta?.pagination !== null &&
                        paginatedBatches?.data?.length > 0 && (
                          <Pagination
                            handlePagination={handlePaginationFunction}
                            count={paginatedBatches?.meta?.pagination?.count}
                            currentPage={paginatedBatches?.meta?.pagination?.current_page}
                            perPage={paginatedBatches?.meta?.pagination?.per_page}
                            totalPages={paginatedBatches?.meta?.pagination?.total_pages}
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

      <AddNewBatchModal
        show={show?.isVisible && show?.type === 'add-batch'}
        onClose={() => setShow({ isVisible: false, type: '' })}
        formik={formik}
        incomingPlans={incomingPlans}
        outgoingPlans={outgoingPlans}
        unPaginatedCarriersList={allCarrierGroups}
        unPaginatedLots={paginatedLots}
        isLoading={dataSubmitting}
        carrierName={carrierDetails?.attributes?.name}
        isDisabled
      />

      <EditBatchModal
        show={show?.isVisible && show?.type === 'edit-batch'}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        formik={formik}
        incomingPlans={incomingPlans}
        outgoingPlans={outgoingPlans}
        unPaginatedCarriersList={allCarrierGroups}
        unPaginatedLots={paginatedLots}
        isLoading={dataSubmitting}
        carrierName={carrierDetails?.attributes?.name}
        isDisabled
      />

      <Delete
        heading="Delete Batch"
        part1="This action will Delete the batch"
        part2={show?.carrierPlan?.name}
        tail=" from the list ."
        show={show?.isVisible && show?.type === 'delete-batch'}
        loading={dataSubmitting}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        deleteSwitch={handleDeleteBatch}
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

export default VendorCarrierBatch;
