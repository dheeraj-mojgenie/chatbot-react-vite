/* eslint-disable implicit-arrow-linebreak */
/* eslint-disable indent */
import React, { useEffect, useState } from 'react';
import normalize from 'json-api-normalizer';
import { Link } from 'react-router-dom';
import { useFormik } from 'formik';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';
import FilterDropdown from '../../../common/components/common/FilterDropdown';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';
import FilterOption from '../../../common/components/common/FilterOption';
import CommonModal from '../../../common/components/modals/CommonModal';
import Pagination from '../components/pagination/Pagination';
import {
  GetChannelAdding,
  GetChannelDetails,
  ListAllBatches,
} from '../../../common/api-collection/Telephony/Batches';
import ChanalDetails from '../components/ChanalDetails';
import VendorLotList from '../components/VendorLotList';
import {
  BulkDeleteLots,
  CSVExportLots,
  DeleteLot,
  DisableLot,
  EnableLot,
  ListPaginatedVendorLots,
} from '../../../common/api-collection/Telephony/Lots';
import AddChanals from '../components/AddChanals';
import Delete from '../components/Delete';
import LotDetails from '../components/LotDetails';
import useStore from '../store/store';

function VendorLot({ updateCount, setToastAction }) {
  const temp = [];
  const { setVendorLotType } = useStore();
  const [refresh, setRefresh] = useState(false);
  const [isAllLotsSelected, setIssAllLotsSelected] = useState(false);
  const [selectedItemsForBulkAction, setSelectedItemsForBulkAction] = useState([]);
  const [page, setPage] = useState();
  const [show, setShow] = useState({ isVisible: false, type: ' ' });
  const [batches, setBatches] = useState([]);
  const [chanalDetails, setChanalDetails] = useState();
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [normalizedData, setNormalizedData] = useState();
  const [paginatedLots, setPaginatedLots] = useState({
    data: undefined,
    links: {},
    meta: {},
    isLoading: false,
    included: [],
  });
  const [selectedFilter, setSelectedFilter] = useState({
    batchId: null,
    isEnable: null,
  });
  const [activeFilter, setActiveFilter] = useState({
    batchId: '',
    isEnable: '',
  });

  const validate = (data) => {
    const errors = {};
    if (!data.noOfChannels) {
      errors.noOfChannels = 'no of channels is required';
    }
    if (!data.mrcChannel) {
      errors.mrcChannel = 'mrc amount is required';
    }
    if (!data.mrcChannelInc) {
      errors.mrcChannelInc = 'mrc(inc) amount is required';
    }
    if (!data.description) {
      errors.description = 'description is required';
    }
    return errors;
  };

  const formik = useFormik({
    initialValues: {
      noOfChannels: '',
      mrcChannel: '',
      mrcChannelInc: '',
      description: '',
    },
    validate,
    onSubmit: () => {
      if (show?.type === 'add-chanals') {
        setIsLoading(true);
        const data = {
          type: 'telephony_vendor_carriers',
          attributes: {
            lot_id: show?.lotId,
            monthly_free_usage_amount: formik?.values?.mrcChannel,
            monthly_recurring_cost: formik?.values?.mrcChannelInc,
            channel_count: formik?.values?.noOfChannels,
            description: formik?.values?.description,
          },
        };

        GetChannelAdding(data)
          .then(() => {
            setToastAction({
              isVisible: true,
              message: 'Chanals has been added successfully',
              type: 'success',
            });
            setRefresh(!refresh);
          })
          .catch((error) => {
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

  const handleApplyFilter = () => {
    setActiveFilter({
      ...activeFilter,
      batchId: selectedFilter?.batchId?.id,
      isEnable: selectedFilter?.isEnable?.value,
    });
  };

  const handleClearFilter = () => {
    setSelectedFilter({
      batchId: null,
      isEnable: null,
    });
  };

  const handleCloseFilter = () => {
    setActiveFilter({ batchId: '', isEnable: '' });
    setSelectedFilter({
      batchId: null,
      isEnable: null,
    });
  };

  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  const handleDeleteLot = () => {
    setIsLoading(true);
    DeleteLot(show?.lot.id)
      ?.then(() => {
        setToastAction({
          isVisible: true,
          message: 'You have successfully deleted the Lot',
          type: 'success',
        });
        setShow({ isVisible: false, type: 'delete-lot' });
        setRefresh(!refresh);
      })
      ?.catch((error) => {
        setShow({ isVisible: false, type: 'delete-lot' });
        if (error?.response?.status === 500) {
          setToastAction({
            isVisible: true,
            message: 'Something went wrong.',
            type: 'failed',
          });
        } else {
          setShow({ isVisible: false, type: 'delete-lot' });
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
        setShow({ isVisible: false, type: 'delete-lot' });
        setIsLoading(false);
      });
  };

  const handleBulkSelection = (selectedLot) => {
    const existingItem = selectedItemsForBulkAction.find((lot) => lot?.id === selectedLot?.id);
    if (existingItem) {
      const newArray = selectedItemsForBulkAction.filter((lot) => lot?.id !== selectedLot?.id);
      setSelectedItemsForBulkAction(newArray);
    } else {
      setSelectedItemsForBulkAction([...selectedItemsForBulkAction, selectedLot]);
    }
  };

  const handleChangePlanStatus = () => {
    if (show?.type === 'enable-lot') {
      setIsLoading(true);
      EnableLot(show?.id)
        ?.then(() => {
          setRefresh(!refresh);
          setToastAction({
            isVisible: true,
            message: 'Enabled.',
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
              message: error?.response?.data?.error?.message
                ? error?.response?.data?.error?.message
                : 'Something went wrong.',
              type: 'failed',
            });
          }
        })
        ?.finally(() => {
          setIsLoading(false);
          setShow({ isVisible: false, type: '' });
        });
    } else if (show?.type === 'disable-lot') {
      setIsLoading(true);
      DisableLot(show?.id)
        ?.then(() => {
          setRefresh(!refresh);
          setToastAction({
            isVisible: true,
            message: 'Disabled.',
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
              message: error?.response?.data?.error?.message
                ? error?.response?.data?.error?.message
                : 'Something went wrong.',
              type: 'failed',
            });
          }
        })
        ?.finally(() => {
          setIsLoading(false);
          setShow({ isVisible: false, type: '' });
        });
    }
  };

  const handleBulkDelete = () => {
    if (selectedItemsForBulkAction?.length === 0) {
      setToastAction({
        isVisible: true,
        type: 'failed',
        message: 'Select at least one Lot',
      });
      setShow({ isVisible: false, type: '' });
    } else {
      setIsLoading(true);
      BulkDeleteLots(selectedItemsForBulkAction)
        ?.then(() => {
          setToastAction({
            isVisible: true,
            message: 'You have successfully deleted Batch',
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

  const handleBulkExport = (type) => {
    const exportData = selectedItemsForBulkAction || [];
    CSVExportLots(exportData, type)
      .then((res) => {
        const blob = new Blob([res], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'lots.csv';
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
      ?.finally(() => {
        setSelectedItemsForBulkAction([]);
      });
  };

  const filterSwitches = (data, switchIds) => {
    if (!data?.length || !switchIds?.length) return [];
    const switchIdSet = new Set(switchIds.map((sw) => sw.id));
    return data.filter((item) => item.type === 'switches' && switchIdSet.has(item.id));
  };

  useEffect(() => {
    setPaginatedLots({ isLoading: true });
    ListPaginatedVendorLots(searchTerm, page, activeFilter?.batchId, activeFilter?.isEnable)?.then(
      (response) => {
        updateCount(response?.meta?.pagination?.total);
        setNormalizedData(normalize(response));
        setPaginatedLots({
          data: response?.data,
          links: response?.links,
          meta: response?.meta,
          isLoading: false,
          included: response?.included,
        });
      }
    );
  }, [refresh, page, searchTerm, activeFilter?.batchId, activeFilter?.isEnable]);

  useEffect(() => {
    ListAllBatches()?.then((response) => {
      setBatches(response.data);
    });
  }, []);

  useEffect(() => {
    if (isAllLotsSelected === true) {
      paginatedLots?.data?.map((lot) => {
        temp.push({ type: 'telephony_vendor_lots', id: parseInt(lot?.id, 10) });
        return null;
      });
      setSelectedItemsForBulkAction(temp);
    } else {
      setSelectedItemsForBulkAction([]);
    }
  }, [isAllLotsSelected]);

  useEffect(() => {
    if (show?.lotId) {
      GetChannelDetails()?.then((response) => {
        const filterData = response?.data?.filter(
          (lot) => parseInt(lot?.attributes?.lot_id, 10) === parseInt(show?.lotId, 10)
        );
        setChanalDetails(filterData);
      });
    }
  }, [show?.lotId]);

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mt-lg-2 mt-0 mt-sm-4 mb-2 row">
        <div className="col-lg-4 col-sm-4 col-md-6 col-10">
          <SearchWithBorder
            placeholderText="Search Lot"
            onChange={(e) => {
              setSearchTerm(e?.target?.value);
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
              label="Batches"
              selectedOptionName={
                selectedFilter?.batchId ? selectedFilter?.batchId?.attributes?.name : 'All'
              }
            >
              {batches.map((batch) => (
                <li
                  key={batch?.id}
                  onClick={() => {
                    setSelectedFilter({
                      ...selectedFilter,
                      batchId: batch || '',
                    });
                  }}
                  className={`cursor-pointer bg-titan-water-hover color-blue-active-hover rounded ${
                    selectedFilter?.batchId && selectedFilter?.batchId?.id === batch?.id
                      ? 'active'
                      : ''
                  }`}
                  style={{ padding: '10px', marginBottom: '2px' }}
                >
                  {batch?.attributes?.name}
                </li>
              ))}
            </FilterOption>
            <FilterOption
              label="Enabled/Disabled"
              selectedOptionName={
                selectedFilter?.isEnable ? selectedFilter?.isEnable?.attributes?.name : 'All'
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
            to="/comm-telephony/vendor-lot-new-lot"
            className="btn bg-black fw-medium fs-14px text-white px-3 py-12px  plan-btn-mob"
          >
            Add Lot
          </Link>
          <div className="dropdown">
            <a href="#/" data-bs-toggle="dropdown" onClick={(e) => e.preventDefault()}>
              <span className="export-btn d-flex align-items-center justify-content-center text-white h-6 w-6 rounded">
                <img src="/assets/dot-menu-black.svg" alt="# " />
              </span>
            </a>
            <ul className="dropdown-menu dropdown-menu-group py-2 px-1 mt-1">
              <a href="#/" data-bs-toggle="dropdown" onClick={(e) => e.preventDefault()}>
                {' '}
              </a>
              <li>
                <a
                  href="#/"
                  className="dropdown-item py-2 px-3"
                  onClick={(e) => {
                    e.preventDefault();
                    handleBulkExport();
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
                      if (selectedItemsForBulkAction.some((item) => item.carriersCount !== 0)) {
                        setShow({ isVisible: true, type: 'bulk-delete-group' });
                      }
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
                    id="carrierName"
                    onChange={() => {}}
                    checked={selectedItemsForBulkAction?.length === paginatedLots?.data?.length}
                  />
                  <label
                    className="text-primary mb-0"
                    htmlFor="carrierName"
                    onClick={() => {
                      setIssAllLotsSelected(!isAllLotsSelected);
                    }}
                  >
                    Lot Name
                  </label>
                </div>
              </th>
              <th scope="col">Batch</th>
              {/* <th scope="col">Carrier</th> */}
              <th scope="col">MRC/MRC(Inc)</th>
              <th scope="col">DID/TF Plan</th>
              <th scope="col">Type</th>
              <th scope="col">DID/TF Count</th>
              <th scope="col">Channels</th>
              <th scope="col">Local switch</th>
              <th className="text-center" scope="col">
                Description
              </th>
              <th scope="col">Created On</th>
              <th scope="col">Enable</th>
              <th scope="col" />
            </tr>
          </thead>
          <tbody>
            {paginatedLots.data?.map(
              (item) =>
                item && (
                  <VendorLotList
                    key={item?.id}
                    lotId={item?.id}
                    lot={item?.attributes}
                    batchName={
                      normalizedData?.batch?.[item?.relationships?.batch?.data?.id]?.attributes
                        ?.name
                    }
                    carrierId={
                      normalizedData?.batch?.[item?.relationships?.batch?.data?.id]?.attributes
                        ?.carrierId
                    }
                    carrierName={
                      normalizedData?.carrier
                        ? normalizedData?.carrier[
                            normalizedData.batch[item?.relationships?.carrier?.data.id]?.attributes
                              .carrierId
                          ]?.attributes?.name
                        : '---'
                    }
                    mrcMrcInc={`${parseFloat(
                      normalizedData?.latestMonthlyRecurringCosts?.[
                        item?.relationships?.latestMonthlyRecurringCosts?.data?.[0]?.id
                      ]?.attributes?.monthlyRecurringCost || 0
                    ).toFixed(2)} / ${parseFloat(
                      normalizedData?.latestMonthlyRecurringCosts?.[
                        item?.relationships?.latestMonthlyRecurringCosts?.data?.[0]?.id
                      ]?.attributes?.monthlyFreeUsageAmount || 0
                    ).toFixed(2)}`}
                    didTfPlan={
                      normalizedData.numberPlan[item?.attributes?.number_plan_id]?.attributes.name
                    }
                    didTfPlanId={item?.attributes?.number_plan_id}
                    numberType={
                      normalizedData.numberPlan[item?.attributes?.number_plan_id]?.attributes
                        ?.numberType
                    }
                    didTfCount={
                      Object.values(normalizedData.records || '')?.filter(
                        (itm) => itm.attributes.numberPlanId === item?.attributes?.number_plan_id
                      )?.length
                    }
                    channels={
                      normalizedData.latestMonthlyRecurringCosts[
                        item?.relationships.latestMonthlyRecurringCosts?.data[0]?.id
                      ]?.attributes?.channelCount
                    }
                    localSwitchName={
                      normalizedData?.switches &&
                      normalizedData?.switches[item?.relationships?.switches?.data[0]?.id]
                        ?.attributes?.name
                    }
                    localSwitchCount={item?.relationships?.switches?.data?.length}
                    setShow={setShow}
                    lotBulkSelection={selectedItemsForBulkAction}
                    handleLotBulkSelection={handleBulkSelection}
                    localSwitchData={filterSwitches(
                      paginatedLots?.included,
                      item?.relationships?.switches?.data
                    )}
                  />
                )
            )}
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
              paddingTop: '10px',
              paddingBottom: '20px',
            }}
          >
            <SpinningLoader />
          </div>
        )}
        {paginatedLots?.data?.length === 0 && !paginatedLots?.isLoading && <NoMatchingRecords />}
      </div>
      {!paginatedLots?.isLoading && paginatedLots?.data?.length !== 0 && (
        <Pagination
          handlePagination={handlePaginationFunction}
          count={paginatedLots?.meta?.pagination?.count}
          currentPage={paginatedLots?.meta?.pagination?.current_page}
          perPage={paginatedLots?.meta?.pagination?.per_page}
          totalPages={paginatedLots?.meta?.pagination?.total_pages}
        />
      )}
      <ChanalDetails
        show={show?.isVisible && show?.type === 'show-channelDetails'}
        lotName={show?.lotName}
        lotId={show?.lotId}
        chanalDetails={chanalDetails}
        setShow={setShow}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
      />
      <AddChanals
        isShow={show?.isVisible && show?.type === 'add-chanals'}
        lotName={show?.lotName}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        formik={formik}
        isLoading={isLoading}
        show={show}
        setShow={setShow}
      />
      <Delete
        heading="Delete Lot"
        part1="This action will Delete the lot"
        part2={show?.lot?.name}
        tail=" from the list ."
        show={show?.isVisible && show?.type === 'delete-lot'}
        dataSubmitting={false}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        deleteSwitch={handleDeleteLot}
        switchName={show?.switch?.name}
      />
      <CommonModal
        isVisible={show?.isVisible && (show?.type === 'enable-lot' || show?.type === 'disable-lot')}
        title={show?.type === 'enable-lot' ? ' Enable Lot' : ' Disable Lot'}
        actionType={show?.key}
        text=" rate sheet."
        label={`To confirm this action please type “${show?.key}”`}
        btnLabel={show?.key}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        actionKey={show?.key}
        isProcessing={isLoading}
        handleAction={handleChangePlanStatus}
      />
      <CommonModal
        isVisible={show?.isVisible && show?.type === 'bulk-delete-group'}
        title="Delete Lots"
        actionType="Delete "
        text="the selected Lots's."
        label="To confirm this action please type “Delete”"
        btnLabel="Delete"
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        actionKey="Delete"
        isProcessing={isLoading}
        handleAction={() => {
          handleBulkDelete();
        }}
      />
      <LotDetails
        show={show?.isVisible && show?.type === 'lot-details'}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        lotDetails={show?.lotDetails}
      />
    </>
  );
}

export default VendorLot;
