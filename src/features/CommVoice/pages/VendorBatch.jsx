import React, { useEffect, useState } from 'react';
import normalize from 'json-api-normalizer';
import { useFormik } from 'formik';
import moment from 'moment';
import { ListPaginatedCarrierPackages } from '../../../common/api-collection/Telephony/CarrierPackages';
import { ListAllCarriers } from '../../../common/api-collection/Telephony/VendorCarriers';
import { ListPaginatedVendorLots } from '../../../common/api-collection/Telephony/Lots';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import AddNewBatchModal from '../../../common/components/common/AddNewBatchModal';
import FilterDropdown from '../../../common/components/common/FilterDropdown';
import EditBatchModal from '../../../common/components/common/EditBatchModal';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';
import BatchDetails from '../../../common/components/common/BatchDetails';
import FilterOption from '../../../common/components/common/FilterOption';
import CommonModal from '../../../common/components/modals/CommonModal';
import Pagination from '../components/pagination/Pagination';
import VendorBatchList from '../components/VendorBatchList';
import {
  BulkDeleteBatch,
  CSVExportBatchesSelected,
  CreateBatch,
  DeleteBatch,
  ListPaginatedVendorBatches,
  UpdateBatch,
} from '../../../common/api-collection/Telephony/Batches';

function VendorBatch({ updateCount, setToastAction }) {
  const temp = [];
  const [show, setShow] = useState({ isVisible: false, type: ' ' });
  const [unPaginatedCarriersList, setUnPaginatedCarriersList] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [normalizedBatchList, setNormalizedBatchList] = useState();
  const [unPaginatedInCarrierPackages, setUnPaginatedInCarrierPackages] = useState([]);
  const [unPaginatedOutCarrierPackages, setUnPaginatedOutCarrierPackages] = useState([]);
  const [unPaginatedLots, setUnPaginatedLots] = useState([]);
  const [refresh, setRefresh] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [page, setPage] = useState();
  const [isAllSelected, setIsAllSelected] = useState(false);
  const [selectedItemsForBulkAction, setSelectedItemsForBulkAction] = useState([]);
  const [paginatedBatches, setPaginatedBatches] = useState({
    data: {},
    links: {},
    meta: {},
    isLoading: false,
    included: [],
  });
  const [selectedFilter, setSelectedFilter] = useState({
    carrierId: null,
    paymentType: null,
    isEnable: null,
  });
  const [activeFilter, setActiveFilter] = useState({
    carrierId: '',
    paymentType: '',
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
      batchName: '',
      carrier: '',
      lots: [],
      carrierPlanInPackage: { id: '', name: '' },
      carrierPlanOutPackage: { id: '', name: '' },
      batchDescription: '',
      currentLots: [],
    },
    validate,
    onSubmit: () => {
      if (show?.type === 'add-batch') {
        setIsLoading(true);
        const data = {
          type: 'telephony_vendor_batches',
          attributes: {
            carrier_id: formik?.values?.carrier,
            inward_carrier_package_id: formik?.values?.carrierPlanInPackage?.id,
            outward_carrier_package_id: formik?.values?.carrierPlanOutPackage?.id,
            name: formik?.values?.batchName,
            description: formik?.values?.batchDescription,
          },
          relationships: {
            lots: {
              data: formik?.values?.lots,
            },
          },
        };

        CreateBatch(data)
          ?.then(() => {
            setToastAction({
              isVisible: true,
              message: 'Batch has been created successfully',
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
            setIsLoading(false);
            formik.resetForm();
            setShow({ isVisible: false, type: '' });
          });
      } else if (show?.type === 'edit-batch') {
        setIsLoading(true);
        const data = {
          type: 'telephony_vendor_batches',
          id: parseInt(show?.batchId, 10),
          attributes: {
            carrier_id: formik?.values?.carrier,
            inward_carrier_package_id: formik?.values?.carrierPlanInPackage?.id,
            outward_carrier_package_id: formik?.values?.carrierPlanOutPackage?.id,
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
            setIsLoading(false);
            formik.resetForm();
            setShow({ isVisible: false, type: '' });
          });
      }
    },
  });

  const handleClearFilter = () => {
    setSelectedFilter({
      carrierId: null,
      paymentType: null,
      isEnable: null,
    });
  };

  const handleCloseFilter = () => {
    setSelectedFilter({
      carrierId: null,
      paymentType: null,
      isEnable: null,
    });
    setActiveFilter({ isEnable: '', paymentType: '', carrierId: '' });
  };

  const handleApplyFilter = () => {
    const { isEnable, carrierId, paymentType } = selectedFilter;
    setActiveFilter({
      ...activeFilter,
      carrierId: carrierId?.id ? parseInt(carrierId.id, 10) : '',
      paymentType: paymentType?.value ?? '',
      isEnable: isEnable?.value ?? '',
    });
  };

  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  const handleBulkSelection = (selectedCarrier) => {
    const existingItem = selectedItemsForBulkAction?.find(
      (carrier) => carrier?.id === selectedCarrier?.id
    );
    if (existingItem) {
      const newArray = selectedItemsForBulkAction.filter(
        (carrier) => carrier?.id !== selectedCarrier?.id
      );
      setSelectedItemsForBulkAction(newArray);
    } else {
      setSelectedItemsForBulkAction([...selectedItemsForBulkAction, selectedCarrier]);
    }
  };

  const handleBulkDelete = () => {
    if (selectedItemsForBulkAction?.length === 0) {
      setToastAction({
        isVisible: true,
        type: 'failed',
        message: 'Please select at least one batch to export.',
      });
      setShow({ isVisible: false, type: '' });
    } else {
      setIsLoading(true);
      BulkDeleteBatch(selectedItemsForBulkAction)
        ?.then(() => {
          setToastAction({
            isVisible: true,
            message: 'You have successfully deleted Batchs',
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
              type: 'failed',
              message: error?.response?.data?.message
                ? error?.response?.data?.message
                : 'Something went wrong!',
            });
          }
        })
        .finally(() => {
          setIsLoading(false);
          setShow({ isVisible: false, type: '' });
          setSelectedItemsForBulkAction([]);
        });
    }
  };

  const handleDeleteBatch = () => {
    setIsLoading(true);
    DeleteBatch(show?.selectedBatchForDelete?.id)
      ?.then(() => {
        setToastAction({
          isVisible: true,
          message: 'You have successfully deleted the batch',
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
            message: error?.response?.data?.error?.message,
            type: 'failed',
          });
        }
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const handleBulkExport = (type) => {
    const exportData = selectedItemsForBulkAction || [];
    CSVExportBatchesSelected(exportData, type).then((res) => {
      const blob = new Blob([res], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'batch.csv';
      a.click();
      window.URL.revokeObjectURL(url);
      setToastAction({
        isVisible: true,
        message: 'You have successfully bulkExport batchs',
        type: 'success',
      });
    });
  };

  const filterLots = (data, lotIds) => {
    if (!data?.length || !lotIds?.length) return [];
    const lotIdSet = new Set(lotIds.map((sw) => sw.id));
    return data.filter((item) => item.type === 'lots' && lotIdSet.has(item.id));
  };

  useEffect(() => {
    ListAllCarriers()?.then((response) => {
      setUnPaginatedCarriersList(response?.data);
    });

    ListPaginatedCarrierPackages()?.then((response) => {
      const filteredInCarrier = response?.data?.filter(
        (carrier) => carrier?.attributes?.type === 'incoming'
      );
      setUnPaginatedInCarrierPackages(filteredInCarrier);

      const filteredOutCarrier = response?.data?.filter(
        (carrier) => carrier?.attributes?.type === 'outgoing'
      );
      setUnPaginatedOutCarrierPackages(filteredOutCarrier);
    });

    ListPaginatedVendorLots()?.then((response) => {
      setUnPaginatedLots(response?.data);
    });
  }, []);

  useEffect(() => {
    setPaginatedBatches({
      data: [],
      links: {},
      meta: {},
      isLoading: true,
      included: [],
    });
    ListPaginatedVendorBatches(searchTerm, page, activeFilter?.carrierId)?.then((response) => {
      const normalizedData = normalize(response);
      setNormalizedBatchList(normalizedData);
      setPaginatedBatches({
        data: response?.data || [],
        links: response?.links || {},
        meta: response?.meta || {},
        isLoading: false,
        included: response?.included || [],
      });
      updateCount(response?.meta?.pagination?.total);
    });
  }, [refresh, page, searchTerm, activeFilter?.carrierId]);

  useEffect(() => {
    if (isAllSelected) {
      paginatedBatches?.data?.map((batch) => {
        temp.push({ type: 'telephony_vendor_carrier_plans', id: parseInt(batch?.id, 10) });
        return null;
      });
      setSelectedItemsForBulkAction(temp);
    } else {
      setSelectedItemsForBulkAction([]);
    }
  }, [isAllSelected]);

  return (
    <>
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
              label="Carriers"
              selectedOptionName={
                selectedFilter?.carrierId ? selectedFilter?.carrierId?.attributes?.name : 'All'
              }
            >
              {unPaginatedCarriersList?.map((group) => (
                <li
                  key={group?.id}
                  onClick={() => {
                    setSelectedFilter({
                      ...selectedFilter,
                      carrierId: group,
                    });
                  }}
                  className={`cursor-pointer bg-titan-water-hover
                   color-blue-active-hover rounded ${
                     selectedFilter?.carrierId && selectedFilter?.carrierId?.id === group?.id
                       ? 'active'
                       : ''
                   }`}
                  style={{ padding: '10px', marginBottom: '2px' }}
                >
                  {group?.attributes?.name}
                </li>
              ))}
            </FilterOption>
          </FilterDropdown>
        </div>
        <div className="col-lg-4 col-sm-4 col-12 mt-4 mt-sm-0 text-end d-flex gap-3 align-items-center justify-content-start  justify-content-sm-end">
          <a
            href="#/"
            className="btn bg-black fw-medium fs-14px text-white px-3 py-12px  plan-btn-mob"
            onClick={(e) => {
              e.preventDefault();
              setShow({ isVisible: true, type: 'add-batch' });
            }}
          >
            Add Batch
          </a>
          <div className="dropdown">
            <a href="#/" data-bs-toggle="dropdown">
              <span className="export-btn d-flex align-items-center justify-content-center text-white h-6 w-6 rounded">
                <img src="/assets/dot-menu-black.svg" alt="# " />
              </span>
            </a>
            <ul className="dropdown-menu dropdown-menu-group py-2 px-1 mt-1">
              <a href="#/" data-bs-toggle="dropdown">
                {' '}
              </a>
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
              {/* <li>
                  <a
                    href="/#"
                    className="dropdown-item py-2 px-3"
                    onClick={(e) => {
                      e.preventDefault();
                      setShow({ isVisible: true, type: 'bulk-delete-batch' });
                    }}
                  >
                    <img src="/assets/Trash-img.svg" alt="" /> Delete
                  </a>
                </li> */}
            </ul>
          </div>
        </div>
        <div />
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
                    checked={selectedItemsForBulkAction?.length === paginatedBatches?.data?.length}
                    onChange={() => {}}
                    onClick={() => {
                      setIsAllSelected(!isAllSelected);
                    }}
                    disabled={selectedItemsForBulkAction?.data?.length === 0}
                  />
                  <label className="text-primary mb-0 fw-medium" htmlFor="batchName">
                    Batch name
                  </label>
                </div>
              </th>
              <th scope="col">Carrier</th>
              <th scope="col">Lot</th>
              <th scope="col">DID/TF Count</th>
              <th scope="col">Channels</th>
              <th scope="col">MRC / MRC(Inc)</th>
              {/* <th scope="col">Type</th> */}
              <th scope="col">Created on</th>
              <th scope="col" />
            </tr>
          </thead>
          <tbody>
            {paginatedBatches?.data?.length > 0 &&
              paginatedBatches?.data?.map((batch, index) => (
                <VendorBatchList
                  key={index}
                  batchId={batch?.id}
                  batchName={batch?.attributes?.name}
                  carrier={{
                    name:
                      normalizedBatchList?.carrier?.[batch?.attributes?.carrier_id]?.attributes
                        ?.name ?? '---',
                    id: batch?.attributes?.carrier_id,
                  }}
                  lot={`${batch?.attributes?.lots_count} Lot`}
                  didCount={batch?.attributes?.did_count}
                  tfCount={batch?.attributes?.tf_count}
                  channels={batch?.attributes?.channel_count}
                  totalMrc={batch?.attributes?.total_mrc}
                  totalIncludedMrc={batch?.attributes?.total_included_mrc}
                  type="---"
                  setShow={setShow}
                  carrierPlanIn={{
                    name:
                      normalizedBatchList?.inwardCarrierPackage?.[
                        batch?.attributes?.inward_carrier_package_id
                      ]?.attributes?.name ?? '---',
                    id: batch?.attributes?.inward_carrier_package_id,
                  }}
                  carrierPlanInPackage={{
                    name: normalizedBatchList?.inwardCarrierPackage[
                      batch?.attributes?.inward_carrier_package_id
                    ]?.attributes?.name,
                    id: batch?.attributes?.inward_carrier_package_id,
                  }}
                  carrierPlanOut={{
                    name: normalizedBatchList?.inwardCarrierPackage[
                      batch?.attributes?.inward_carrier_package_id
                    ]?.attributes?.name,
                    id: batch?.attributes?.inward_carrier_package_id,
                  }}
                  carrierPlanOutPackage={{
                    name: normalizedBatchList?.outwardCarrierPackage[
                      batch?.attributes?.outward_carrier_package_id
                    ]?.attributes?.name,
                    id: batch?.attributes?.outward_carrier_package_id,
                  }}
                  formik={formik}
                  description={batch?.attributes?.description}
                  handleBulkSelection={handleBulkSelection}
                  selectedItemsForBulkDelete={selectedItemsForBulkAction}
                  selectedLots={batch?.relationships?.lots?.data}
                  createdDate={moment(batch?.attributes?.created_at)?.format('DD-MM-YYYY hh:mm A')}
                  lotData={filterLots(paginatedBatches?.included, batch?.relationships?.lots?.data)}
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
        {paginatedBatches?.data?.length === 0 && paginatedBatches?.isLoading === false && (
          <NoMatchingRecords />
        )}
        <div />
        {paginatedBatches?.meta?.pagination?.total > 0 && (
          <Pagination
            handlePagination={handlePaginationFunction}
            count={paginatedBatches?.meta?.pagination?.count}
            currentPage={paginatedBatches?.meta?.pagination?.current_page}
            perPage={paginatedBatches?.meta?.pagination?.per_page}
            totalPages={paginatedBatches?.meta?.pagination?.total_pages}
          />
        )}
      </div>
      <AddNewBatchModal
        show={show?.isVisible && show?.type === 'add-batch'}
        formik={formik}
        carriersList={unPaginatedCarriersList}
        incomingPlans={unPaginatedInCarrierPackages}
        outgoingPlans={unPaginatedOutCarrierPackages}
        unPaginatedLots={unPaginatedLots}
        isLoading={isLoading}
        onClose={() => setShow({ isVisible: false, type: '' })}
      />
      <EditBatchModal
        show={show?.isVisible && show?.type === 'edit-batch'}
        formik={formik}
        incomingPlans={unPaginatedInCarrierPackages}
        outgoingPlans={unPaginatedOutCarrierPackages}
        carriersList={unPaginatedCarriersList}
        unPaginatedLots={unPaginatedLots}
        isLoading={isLoading}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
      />
      <BatchDetails
        show={show?.isVisible && show?.type === 'batch-details'}
        batchDetails={show?.batchDetails}
        setShow={setShow}
      />
      <CommonModal
        isVisible={show?.isVisible && show?.type === 'delete-batch'}
        title="Delete Carrier group"
        actionType="Delete "
        text={`the batch “ ${show?.selectedBatchForDelete?.name} ” .`}
        label="To confirm this action please type “Delete”"
        btnLabel="Delete"
        actionKey="Delete"
        handleAction={handleDeleteBatch}
        isProcessing={isLoading}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
      />
      <CommonModal
        isVisible={show?.isVisible && show?.type === 'bulk-delete-batch'}
        title="Delete Batch"
        actionType="Delete "
        text="the selected Batches."
        label="To confirm this action please type “Delete”"
        btnLabel="Delete"
        actionKey="Delete"
        isProcessing={isLoading}
        handleAction={handleBulkDelete}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
      />
    </>
  );
}

export default VendorBatch;
