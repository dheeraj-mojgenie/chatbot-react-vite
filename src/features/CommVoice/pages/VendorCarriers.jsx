/* eslint-disable indent */
import React, { useState, useEffect } from 'react';
import normalize from 'json-api-normalizer';
import { useFormik } from 'formik';
import moment from 'moment';
import { ListAllBatches } from '../../../common/api-collection/Telephony/Batches';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';
import FilterDropdown from '../../../common/components/common/FilterDropdown';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';
import GetCountries from '../../../common/api-collection/Common/Countries';
import FilterOption from '../../../common/components/common/FilterOption';
import CommonModal from '../../../common/components/modals/CommonModal';
import {
  ExportCarriers,
  ListAllCarrierGroups,
} from '../../../common/api-collection/Telephony/VendorCarrierGroups';
import VendorCarriersList from '../components/VendorCarriersList';
import CarrierCredentials from '../components/CarrierCredentials';
import {
  CreateCarrier,
  DeleteCarrier,
  DisableCarrier,
  EnableCarrier,
  GetCarrier,
  ListPaginatedCarriers,
  UpdateCarrier,
} from '../../../common/api-collection/Telephony/VendorCarriers';
import { isValidIPAddress } from '../../../common/helpers/utils';
import Pagination from '../components/pagination/Pagination';
import Delete from '../components/Delete';
import '../../../styles/formvalidation.css';
import CarriersDetails from '../components/CarriersDetails';
import CarrierManger from '../components/CarrierManger';

function VendorCarriers({ updateCount, setToastAction }) {
  const temp = [];
  const [page, setPage] = useState();
  const [show, setShow] = useState({ isVisible: false, type: '' });
  const [refresh, setRefresh] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [countries, setCountries] = useState();
  const [allCarrierGroups, setAllCarrierGroups] = useState([]);
  const [dataSubmitting, setDataSubmitting] = useState(false);
  const [carrierDetails, setCarrierDetails] = useState({});
  const [normalizedCarriersListData, setNormalizedCarriersListData] = useState({
    switches: {},
    carrierGroup: {},
  });
  const [selectedItemsForBulkDelete, setSelectedItemsForBulkDelete] = useState([]);
  const [isAllCarriersSelected, setIsAllCarriersSelected] = useState(false);
  const [unpaginatedBatchList, setUnpaginatedBatchList] = useState([]);
  const [paginatedCarriersData, setPaginatedCarriersData] = useState({
    data: [],
    links: {},
    meta: {},
    isLoading: false,
    included: [],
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

  const validate = (data) => {
    const errors = {};

    if (!data.carrierName.trim()) {
      errors.carrierName = 'carrier name is required';
    }
    if (!data.carrierGroup) {
      errors.carrierGroup = 'carrier group is required';
    }
    if (!data.carrierRegion.trim()) {
      errors.carrierRegion = 'carrier region is required';
    }
    if (!data.carrierIp) {
      errors.carrierIp = 'carrier ip is required';
    } else if (isValidIPAddress(data.carrierIp) === false) {
      errors.carrierIp = 'not a valid ip';
    }
    if (!data.carrierPort) {
      errors.carrierPort = 'carrier port is required';
    }
    if (data.isCarrierCredentialsActive) {
      if (!data.username) {
        errors.username = 'username is required';
      }
      if (!data.password) {
        errors.password = 'password is required';
      }
    }

    return errors;
  };

  const formik = useFormik({
    initialValues: {
      carrierName: '',
      carrierGroup: '',
      carrierRegion: '',
      batch: [],
      carrierIp: '',
      carrierPort: '',
      carrierShortCode: '',
      isCarrierCredentialsActive: false,
      username: '',
      password: '',
      batchCount: 0,
      enable: false,
    },
    validate,
    onSubmit: () => {
      if (show?.type === 'add-carrier') {
        setDataSubmitting(true);
        const data = {
          type: 'telephony_vendor_carriers',
          attributes: {
            carrier_group_id: formik.values.carrierGroup,
            name: formik.values.carrierName,
            region: formik.values.carrierRegion,
            ip: formik.values.carrierIp,
            port: formik.values.carrierPort,
            is_authentication_required: formik.values.isCarrierCredentialsActive,
            username: formik.values.username,
            password: formik.values.password,
            is_enabled: formik.values.enable,
          },
          relationships: {
            ...(formik.values?.batch.length > 0 && { batch_ids: { data: formik.values?.batch } }),
          },
        };
        CreateCarrier(data)
          ?.then(() => {
            setToastAction({
              isVisible: true,
              message: 'You have successfully created carrier',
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

      if (show?.type === 'edit-carrier') {
        setDataSubmitting(true);
        const data = {
          type: 'telephony_vendor_carriers',
          id: parseInt(show?.carrierId, 10),
          attributes: {
            carrier_group_id: formik.values.carrierGroup,
            name: formik.values.carrierName,
            region: formik.values.carrierRegion,
            ip: formik.values.carrierIp,
            port: formik.values.carrierShortCode,
            is_authentication_required: formik.values.isCarrierCredentialsActive,
            username: formik.values.username,
            password: formik.values.password,
            is_enabled: formik.values.enable,
            batch_ids: {
              data: formik.values?.batch,
            },
          },
          // ,
          // relationships: {
          //   batch_ids: {
          //     data: formik.values?.batch,
          //   },
          // },
        };
        UpdateCarrier(data, show?.carrierId)
          ?.then(() => {
            setToastAction({
              isVisible: true,
              message: 'You have successfully created carrier',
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

  const handleBulkSelection = (selectedCarrier) => {
    const existingItem = selectedItemsForBulkDelete.find(
      (carrier) => carrier?.id === selectedCarrier?.id
    );
    if (existingItem) {
      const newArray = selectedItemsForBulkDelete.filter(
        (carrier) => carrier?.id !== selectedCarrier?.id
      );
      setSelectedItemsForBulkDelete(newArray);
    } else {
      setSelectedItemsForBulkDelete([...selectedItemsForBulkDelete, selectedCarrier]);
    }
  };

  const handleBulkExport = (data, type) => {
    const exportData = data || [];
    ExportCarriers(exportData, type)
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
          message: 'You have successfully carriers bulkExport',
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
        setSelectedItemsForBulkDelete([]);
        setIsAllCarriersSelected(false);
      });
  };

  // const handleBulkDeleteCarrier = () => {
  //   if (selectedItemsForBulkDelete?.length === 0) {
  //     setToastAction({
  //       isVisible: true,
  //       type: 'failed',
  //       message: 'Please select at least one record to export.',
  //     });
  //     setShow({ isVisible: false, type: '' });
  //   } else {
  //     setDataSubmitting(true);
  //     BulkDeleteCarriers(selectedItemsForBulkDelete)
  //       ?.then(() => {
  //         setToastAction({
  //           isVisible: true,
  //           message: 'You have successfully deleted carriers',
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
  //             type: 'failed',
  //             message: error?.response?.data?.error?.message
  //               ? error?.response?.data?.error?.message
  //               : 'Something went wrong!',
  //           });
  //         }
  //       })
  //       .finally(() => {
  //         setDataSubmitting(false);
  //         setShow({ isVisible: false, type: '' });
  //         setSelectedItemsForBulkDelete([]);
  //       });
  //   }
  // };

  const handleDeleteCarrier = () => {
    setDataSubmitting(true);
    DeleteCarrier(show?.carrierId)
      ?.then(() => {
        setToastAction({
          isVisible: true,
          message: 'You have successfully Deleted the carrier',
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
            message: error?.response?.data?.error?.message
              ? error?.response?.data?.error?.message
              : 'Something went wrong!',
          });
        }
      })
      .finally(() => {
        setDataSubmitting(false);
        setShow({ isVisible: false, type: '' });
      });
  };

  const handleChangePlanStatus = () => {
    if (show?.type === 'enable-carrier') {
      setDataSubmitting(true);
      EnableCarrier(show?.id)
        ?.then(() => {
          setRefresh(!refresh);
          setToastAction({
            isVisible: true,
            message: 'You have successfully enabled.',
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
          setDataSubmitting(false);
          setShow({ isVisible: false, type: '' });
        });
    } else if (show?.type === 'disable-carrier') {
      setDataSubmitting(true);
      DisableCarrier(show?.id)
        ?.then(() => {
          setRefresh(!refresh);
          setToastAction({
            isVisible: true,
            message: 'You have successfully disabled.',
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
          setDataSubmitting(false);
          setShow({ isVisible: false, type: '' });
        });
    }
  };

  const filterIncludedData = (type, data, ids) => {
    if (!data?.length || !ids?.length) return [];
    const idSet = new Set(ids.map((sw) => sw.id));
    return data.filter((item) => item.type === type && idSet.has(item.id));
  };

  useEffect(() => {
    if (show?.isVisible && show?.type === 'edit-carrier') {
      GetCarrier(show?.carrierId)?.then((response) => {
        setCarrierDetails(response?.data);
      });
    }
  }, [show]);

  useEffect(() => {
    if (carrierDetails?.id) {
      formik.setFieldValue('carrierName', carrierDetails?.attributes?.name);
      formik.setFieldValue('carrierGroup', carrierDetails?.attributes?.carrier_group_id);
      formik.setFieldValue('carrierRegion', carrierDetails?.attributes?.region);
      formik.setFieldValue('carrierIp', carrierDetails?.attributes?.ip);
      formik.setFieldValue('carrierPort', carrierDetails?.attributes?.port);
      formik.setFieldValue('carrierShortCode', carrierDetails?.attributes?.port);
      formik.setFieldValue(
        'isCarrierCredentialsActive',
        carrierDetails?.attributes?.is_authentication_required
      );
      formik.setFieldValue('username', carrierDetails?.attributes?.username);
      formik.setFieldValue('password', carrierDetails?.attributes?.password);
      formik.setFieldValue('enable', carrierDetails?.attributes?.is_enabled);
      formik.setFieldValue('batchCount', carrierDetails?.attributes?.batches_count);
    }
  }, [carrierDetails]);

  useEffect(() => {
    setPaginatedCarriersData({
      isLoading: true,
    });

    ListPaginatedCarriers(
      searchTerm,
      page,
      activeFilter?.countrie,
      activeFilter?.isEnable,
      activeFilter?.carrierGroup
    )?.then((response) => {
      updateCount(response?.meta?.pagination?.total);
      setPaginatedCarriersData({
        data: response?.data || [],
        links: response?.links,
        meta: response?.meta,
        isLoading: false,
        included: response?.included,
      });
      response?.data?.map((carrier) => {
        temp?.push({ id: parseInt(carrier?.id, 10), type: 'telephony_vendor_carriers' });
        return null;
      });
      const normalizedData = normalize(response);
      setNormalizedCarriersListData({
        switches: normalizedData?.switches || {},
        carrierGroup: normalizedData?.carrierGroup || {},
        ...normalizedData,
      });
    });
  }, [
    refresh,
    page,
    searchTerm,
    activeFilter?.countrie,
    activeFilter?.isEnable,
    activeFilter?.carrierGroup,
  ]);

  useEffect(() => {
    ListAllCarrierGroups()?.then((response) => {
      setAllCarrierGroups(response?.data);
    });

    GetCountries().then((response) => {
      setCountries(response?.data);
    });

    ListAllBatches()?.then((response) => {
      setUnpaginatedBatchList(response?.data);
    });
  }, []);

  useEffect(() => {
    if (isAllCarriersSelected) {
      paginatedCarriersData?.data?.map((batch) => {
        temp.push({ type: 'telephony_vendor_carrier', id: parseInt(batch?.id, 10) });
        return null;
      });
      setSelectedItemsForBulkDelete(temp);
    } else {
      setSelectedItemsForBulkDelete([]);
    }
  }, [isAllCarriersSelected]);

  return (
    <>
      <>
        <div className="d-flex justify-content-between align-items-center mt-lg-2 mt-0 mt-sm-4 mb-2 row">
          <div className="col-lg-4 col-sm-4 col-md-6 col-10 vendor-mobile-search">
            <SearchWithBorder
              placeholderText="Search Carrier"
              onChange={(e) => {
                e.preventDefault();
                setSearchTerm(e.target.value);
              }}
              clearBtn={() => {
                setSearchTerm('');
              }}
              searchTerm={searchTerm}
            />
          </div>
          <div className="col-lg-4 col-sm-4 col-md-2 col-2 filter-col">
            <FilterDropdown
              onApplyFilter={handleApplyFilter}
              onClearFilter={handleClearFilter}
              onCloseFilter={handleCloseFilter}
            >
              <FilterOption
                label="Region"
                selectedOptionName={
                  selectedFilter?.countrie ? selectedFilter?.countrie?.attributes?.name : 'All'
                }
              >
                {countries?.map((item) => (
                  <li
                    key={item?.id}
                    onClick={() => {
                      setSelectedFilter({
                        ...selectedFilter,
                        countrie: item,
                      });
                    }}
                    className={`cursor-pointer bg-titan-water-hover color-blue-active-hover rounded ${
                      selectedFilter?.countrie && selectedFilter?.countrie?.id === item?.id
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
                label="Carrier group"
                selectedOptionName={
                  selectedFilter?.carrierGroup
                    ? selectedFilter?.carrierGroup?.attributes?.name
                    : 'All'
                }
              >
                {allCarrierGroups?.map((group) => (
                  <li
                    key={group?.id}
                    onClick={() => {
                      setSelectedFilter({
                        ...selectedFilter,
                        carrierGroup: group,
                      });
                    }}
                    className={`cursor-pointer bg-titan-water-hover color-blue-active-hover rounded ${
                      selectedFilter?.carrierGroup && selectedFilter?.carrierGroup?.id === group?.id
                        ? 'active'
                        : ''
                    }`}
                    style={{ padding: '10px', marginBottom: '2px' }}
                  >
                    {group?.attributes?.name}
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
          <div className="col-lg-4 col-sm-4 col-12 mt-4 mt-sm-0 text-end d-flex align-items-center justify-content-start justify-content-sm-end gap-3">
            <a
              href="#/"
              id="newCarrier"
              className="btn bg-black fw-medium fs-14px text-white px-3 py-12px newCarrier"
              onClick={(e) => {
                e.preventDefault();
                setShow({ isVisible: true, type: 'add-carrier' });
              }}
            >
              Add Carrier
            </a>
            <div className="dropdown">
              <a
                href="#/"
                className="hor-dots"
                data-bs-toggle="dropdown"
                onClick={(e) => e.preventDefault()}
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
                      handleBulkExport(selectedItemsForBulkDelete, 'csv');
                    }}
                  >
                    <img src="/assets/export-black.svg" alt="" /> Export
                  </a>
                </li>
                {/* <li>
                  <a
                    href="/#"
                    className="dropdown-item py-2 px-3"
                    onClick={(e) => {
                      e.preventDefault();
                      setShow({ isVisible: true, type: 'bulk-delete-carrier' });
                    }}
                  >
                    <img src="/assets/Trash-img.svg" alt="" /> Delete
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
                        selectedItemsForBulkDelete?.length ===
                          paginatedCarriersData?.data?.length || false
                      }
                      onChange={(e) => {
                        e.preventDefault();
                      }}
                    />
                    <label
                      className="text-primary mb-0 fw-medium"
                      htmlFor="carrierName"
                      onClick={() => {
                        setIsAllCarriersSelected(!isAllCarriersSelected);
                      }}
                    >
                      Carrier name
                    </label>
                  </div>
                </th>
                <th scope="col">Region</th>
                <th scope="col">Carrier IP</th>
                <th scope="col">Port</th>
                <th scope="col">Local switch</th>
                <th scope="col">Carrier group</th>
                <th scope="col">Batch</th>
                <th scope="col">Usage</th>
                <th scope="col">Created on</th>
                <th scope="col">Enable</th>
                <th scope="col" />
              </tr>
            </thead>
            <tbody>
              {paginatedCarriersData?.data?.length > 0 &&
                paginatedCarriersData?.data?.map((data, index) => {
                  // Add safety checks here
                  const switchId = data?.relationships?.switches?.data?.[0]?.id;
                  const carrierGroupId = data?.attributes?.carrier_group_id;

                  const localSwitchName =
                    normalizedCarriersListData?.switches &&
                    switchId &&
                    normalizedCarriersListData.switches[switchId]
                      ? normalizedCarriersListData.switches[switchId].attributes?.name
                      : '';

                  const carrierGroupName =
                    normalizedCarriersListData?.carrierGroup &&
                    carrierGroupId &&
                    normalizedCarriersListData.carrierGroup[carrierGroupId]
                      ? normalizedCarriersListData.carrierGroup[carrierGroupId].attributes?.name
                      : '';

                  return (
                    <VendorCarriersList
                      key={index}
                      carrierId={data?.id}
                      carrierData={data?.attributes}
                      localSwitchName={localSwitchName}
                      localSwitchCount={data?.relationships?.switches?.data?.length || 0}
                      carrierGroupName={carrierGroupName}
                      createdDate={moment(data?.attributes?.created_at)?.format(
                        'DD-MM-YYYY hh:mm A'
                      )}
                      batchIds={data?.relationships?.batches?.data}
                      batches={filterIncludedData(
                        'batches',
                        paginatedCarriersData?.included,
                        data?.relationships?.batches?.data
                      )}
                      switches={filterIncludedData(
                        'switches',
                        paginatedCarriersData?.included,
                        data?.relationships?.switches?.data
                      )}
                      formik={formik}
                      setShow={setShow}
                      bulkSelectedItems={selectedItemsForBulkDelete}
                      handleBulkSelection={handleBulkSelection}
                    />
                  );
                })}
            </tbody>
          </table>
          {paginatedCarriersData?.isLoading && (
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
          {paginatedCarriersData?.data?.length === 0 && <NoMatchingRecords />}
        </div>
        {paginatedCarriersData?.meta?.pagination?.total > 0 && (
          <Pagination
            handlePagination={handlePaginationFunction}
            count={paginatedCarriersData?.meta?.pagination?.count}
            currentPage={paginatedCarriersData?.meta?.pagination?.current_page}
            perPage={paginatedCarriersData?.meta?.pagination?.per_page}
            totalPages={paginatedCarriersData?.meta?.pagination?.total_pages}
          />
        )}
      </>

      <CarrierManger
        show={
          (show?.isVisible && show?.type === 'add-carrier') ||
          (show?.isVisible && show?.type === 'edit-carrier')
        }
        type={show?.type === 'edit-carrier' ? 'Edit Carrier' : 'Add Carrier'}
        formik={formik}
        isLoading={dataSubmitting}
        batchLists={unpaginatedBatchList}
        carrierGroups={allCarrierGroups}
        countries={countries}
        setShow={setShow}
      />

      <CarriersDetails
        carrierId={show?.carrierId}
        show={show?.isVisible && show?.type === 'view-carrier-details'}
        carrierDetails={show?.carriersData}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
      />

      <Delete
        show={show?.isVisible && show?.type === 'delete-carrier'}
        heading="Delete Carrier"
        part1="This action will Delete the carrier"
        part2={show?.carrierPlan?.name}
        tail=" from the list ."
        deleteSwitch={handleDeleteCarrier}
        loading={dataSubmitting}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
      />

      <CarrierCredentials
        show={show?.isVisible && show?.type === 'view-credentials-carrier'}
        carrierName={show?.carrierName}
        userName={show?.userName}
        password={show?.password}
        setShow={setShow}
      />

      {/* <CommonModal
        isVisible={show?.isVisible && show?.type === 'bulk-delete-carrier'}
        title="Delete Carriers"
        actionType="Delete "
        text="the selected carrier's."
        label="To confirm this action please type “Delete”"
        btnLabel="Delete"
        actionKey="Delete"
        handleAction={handleBulkDeleteCarrier}
        isProcessing={dataSubmitting}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
      /> */}

      <CommonModal
        isVisible={
          show?.isVisible && (show?.type === 'enable-carrier' || show?.type === 'disable-carrier')
        }
        title={show?.type === 'enable-carrier' ? ' Enable carrier' : ' Disable carrier'}
        actionType={show?.key}
        text=" rate sheet."
        label={`To confirm this action please type “${show?.key}”`}
        btnLabel={show?.key}
        actionKey={show?.key}
        handleAction={handleChangePlanStatus}
        isProcessing={dataSubmitting}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
      />
    </>
  );
}

export default VendorCarriers;
