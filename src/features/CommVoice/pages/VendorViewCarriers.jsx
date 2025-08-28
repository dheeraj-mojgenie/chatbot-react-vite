/* eslint-disable indent */
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { Link } from 'react-router-dom';
import { useFormik } from 'formik';
import {
  ExportCarriers,
  GetCarrierGroup,
  ListAllCarrierGroups,
  VendorCarriersDisable,
  VendorCarriersEnable,
} from '../../../common/api-collection/Telephony/VendorCarrierGroups';
import {
  AddExistingCarriersToGroup,
  CreateCarrier,
  DeleteCarrier,
  ListAllCarriers,
  ListCountries,
  ListPaginatedCarriers,
  UpdateCarrier,
} from '../../../common/api-collection/Telephony/VendorCarriers';
import { ListAllBatches } from '../../../common/api-collection/Telephony/Batches';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';
import FilterDropdown from '../../../common/components/common/FilterDropdown';
import AddExistingCarrierGroup from '../components/AddExistingCarrierGroup';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';
import VendorViewCarrierUsage from '../components/VendorViewCarrierUsage';
import FilterOption from '../../../common/components/common/FilterOption';
import ToastSuccess from '../../../common/components/toast/ToastSucess';
import CommonModal from '../../../common/components/modals/CommonModal';
import ToastError from '../../../common/components/toast/ToastError';
import ManageLocalSwitches from '../components/ManageLocalSwitches';
import SidebarMenuList from '../components/common/SidebarMenuList';
import { isValidIPAddress } from '../../../common/helpers/utils';
import CarrierGroupList from '../components/CarrierGroupList';
import Pagination from '../components/pagination/Pagination';
import Layout from '../../../common/layout';
import VendorViewCarriersManager from '../components/modals/VendorViewCarriersManager';
import EditCarrier from '../components/EditCarrierMrc';
import DeleteVendorViewCarrier from '../components/DeleteVendorViewCarrier';
import AddLocalSwitch from '../components/AddLocalSwitch';
import { CreateLocalSwitch } from '../../../common/api-collection/Telephony/LocalSwitches';

function VendorViewCarriers() {
  const params = useParams();
  const temp = [];
  const [page, setPage] = useState();
  const [searchTerm, setSearchTerm] = useState('');
  const [show, setShow] = useState({ isVisible: false, type: ' ' });
  const [carriersselected, setCarriersselected] = useState([]);
  const [dataSubmitting, setDataSubmitting] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const [allCarrierGroups, setAllCarrierGroups] = useState([]);
  const [unPaginatedCarriersList, setUnPaginatedCarriersList] = useState([]);
  const [countries, setCountries] = useState();
  const [carrierGroupName, setCarrierGroupName] = useState('');
  const [isAllCarrierGroupsSelected, setIsAllCarrierGroupsSelected] = useState(false);
  const [selectedForBulkItems, setSelectedForBulkItems] = useState([]);
  const [unpaginatedBatchList, setUnpaginatedBatchList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [toastAction, setToastAction] = useState({ isVisible: false, message: '', type: '' });
  const [paginatedCarriersData, setPaginatedCarriersData] = useState({
    data: {},
    links: {},
    meta: {},
    included: {},
    isLoading: false,
  });
  const [selectedFilter, setSelectedFilter] = useState({
    region: null,
    isEnable: null,
  });
  const [activeFilter, setActiveFilter] = useState({
    region: '',
    isEnable: '',
  });

  const validate = (data) => {
    const errors = {};
    if (show?.type !== 'add-switch') {
      if (!data.carrierName) {
        errors.carrierName = 'Carrier name is required';
      }
      if (!data.carrierRegion) {
        errors.carrierRegion = 'Carrier region is required';
      }
      if (!data.carrierIp) {
        errors.carrierIp = 'carrier ip is required';
      } else if (isValidIPAddress(data.carrierIp) === false) {
        errors.carrierIp = 'not a valid ip';
      }
      if (!data.carrierPort) {
        errors.carrierPort = 'Invalid port';
      }

      if (!data.carrierGroup || data.carrierGroup === '') {
        errors.carrierGroup = 'Carrier group is required';
      }
      if (data.isCarrierCredentialsActive) {
        if (!data.username?.trim()) {
          errors.username = 'username is required';
        }
        if (!data.password?.trim()) {
          errors.password = 'password is required';
        }
      }
    }

    if (show?.type === 'add-switch') {
      if (!data.switchName) {
        errors.switchName = 'switch name is required';
      }
      if (!data.carrierMapping) {
        errors.carrierMapping = 'select a carrier';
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
    }

    return errors;
  };

  const formik = useFormik({
    initialValues: {
      carrierName: '',
      carrierRegion: '',
      carrierGroup: params?.id,
      batch: [],
      carrierIp: '',
      carrierPort: '',
      isCarrierCredentialsActive: false,
      username: '',
      password: '',
      enable: false,

      switchName: '',
      carrierMapping: '',
      switchIP: '',
      switchPort: '',
      switchRegion: '',
    },
    validate,
    onSubmit: () => {
      if (show?.type === 'add-switch') {
        setDataSubmitting(true);
        const data = {
          type: 'telephony_vendor_local_switches',
          attributes: {
            carrier_group_id: formik?.values?.carrierGroup,
            carrier_id: formik?.values?.carrierMapping,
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
            formik.resetForm();
          });
      }
      if (show?.type === 'new-carrier-modal') {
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
            ...(formik.values?.batch?.length > 0 && { batch_ids: { data: formik.values?.batch } }),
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
            port: formik.values.carrierPort,
            is_authentication_required: formik.values.isCarrierCredentialsActive,
            username: formik.values.username,
            password: formik.values.password,
            is_enabled: formik.values.enable,
            batch_ids: {
              data: formik.values?.batch,
            },
          },
        };

        UpdateCarrier(data, show?.carrierId)
          ?.then(() => {
            setToastAction({
              isVisible: true,
              message: 'Carrier created : You have successfully created carrier',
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

  const handleApplyFilter = () => {
    setActiveFilter({
      ...activeFilter,
      region: selectedFilter?.region?.attributes?.name,
      isEnable: selectedFilter?.isEnable?.value,
    });
  };

  const handleClearFilter = () => {
    setSelectedFilter({
      region: null,
      isEnable: null,
    });
  };

  const handleCloseFilter = () => {
    setActiveFilter({ region: '', isEnable: '' });
    setSelectedFilter({
      region: null,
      isEnable: null,
    });
  };

  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  const handleAddExistingCarriers = () => {
    setDataSubmitting(true);
    AddExistingCarriersToGroup(params?.id, carriersselected)
      .then(() => {
        setShow({ isVisible: false, type: '' });
        setToastAction({
          isVisible: true,
          message: 'You have successfully Added Carriers to group ',
          type: 'success',
        });
        setRefresh(!refresh);
      })
      .catch((error) => {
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
      });
  };

  const handleDeleteCarrier = () => {
    setIsLoading(true);
    DeleteCarrier(show?.carrier?.id)
      .then(() => {
        setToastAction({
          isVisible: true,
          message: 'You have successfully deleted the carrier',
          type: 'success',
        });
        setShow({ isVisible: false, type: '' });
        setRefresh(!refresh);
      })
      .catch((error) => {
        setToastAction({
          isVisible: true,
          type: 'failed',
          message: error?.response?.data?.error?.message
            ? error?.response?.data?.error?.message
            : 'Something went wrong!',
          statusCode: error?.response.status,
        });
      })
      .finally(() => {
        setIsLoading(false);
        setShow({ isVisible: false, type: '' });
      });
  };

  const handleBulkSelection = (selectedGroup) => {
    const existingItem = selectedForBulkItems?.find((group) => group?.id === selectedGroup?.id);
    if (existingItem) {
      const newArray = selectedForBulkItems?.filter((group) => group?.id !== selectedGroup?.id);
      setSelectedForBulkItems(newArray);
    } else {
      setSelectedForBulkItems([...selectedForBulkItems, selectedGroup]);
    }
  };

  const handleBulkExport = (data, type) => {
    if (selectedForBulkItems?.length > 0) {
      ExportCarriers(data, type)
        .then((res) => {
          const blob = new Blob([res], { type: 'text/csv' });
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'LocalSwitch.csv';
          a.click();
          window.URL.revokeObjectURL(url);
          setToastAction({
            isVisible: true,
            message: 'You have successfully bulkExport carriers',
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
          setIsAllCarrierGroupsSelected(false);
        });
    } else {
      setToastAction({
        isVisible: true,
        message: 'Please select at least one record to export.',
        type: 'failed',
      });
    }
  };

  const handleChangePlanStatus = () => {
    if (show?.type === 'enable-carrier-group') {
      setIsLoading(true);
      VendorCarriersEnable(show?.id)
        ?.then(() => {
          setRefresh(!refresh);
          setToastAction({
            isVisible: true,
            message: 'You have successfully Carriers enabled',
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
    } else if (show?.type === 'disable-carrier-group') {
      setIsLoading(true);
      VendorCarriersDisable(show?.id)
        .then(() => {
          setRefresh(!refresh);
          setToastAction({
            isVisible: true,
            message: 'You have successfully Carriers disabled',
            type: 'success',
          });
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
              message: error?.response?.data?.error?.message
                ? error?.response?.data?.error?.message
                : 'Something went wrong.',
              type: 'failed',
            });
          }
        })
        .finally(() => {
          setIsLoading(false);
          setShow({ isVisible: false, type: '' });
        });
    }
  };

  function filterUsageAmounts(idData) {
    const usageAmountIds = idData
      .filter((item) => item?.type === 'usage_amount')
      .map((item) => item.id);
    const filteredUsageAmounts = paginatedCarriersData?.included?.filter(
      (item) => item?.type === 'usage_amount' && usageAmountIds?.includes(item.id)
    );
    return filteredUsageAmounts;
  }

  const filterIncludedData = (type, data, ids) => {
    if (!data?.length || !ids?.length) return [];
    const idSet = new Set(ids.map((sw) => sw.id));
    return data.filter((item) => item.type === type && idSet.has(item.id));
  };

  useEffect(() => {
    if (params?.id) {
      setPaginatedCarriersData({
        isLoading: true,
      });
      ListPaginatedCarriers(
        searchTerm,
        page,
        activeFilter?.region,
        activeFilter?.isEnable,
        params?.id
      )?.then((response) => {
        setPaginatedCarriersData({
          data: response?.data,
          links: response?.links,
          meta: response?.meta,
          isLoading: false,
          included: response?.included,
        });
      });
    }
  }, [searchTerm, page, params?.id, refresh, activeFilter?.region, activeFilter?.isEnable]);

  useEffect(() => {
    ListAllCarrierGroups()?.then((response) => {
      setAllCarrierGroups(response?.data);
    });
  }, [page, searchTerm]);

  useEffect(() => {
    if (params?.id) {
      ListCountries().then((response) => {
        if (response?.data) {
          setCountries(response?.data);
        }
      });
      ListAllCarriers().then((response) => {
        if (response?.data) {
          setUnPaginatedCarriersList(response?.data);
          const data = response?.data?.filter(
            (item) => parseInt(item.attributes.carrier_group_id, 10) === parseInt(params?.id, 10)
          );
          setCarriersselected(data);
        }
      });
      GetCarrierGroup(params?.id)?.then((response) => {
        setCarrierGroupName(response?.data?.attributes?.name);
      });
    }
  }, [params?.id]);

  useEffect(() => {
    ListAllBatches()?.then((response) => {
      setUnpaginatedBatchList(response?.data);
    });
  }, []);

  useEffect(() => {
    if (isAllCarrierGroupsSelected === true) {
      paginatedCarriersData?.data?.map((batch) => {
        temp.push({ type: 'telephony_vendor_carrier_groups', id: parseInt(batch?.id, 10) });
        return null;
      });
      setSelectedForBulkItems(temp);
    } else {
      setSelectedForBulkItems([]);
    }
  }, [isAllCarrierGroupsSelected]);

  return (
    <>
      <Layout
        title="Gsoft admin"
        headerTitle="Gsoft admin"
        favIcon="/assets/favIcons/favicon-voice.ico"
        sideNavIcon="/assets/comm-voice-logo.svg"
        active="/app/comm-telephony/vendor-management"
      >
        <div className="wrapper">
          <div className="bg-gray-bright w-100">
            <div className="gap-3 p-16px p-md-18px mt-66px ms-md-0 ms-lg-65px h-fit">
              <div className="bg-white shadow-1 rounded pt-20px pb-20px ps-20px pe-20px scrollbox-content h-100 roles-mobile-padding">
                <div className="d-flex gap-2 left-mob vendor-left-mob mb-0 mb-lg-4 mb-sm-4 mb-md-4 mb-xl-4 align-items-center">
                  <div className="bg-dark-gray-color left-widget d-none d-lg-block">
                    <Link
                      to="/comm-telephony/vendor-management#vendor-plans-and-packges"
                      className="d-flex justify-content-center"
                    >
                      <img src="/assets/leftback.svg" alt="" />
                    </Link>
                  </div>
                  <div className="roles-top">
                    <h5 className="fs-16px fw-500 d-flex gap-2 mb-0">
                      <Link
                        to="/comm-telephony/vendor-management#vendor-plans-and-packges"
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
                    <SidebarMenuList activeId={0} />
                    <div className="col-lg-9 col-sm-12">
                      <div className="scroll-custom scroll-carrier carrier-pad">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                          <h5 className="mb-0 fs-14px">
                            <Link to="/comm-telephony/vendor-management#vendor-plans-and-packges">
                              Carrier Group
                            </Link>
                            &nbsp;({carrierGroupName || '---'})&nbsp;
                            <span className="fs-16px text-secondary">&gt;</span>{' '}
                            <span className="text-secondary">Carriers</span>
                          </h5>
                          <p className="mb-0 fs-13px">
                            <b>{paginatedCarriersData?.meta?.pagination?.total}</b> Carriers
                            available
                          </p>
                        </div>
                        <div className="d-flex justify-content-between align-items-center mt-lg-2 mt-0 mt-sm-4 mb-2 row">
                          <div className="col-lg-4 col-sm-4 col-md-6 col-10 vendor-mobile-search">
                            <SearchWithBorder
                              placeholderText="Search carrier"
                              searchTerm={searchTerm}
                              id="search-carrier-group"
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
                                label="Region"
                                selectedOptionName={
                                  selectedFilter?.region
                                    ? selectedFilter?.region?.attributes?.name.toLowerCase()
                                    : 'select'
                                }
                              >
                                {countries?.map((item, index) => (
                                  <li
                                    key={index}
                                    onClick={() => {
                                      setSelectedFilter({
                                        ...selectedFilter,
                                        region: item || '',
                                      });
                                    }}
                                    className={`cursor-pointer bg-titan-water-hover color-blue-active-hover rounded ${
                                      selectedFilter?.region &&
                                      selectedFilter?.region?.id === item?.id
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
                                ]?.map((status, index) => (
                                  <li
                                    key={index}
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
                          <div className="col-lg-4 col-sm-4 col-12 mt-4 mt-sm-0 text-end d-flex align-items-center justify-content-start justify-content-sm-end  gap-2">
                            <a
                              href="#/"
                              className="btn bg-black fw-medium fs-14px text-white px-3 py-12px  newCarrier"
                              data-bs-toggle="dropdown"
                              aria-expanded="false"
                              onClick={(e) => {
                                e.preventDefault();
                              }}
                            >
                              Add Carrier
                            </a>
                            <div className="dropdown">
                              <ul className="dropdown-menu dropdown-menu-group p-1">
                                <li>
                                  <a
                                    href="#/"
                                    className="dropdown-item py-2 px-3"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      setShow({
                                        isVisible: true,
                                        type: 'add-existing-carriers-modal',
                                      });
                                    }}
                                  >
                                    Add existing carriers
                                  </a>
                                </li>
                                <li>
                                  <a
                                    href="#/"
                                    className="dropdown-item py-2 px-3"
                                    onClick={(e) => {
                                      e.preventDefault();
                                      setShow({ isVisible: true, type: 'new-carrier-modal' });
                                    }}
                                  >
                                    Add a new carrier
                                  </a>
                                </li>
                              </ul>
                            </div>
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
                                      handleBulkExport(selectedForBulkItems, 'csv');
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
                                      onChange={() => {}}
                                      onClick={() => {
                                        setIsAllCarrierGroupsSelected(!isAllCarrierGroupsSelected);
                                      }}
                                      checked={
                                        selectedForBulkItems?.length ===
                                        paginatedCarriersData?.data?.length
                                      }
                                      disabled={paginatedCarriersData?.data?.length === 0}
                                    />
                                    <label className="text-primary mb-0" htmlFor="carrierName">
                                      Carrier name
                                    </label>
                                  </div>
                                </th>
                                <th scope="col">Region</th>
                                <th scope="col">Carrier IP</th>
                                <th scope="col">Port</th>
                                <th scope="col">Local switch</th>
                                <th scope="col">Batch</th>
                                <th scope="col">Usage</th>
                                <th scope="col">Enable</th>
                                <th scope="col" />
                              </tr>
                            </thead>
                            <tbody>
                              {paginatedCarriersData?.data?.length > 0 &&
                                paginatedCarriersData?.data?.map((carrier, index) => (
                                  <CarrierGroupList
                                    key={index}
                                    carrierId={carrier?.id}
                                    carrierGroup={{
                                      name: carrier?.attributes?.name,
                                      id: carrier?.attributes?.carrier_group_id,
                                    }}
                                    region={carrier?.attributes?.region}
                                    carriersIp={carrier?.attributes?.ip}
                                    carriersPort={carrier?.attributes?.port}
                                    localSwitch={filterIncludedData(
                                      'switches',
                                      paginatedCarriersData?.included,
                                      carrier?.relationships?.switches?.data
                                    )}
                                    localSwitchCount={carrier?.attributes?.switches_count}
                                    usage={carrier?.attributes?.usage_amount}
                                    enabled={carrier?.attributes?.is_enabled}
                                    handleBulkSelection={handleBulkSelection}
                                    setShow={setShow}
                                    formik={formik}
                                    batchCount={carrier?.attributes?.batches_count}
                                    selectBatchIds={carrier?.relationships?.batches?.data}
                                    batch={filterIncludedData(
                                      'batches',
                                      paginatedCarriersData?.included,
                                      carrier?.relationships?.batches?.data
                                    )}
                                    batchIds={carrier?.relationships?.batches?.data}
                                    isAuthRequired={carrier?.attributes?.is_authentication_required}
                                    CarrierCredentials={{
                                      username: carrier?.attributes?.username,
                                      password: carrier?.attributes?.password,
                                      enable: carrier?.attributes?.is_enabled,
                                    }}
                                    selectedForBulkItems={selectedForBulkItems}
                                    carrier={carrier}
                                    usageHistory={filterUsageAmounts(
                                      carrier?.relationships.usageAmount?.data
                                    )}
                                  />
                                ))}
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
                              }}
                            >
                              <SpinningLoader />
                            </div>
                          )}
                          {paginatedCarriersData?.data?.length === 0 && <NoMatchingRecords />}
                        </div>
                        {paginatedCarriersData?.meta?.pagination &&
                          paginatedCarriersData?.data?.length > 0 && (
                            <Pagination
                              handlePagination={handlePaginationFunction}
                              count={paginatedCarriersData?.meta?.pagination?.count}
                              currentPage={paginatedCarriersData?.meta?.pagination?.current_page}
                              perPage={paginatedCarriersData?.meta?.pagination?.per_page}
                              totalPages={paginatedCarriersData?.meta?.pagination?.total_pages}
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
      </Layout>

      <VendorViewCarriersManager
        show={show?.isVisible && show?.type === 'new-carrier-modal'}
        type={show?.type === 'edit-carrier' ? 'Edit' : 'Add'}
        carrierName={carrierGroupName}
        allCarrierGroups={allCarrierGroups}
        batchList={unpaginatedBatchList}
        countries={countries}
        isLoading={dataSubmitting}
        formik={formik}
        setShow={setShow}
      />

      <EditCarrier
        show={show?.isVisible && show?.type === 'edit-carrier'}
        allCarrierGroups={allCarrierGroups}
        batchList={unpaginatedBatchList}
        countries={countries}
        isLoading={dataSubmitting}
        formik={formik}
        setShow={setShow}
      />

      <AddExistingCarrierGroup
        show={show?.isVisible && show?.type === 'add-existing-carriers-modal'}
        groupName={carrierGroupName}
        carriersList={unPaginatedCarriersList}
        selectedCarriers={carriersselected}
        setSelectedCarriers={setCarriersselected}
        actionKey={handleAddExistingCarriers}
        isLoading={dataSubmitting}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
      />

      <DeleteVendorViewCarrier
        show={show?.isVisible && show?.type === 'delete-carrier'}
        name={show?.carrier?.name}
        actionKey={handleDeleteCarrier}
        loading={isLoading}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
      />

      <CommonModal
        isVisible={
          show?.isVisible &&
          (show?.type === 'enable-carrier-group' || show?.type === 'disable-carrier-group')
        }
        title={
          show?.type === 'enable-carrier-group' ? ' Enable Carrier Group' : ' Disable Carrier Group'
        }
        actionType={show?.key}
        text=" rate sheet."
        label={`To confirm this action please type “${show?.key}”`}
        btnLabel={show?.key}
        actionKey={show?.key}
        isProcessing={isLoading}
        handleAction={handleChangePlanStatus}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
      />

      <VendorViewCarrierUsage
        show={show?.isVisible && show?.type === 'view-usages'}
        CarrierUsage={show?.CarrierUsage}
        onClose={() => setShow({ isVisible: false, type: '' })}
      />

      <ManageLocalSwitches
        show={show?.isVisible && show?.type === 'manage-local-switches'}
        formik={formik}
        setShow={setShow}
        carrierName={show?.name}
        localSwitch={show?.localSwitch}
        groupId={params?.id}
        carrierId={show?.carrierId}
        onClose={() => setShow({ isVisible: false, type: '' })}
      />

      <AddLocalSwitch
        show={show?.isVisible && show?.type === 'add-switch'}
        dataSubmitting={dataSubmitting}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        unpaginatedCarriers={unPaginatedCarriersList}
        unpaginatedCarrierGroups={allCarrierGroups}
        countries={countries}
        formik={formik}
        isCarrierThroughAdding
      />

      {toastAction.type === 'success' ? (
        <ToastSuccess
          id="RenameWidgetMsg1"
          onClose={() => {
            setToastAction({ isVisible: false, message: '' });
          }}
          showToast={toastAction?.isVisible}
        >
          <span>{toastAction?.message}</span>
        </ToastSuccess>
      ) : (
        <ToastError
          id="RenameWidgetMsg2"
          onClose={() => {
            setToastAction({ isVisible: false, message: '' });
          }}
          showToast={toastAction?.isVisible}
          isSuccess={false}
        >
          {toastAction?.statusCode === 500 ? 'something went wrong!' : toastAction?.message}
        </ToastError>
      )}
    </>
  );
}

export default VendorViewCarriers;
