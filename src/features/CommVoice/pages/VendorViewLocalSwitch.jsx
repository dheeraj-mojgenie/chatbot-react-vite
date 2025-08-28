/* eslint-disable indent */
import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useFormik } from 'formik';
import moment from 'moment';
import normalize from 'json-api-normalizer';
import {
  BulkDeleteSwitch,
  CSVExportLocalSwitchSelected,
  CreateLocalSwitch,
  DeleteSwitch,
  DisableLocalSwitch,
  EnableLocalSwitch,
  ListPaginatedLocalSwitches,
  UpdateLocalSwitch,
} from '../../../common/api-collection/Telephony/LocalSwitches';
import { ListAllCarrierGroups } from '../../../common/api-collection/Telephony/VendorCarrierGroups';
import { ListAllCarriers } from '../../../common/api-collection/Telephony/VendorCarriers';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';
import FilterDropdown from '../../../common/components/common/FilterDropdown';
import GetCountries from '../../../common/api-collection/Common/Countries';
import FilterOption from '../../../common/components/common/FilterOption';
import CommonModal from '../../../common/components/modals/CommonModal';
import ToastSuccess from '../../../common/components/toast/ToastSucess';
import ToastError from '../../../common/components/toast/ToastError';
import SidebarMenuList from '../components/common/SidebarMenuList';
import CarrierLocalSwitch from '../components/CarrierLocalSwitch';
import { isValidIPAddress } from '../../../common/helpers/utils';
import Pagination from '../components/pagination/Pagination';
import EditLocalSwitch from '../components/EditLocalSwitch';
import AddLocalSwitch from '../components/AddLocalSwitch';
import Layout from '../../../common/layout';
import DeleteLocalSwitch from '../components/DeleteLocalSwitch';

function VendorViewLocalSwitch() {
  const temp = [];
  const params = useParams();
  const [refresh, setRefresh] = useState(false);
  const [dataSubmitting, setDataSubmitting] = useState(false);
  const [page, setPage] = useState();
  const [show, setShow] = useState({ isVisible: false, type: ' ' });
  const [key, setKey] = useState('');
  const [unpaginatedCarriers, setUnpaginatedCarriers] = useState([]);
  const [unpaginatedCarrierGroups, setUnpaginatedCarrierGroups] = useState([]);
  const [countries, setCountries] = useState([]);
  const [selectedItemsForBulkDelete, setSelectedItemsForBulkDelete] = useState([]);
  const [isAllCarriersSelected, setIsAllCarriersSelected] = useState(false);
  const [toastAction, setToastAction] = useState({ isVisible: false, message: '', type: '' });
  const [paginatedLocalSwitchData, setPaginatedLocalSwitchData] = useState({
    data: [],
    links: {},
    meta: {},
    isLoading: false,
  });
  const [normalizedData, setNormalizedData] = useState({
    carrier: {},
    carrierGroup: {},
  });
  const [activeFilter, setActiveFilter] = useState({
    carrierGroupId: '',
    isEnable: '',
  });
  const [selectedFilter, setSelectedFilter] = useState({
    carrierGroupId: null,
    isEnable: null,
  });

  const validate = (data) => {
    const errors = {};
    if (!data.switchName) {
      errors.switchName = 'switch name is required';
    }
    if (!data.carrierGroup) {
      errors.carrierGroup = 'select a group';
    }
    if (!data.carrierMapping) {
      errors.carrierMapping = 'carrier mapping is required';
    }
    if (!data.switchName) {
      errors.switchName = 'switch name is required';
    }
    if (!data.switchIP) {
      errors.switchIP = 'switch ip is required';
    } else if (isValidIPAddress(data.switchIP) === false) {
      errors.switchIP = 'not a valid ip';
    }
    if (!data.switchPort) {
      errors.switchPort = 'switch port is required';
    }
    if (!data.switchRegion) {
      errors.switchRegion = 'switch region is required';
    }
    return errors;
  };

  const formik = useFormik({
    initialValues: {
      switchName: '',
      carrierGroup: '',
      switchIP: '',
      switchPort: '',
      switchRegion: '',
      carrierMapping: '',
      enable: false,
    },
    validate,
    onSubmit: () => {
      if (show?.type === 'add-switch') {
        setDataSubmitting(true);
        const data = {
          type: 'telephony_vendor_local_switches',
          attributes: {
            carrier_group_id: formik?.values?.carrierGroup,
            carrier_id: params?.id,
            name: formik?.values?.switchName,
            ip: formik?.values?.switchIP,
            port: formik?.values?.switchPort,
            region: formik?.values?.switchRegion,
            is_enabled: formik?.values?.enable,
          },
        };
        CreateLocalSwitch(data)
          ?.then(() => {
            setToastAction({
              isVisible: true,
              message: 'You have successfully created the switch',
              type: 'success',
            });
            setRefresh(!refresh);
            formik.resetForm();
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
            setShow({ isVisible: false, type: '' });
            setDataSubmitting(false);
          });
      } else if (show?.type === 'edit-switch') {
        setDataSubmitting(true);
        const data = {
          type: 'telephony_vendor_local_switches',
          id: parseInt(show?.switchId, 10),
          attributes: {
            carrier_group_id: formik?.values?.carrierGroup,
            carrier_id: params?.id,
            name: formik?.values?.switchName,
            ip: formik?.values?.switchIP,
            port: formik?.values?.switchPort,
            region: formik?.values?.switchRegion,
            is_enabled: formik?.values?.enable,
          },
        };
        UpdateLocalSwitch(data)
          ?.then(() => {
            setToastAction({
              isVisible: true,
              message: 'You have successfully edited the switch',
              type: 'success',
            });
            setRefresh(!refresh);
            formik.resetForm();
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
            setShow({ isVisible: false, type: '' });
            setDataSubmitting(false);
          });
      }
    },
  });

  const handleClearFilter = () => {
    setSelectedFilter({
      carrierGroupId: null,
      isEnable: null,
    });
  };

  const handleCloseFilter = () => {
    setActiveFilter({ carrierGroupId: '', isEnable: '' });
    setSelectedFilter({
      carrierGroupId: null,
      isEnable: null,
    });
  };

  const handleApplyFilter = () => {
    setActiveFilter({
      ...activeFilter,
      carrierGroupId: selectedFilter?.carrierGroupId?.id || '',
      isEnable: selectedFilter?.isEnable?.value ?? '',
    });
  };

  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  const handleDeleteSwitch = () => {
    setDataSubmitting(true);
    DeleteSwitch(show?.switch?.switchId)
      ?.then(() => {
        setToastAction({
          isVisible: true,
          message: 'You have successfully deleted the switch',
          type: 'success',
        });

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
        setShow({ isVisible: false, type: '' });
      });
  };

  const handleBulkSelection = (selectedSwitch) => {
    const existingItem = selectedItemsForBulkDelete.find(
      (localSwitch) => localSwitch?.id === selectedSwitch?.id
    );

    if (existingItem) {
      const newArray = selectedItemsForBulkDelete.filter(
        (group) => group?.id !== selectedSwitch?.id
      );
      setSelectedItemsForBulkDelete(newArray);
    } else {
      setSelectedItemsForBulkDelete([...selectedItemsForBulkDelete, selectedSwitch]);
    }
  };

  const handleBulkDelete = () => {
    if (selectedItemsForBulkDelete?.length === 0) {
      setToastAction({
        isVisible: true,
        message: 'Please select at least one item to export.',
        type: 'failed',
      });
      setShow({ isVisible: false, type: '' });
    } else {
      setDataSubmitting(true);
      BulkDeleteSwitch(selectedItemsForBulkDelete)
        ?.then(() => {
          setToastAction({
            isVisible: true,
            message: 'You have successfully deleted the switch',
            type: 'success',
          });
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
          setShow({ isVisible: false, type: '' });
          setSelectedItemsForBulkDelete([]);
        });
    }
  };

  const handleBulkExport = (type) => {
    if (selectedItemsForBulkDelete?.length > 0) {
      CSVExportLocalSwitchSelected(selectedItemsForBulkDelete, type)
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
        })
        ?.finally(() => {
          setSelectedItemsForBulkDelete([]);
        });
    } else {
      setToastAction({
        isVisible: true,
        message: 'Please select at least one record to export.',
        type: 'failed',
      });
    }
  };

  const changeSwitchStatus = () => {
    if (show?.type === 'enable-local-switch') {
      setDataSubmitting(true);
      EnableLocalSwitch(show?.id)
        ?.then(() => {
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
        ?.finally(() => {
          setDataSubmitting(false);
          setShow({ isVisible: false, type: '' });
        });
    } else if (show?.type === 'disable-local-switch') {
      setDataSubmitting(true);
      DisableLocalSwitch(show?.id)
        ?.then(() => {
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
        ?.finally(() => {
          setDataSubmitting(false);
          setShow({ isVisible: false, type: '' });
        });
    }
  };

  useEffect(() => {
    ListAllCarrierGroups()?.then((response) => {
      setUnpaginatedCarrierGroups(response?.data);
    });

    ListAllCarriers()?.then((response) => {
      setUnpaginatedCarriers(response?.data);
    });

    GetCountries()?.then((response) => {
      setCountries(response?.data);
    });
  }, []);

  useEffect(() => {
    if (isAllCarriersSelected) {
      paginatedLocalSwitchData?.data?.map((switches) => {
        temp.push({ type: 'telephony_vendor_local_switches', id: parseInt(switches?.id, 10) });
        return null;
      });
      setSelectedItemsForBulkDelete(temp);
    } else {
      setSelectedItemsForBulkDelete([]);
    }
  }, [isAllCarriersSelected]);

  useEffect(() => {
    setPaginatedLocalSwitchData({ isLoading: true });
    ListPaginatedLocalSwitches(
      key || '',
      page,
      activeFilter?.carrierGroupId || '',
      params?.id || '',
      activeFilter?.isEnable ?? ''
    )
      ?.then((response) => {
        if (response) {
          const normalizedResponse = normalize(response) || { carrier: {}, carrierGroup: {} };
          setNormalizedData(normalizedResponse);
          setPaginatedLocalSwitchData({
            data: response?.data || [],
            links: response?.links || {},
            meta: response?.meta || {},
            isLoading: false,
          });
        }
      })
      ?.catch(() => {
        setPaginatedLocalSwitchData({
          data: [],
          links: {},
          meta: {},
          isLoading: false,
        });
      })
      ?.finally(() => {
        setPaginatedLocalSwitchData((prev) => ({ ...prev, isLoading: false }));
      });
  }, [refresh, key, page, activeFilter]);

  return (
    <Layout
      title="Gsoft admin"
      headerTitle="Gsoft admin"
      favIcon="/assets/favIcons/favicon-voice.ico"
      active="/app/comm-telephony/vendor-carriers-local-switch"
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
                      to="/comm-telephony/vendor-management#vendor-carriers"
                      className="d-block d-lg-none"
                    >
                      <img src="/assets/left-arrow-black.svg" className="me-2" alt="" />
                    </Link>{' '}
                    Vendor Management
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
                          {' '}
                          <Link to="/comm-telephony/vendor-management#vendor-carriers">
                            Carriers
                          </Link>
                          {normalizedData?.carrier &&
                          params?.id &&
                          normalizedData?.carrier[params?.id]?.attributes?.name
                            ? `(${normalizedData?.carrier[params?.id]?.attributes?.name})`
                            : ' (---) '}
                          <span className="fs-16px text-secondary">&gt;</span>{' '}
                          <span className="fw-normal">Local Switch</span>
                        </p>
                        <p className="mb-0">
                          <span className="text-primary fw-medium">
                            {paginatedLocalSwitchData?.meta?.pagination?.total}{' '}
                          </span>
                          <span className="text-secondary">Switches are available</span>
                        </p>
                      </div>
                      <div className="d-flex justify-content-between align-items-center mt-lg-2 mt-0 mt-sm-4 mb-2 row">
                        <div className="col-lg-4 col-sm-4 col-md-6 col-10 vendor-mobile-search">
                          <SearchWithBorder
                            placeholderText="Search User"
                            onChange={(e) => {
                              setKey(e.target.value);
                            }}
                            clearBtn={() => {
                              setKey('');
                            }}
                            searchTerm={key || ''}
                          />
                        </div>
                        <div className="col-lg-4 col-sm-4 col-md-2 col-2 filter-col">
                          <FilterDropdown
                            onApplyFilter={handleApplyFilter}
                            onClearFilter={handleClearFilter}
                            onCloseFilter={handleCloseFilter}
                          >
                            <FilterOption
                              label="carrier group"
                              selectedOptionName={
                                selectedFilter?.carrierGroupId?.attributes?.name || 'All'
                              }
                            >
                              {unpaginatedCarrierGroups?.map((group) => (
                                <li
                                  key={group?.id}
                                  onClick={() => {
                                    setSelectedFilter({
                                      ...selectedFilter,
                                      carrierGroupId: group,
                                    });
                                  }}
                                  className={`cursor-pointer bg-titan-water-hover color-blue-active-hover rounded ${
                                    selectedFilter?.carrierGroupId?.id === group?.id ? 'active' : ''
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
                                selectedFilter?.isEnable?.attributes?.name || 'All'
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
                                    selectedFilter?.isEnable?.id === status?.id ? 'active' : ''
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
                            className="btn bg-black fw-medium fs-14px text-white px-3 py-12px  newCarrier"
                            onClick={(e) => {
                              e.preventDefault();
                              setShow({ isVisible: true, type: 'add-switch' });
                            }}
                          >
                            Add Switch
                          </a>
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
                                <a
                                  href="#/"
                                  className="dropdown-item py-2 px-3"
                                  onClick={(e) => {
                                    e.preventDefault();
                                    handleBulkExport('csv');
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
                                    id="carrierName"
                                    checked={
                                      selectedItemsForBulkDelete?.length ===
                                      paginatedLocalSwitchData?.data?.length
                                    }
                                    onChange={(e) => {
                                      e.preventDefault();
                                    }}
                                  />
                                  <label
                                    className="text-primary mb-0"
                                    htmlFor="carrierName"
                                    onClick={() => {
                                      setIsAllCarriersSelected(!isAllCarriersSelected);
                                    }}
                                  >
                                    Switch name
                                  </label>
                                </div>
                              </th>
                              <th scope="col">Region</th>
                              <th scope="col">Carrier IP</th>
                              <th scope="col">Switch Port</th>
                              <th scope="col">Created on</th>
                              <th scope="col">Enable</th>
                              <th scope="col" />
                            </tr>
                          </thead>
                          <tbody>
                            {paginatedLocalSwitchData?.data &&
                              paginatedLocalSwitchData?.data?.length > 0 &&
                              paginatedLocalSwitchData?.data?.map((localSwitch, index) => (
                                <CarrierLocalSwitch
                                  key={index}
                                  switchId={localSwitch?.id}
                                  carrierGroupId={localSwitch?.attributes?.carrier_group_id}
                                  carrierId={localSwitch?.attributes?.carrier_id}
                                  switchName={localSwitch?.attributes?.name}
                                  region={localSwitch?.attributes?.region}
                                  switchIp={localSwitch?.attributes?.ip}
                                  switchPort={localSwitch?.attributes?.port}
                                  switchMapping="---"
                                  enable={localSwitch?.attributes?.is_enabled}
                                  createdOn={moment(localSwitch?.attributes?.created_at)?.format(
                                    'DD/MM/YYYY hh.mm A'
                                  )}
                                  setShow={setShow}
                                  formik={formik}
                                  handleBulkSelection={handleBulkSelection}
                                  selectedItemsForBulkDelete={selectedItemsForBulkDelete}
                                />
                              ))}
                          </tbody>
                        </table>
                        {paginatedLocalSwitchData?.isLoading && (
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
                        {paginatedLocalSwitchData?.data?.length === 0 && <NoMatchingRecords />}
                      </div>
                      {paginatedLocalSwitchData?.meta?.pagination &&
                        paginatedLocalSwitchData?.data?.length > 0 && (
                          <Pagination
                            handlePagination={handlePaginationFunction}
                            count={paginatedLocalSwitchData?.meta?.pagination?.count}
                            currentPage={paginatedLocalSwitchData?.meta?.pagination?.current_page}
                            perPage={paginatedLocalSwitchData?.meta?.pagination?.per_page}
                            totalPages={paginatedLocalSwitchData?.meta?.pagination?.total_pages}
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

      <AddLocalSwitch
        show={show?.isVisible && show?.type === 'add-switch'}
        carrierName={normalizedData?.carrier?.[params?.id]?.attributes?.name || ''}
        formik={formik}
        unpaginatedCarriers={unpaginatedCarriers}
        unpaginatedCarrierGroups={unpaginatedCarrierGroups}
        countries={countries}
        dataSubmitting={dataSubmitting}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
      />

      <EditLocalSwitch
        show={show?.isVisible && show?.type === 'edit-switch'}
        formik={formik}
        unpaginatedCarriers={unpaginatedCarriers}
        unpaginatedCarrierGroups={unpaginatedCarrierGroups}
        countries={countries}
        dataSubmitting={dataSubmitting}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
      />

      <DeleteLocalSwitch
        show={show?.isVisible && show?.type === 'delete-switch'}
        actionKey={handleDeleteSwitch}
        switchName={show?.switch?.name}
        loading={dataSubmitting}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
      />

      {/* <Delete
        heading="Delete Switch"
        part1="This action will Delete the switch"
        part2={show?.switch?.name}
        tail=" from the list ."
        show={show?.isVisible && show?.type === 'delete-switch'}
        loading={dataSubmitting}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        deleteSwitch={handleDeleteSwitch}
      /> */}

      <CommonModal
        isVisible={show?.isVisible && show?.type === 'bulk-delete-switch'}
        title="Delete Switch"
        actionType="Delete "
        text="the selected switch."
        label="To confirm this action please type “Delete”"
        btnLabel="Delete"
        actionKey="Delete"
        handleAction={handleBulkDelete}
        isProcessing={dataSubmitting}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
      />

      <CommonModal
        isVisible={
          show?.isVisible &&
          (show?.type === 'enable-local-switch' || show?.type === 'disable-local-switch')
        }
        title={
          show?.type === 'enable-local-switch' ? ' Enable Local Switch' : ' Disable Local Switch'
        }
        actionType={show?.key}
        text=" the Local switch."
        label={`To confirm this action please type “${show?.key}”`}
        btnLabel={show?.key}
        actionKey={show?.key}
        handleAction={changeSwitchStatus}
        isProcessing={dataSubmitting}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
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

export default VendorViewLocalSwitch;
