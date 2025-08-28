import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useFormik } from 'formik';
import moment from 'moment';
import {
  ExportCarriers,
  GetCarrierGroup,
  ListAllCarrierGroups,
} from '../../../common/api-collection/Telephony/VendorCarrierGroups';
import {
  BulkDeleteCarriers,
  CreateCarrier,
  DeleteCarrier,
  ListPaginatedCarriers,
  UpdateCarrier,
} from '../../../common/api-collection/Telephony/VendorCarriers';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';
import { ListCountries } from '../../../common/api-collection/AgentManagemant';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';
import ToastSuccess from '../../../common/components/toast/ToastSucess';
import CommonModal from '../../../common/components/modals/CommonModal';
import ToastError from '../../../common/components/toast/ToastError';
import SidebarMenuList from '../components/common/SidebarMenuList';
import { isValidIPAddress } from '../../../common/helpers/utils';
import Pagination from '../components/pagination/Pagination';
import CarrierMRCList from '../components/CarrierMRCList';
import Layout from '../../../common/layout';
import Delete from '../components/Delete';
import FilterDropdown from '../../../common/components/common/FilterDropdown';
import FilterOption from '../../../common/components/common/FilterOption';
import EditCarrierMrc from '../components/EditCarrierMrc';
import useStore from '../store/store';

function VendorCarrierMRC() {
  const temp = [];
  const params = useParams();
  const { vendorCarrierGroupSection } = useStore();
  const [page, setPage] = useState();
  const [searchTerm, setSearchTerm] = useState('');
  const [show, setShow] = useState({ isVisible: false, type: ' ' });
  const [carrierGroupDetails, setCarrierGroupDetails] = useState();
  const [selectedItemsForBulkAction, setSelectedItemsForBulkAction] = useState([]);
  const [isAllCarriersSelected, setIsAllCarriersSelected] = useState(false);
  const [allCarrierGroups, setAllCarrierGroups] = useState([]);
  const [dataSubmitting, setDataSubmitting] = useState(false);
  const [countries, setCountries] = useState();
  const [toastAction, setToastAction] = useState({ isVisible: false, message: '', type: '' });
  const [refresh, setRefresh] = useState(false);
  const [allAvilableCarriers, setAllAvilableCarriers] = useState([]);
  const [paginatedCarrierssData, setPaginatedCarriersData] = useState({
    data: {},
    links: {},
    meta: {},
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
    if (!data.carrierName) {
      errors.carrierName = 'Carrier name is required';
    }
    if (!data.carrierRegion) {
      errors.carrierRegion = 'Carrier region is required';
    }
    if (!data.carrierGroup || data.carrierGroup === '') {
      errors.carrierGroup = 'Carrier group is required';
    }
    if (!data.carrierIp) {
      errors.carrierIp = 'carrier ip is required';
    } else if (isValidIPAddress(data.carrierIp) === false) {
      errors.carrierIp = 'not a valid ip';
    }
    if (!data.carrierPort) {
      errors.carrierPort = 'Invalid port';
    }
    if (data.isCarrierCredentialsActive) {
      if (!data.userName.trim()) {
        errors.userName = 'username is required';
      }
      if (!data.password.trim()) {
        errors.password = 'password is required';
      }
    }
    return errors;
  };

  const formik = useFormik({
    initialValues: {
      carrierName: '',
      carrierRegion: '',
      carrierGroup: params?.id,
      batch: '',
      carrierIp: '',
      carrierPort: '',
      isCarrierCredentialsActive: false,
      userName: '',
      password: '',
      enable: false,
    },
    validate,
    onSubmit: () => {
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
            username: formik.values.userName,
            password: formik.values.password,
            is_enabled: formik.values.enable,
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
          },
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

  const handleDeleteCarrier = () => {
    setDataSubmitting(true);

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

  const handleBulkSelection = (selectedCarrier) => {
    const existingItem = selectedItemsForBulkAction.find(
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

  const handleBulkDeleteCarriers = () => {
    if (selectedItemsForBulkAction?.length === 0) {
      setToastAction({
        isVisible: true,
        type: 'failed',
        message: 'Please select at least one record to export.',
      });
      setShow({ isVisible: false, type: '' });
    } else {
      setDataSubmitting(true);
      BulkDeleteCarriers(selectedItemsForBulkAction)
        ?.then(() => {
          setToastAction({
            isVisible: true,
            message: "You have successfully deleted carrier's",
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
              message: error?.response?.data?.error?.message
                ? error?.response?.data?.error?.message
                : 'Something went wrong!',
            });
          }
        })
        .finally(() => {
          setDataSubmitting(false);
          setShow({ isVisible: false, type: '' });
          setSelectedItemsForBulkAction([]);
          setIsAllCarriersSelected(false);
        });
    }
  };

  const handleBulkExport = (type = 'csv') => {
    if (selectedItemsForBulkAction?.length > 0) {
      ExportCarriers(selectedItemsForBulkAction, type)
        .then((res) => {
          const blob = new Blob([res], { type: 'text/csv' });
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'carriers.csv';
          a.click();
          window.URL.revokeObjectURL(url);
          setToastAction({
            isVisible: true,
            message: 'You have successfully bulkExport',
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
              message: error?.response?.data?.message
                ? error?.response?.data?.message
                : 'Something went wrong!',
            });
          }
        })
        ?.finally(() => {
          setSelectedItemsForBulkAction([]);
          setIsAllCarriersSelected(false);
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
    setPaginatedCarriersData({
      isLoading: true,
    });

    ListPaginatedCarriers(
      searchTerm,
      page,
      activeFilter?.region,
      activeFilter?.isEnable,
      params?.groupId
    )?.then((response) => {
      setPaginatedCarriersData({
        data: response?.data,
        links: response?.links,
        meta: response?.meta,
        isLoading: false,
      });
      response?.data?.map((carrier) => {
        temp.push({ id: parseInt(carrier?.id, 10), type: 'telephony_vendor_carriers' });
        return null;
      });
      setAllAvilableCarriers(temp);
    });
  }, [page, searchTerm, refresh, activeFilter?.region, activeFilter?.isEnable]);

  useEffect(() => {
    GetCarrierGroup(params?.groupId)?.then((response) => {
      setCarrierGroupDetails(response?.data);
    });
    ListAllCarrierGroups()?.then((response) => {
      setAllCarrierGroups(response?.data);
    });

    ListCountries().then((response) => {
      if (response?.data) {
        setCountries(response?.data);
      }
    });
  }, []);

  useEffect(() => {
    if (isAllCarriersSelected) {
      setSelectedItemsForBulkAction(allAvilableCarriers);
    } else {
      setSelectedItemsForBulkAction([]);
    }
  }, [isAllCarriersSelected]);

  return (
    <Layout
      title="Gsoft admin"
      headerTitle="Gsoft admin"
      favIcon="/assets/favIcons/favicon-voice.ico"
      sideNavIcon="/assets/sidenav/comm-voice-logo.svg"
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
                          {` (${carrierGroupDetails?.attributes?.name}) `}
                          <span className="fs-16px text-secondary">&gt;</span> MRC Details
                        </h5>
                        <p className="mb-0 fs-13px">
                          <b>{paginatedCarrierssData?.data?.length}</b> Records available
                        </p>
                      </div>
                      <div className="d-flex justify-content-between align-items-center mt-lg-2 mt-0 mt-sm-4 mb-2 row px-1">
                        <div className="col-xl-4 col-lg-4 col-sm-4 col-md-4 col-10">
                          <SearchWithBorder
                            placeholderText="Search Group"
                            searchTerm={searchTerm}
                            onChange={(e) => {
                              setSearchTerm(e?.target?.value);
                            }}
                            clearBtn={() => {
                              setSearchTerm('');
                            }}
                          />
                        </div>
                        <div className="col-xl-2 col-lg-2 col-sm-3 col-2 col-md-2 filter-col">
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

                        <div className="col-xl-5 col-lg-5 col-sm-4 col-10 col-md-5 ">
                          <h5 className="fs-md-13px bg-chat-blue p-3 rounded px-2 justify-content-center d-flex mt-sm-0 mb-lg-0 mt-4 fs-10px">
                            Total MRC/MRC(Inc) - {vendorCarrierGroupSection?.totalmrc}
                          </h5>
                        </div>
                        <div className="col-xl-1 col-lg-1 col-sm-1 col-md-1 col-2 mt-3 mt-sm-0 text-end d-flex align-items-center justify-content-start justify-content-sm-end justify-content-lg-end">
                          <div className="dropdown">
                            <a
                              href="#/"
                              className="hor-dots ms-0"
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
                                    handleBulkExport();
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
                      <div className="table-responsive vendor-plans-table">
                        <table className="table table-width-mobile">
                          <thead>
                            <tr>
                              <th scope="col">
                                <div className="check-box">
                                  <input
                                    type="checkbox"
                                    id="groupId"
                                    checked={isAllCarriersSelected}
                                    onChange={() => {}}
                                  />
                                  <label
                                    className="text-primary mb-0"
                                    htmlFor="groupId"
                                    onClick={() => {
                                      setIsAllCarriersSelected(!isAllCarriersSelected);
                                    }}
                                  >
                                    Carrier
                                  </label>
                                </div>
                              </th>
                              <th scope="col">Batch MRC</th>
                              <th scope="col">Batch MRC(Inc)</th>
                              <th scope="col">Last Updated</th>
                            </tr>
                          </thead>
                          <tbody>
                            {paginatedCarrierssData?.data?.length > 0 &&
                              paginatedCarrierssData?.data?.map((data) => (
                                <CarrierMRCList
                                  groupId={data?.attributes?.carrier_group_id}
                                  carrier={data?.attributes?.name}
                                  batchMRC={data?.attributes?.total_mrc}
                                  batchMRCInc={data?.attributes?.total_mrc_included}
                                  createdDate={moment(data?.attributes?.updated_at)?.format(
                                    'DD/MM/YYYY hh:mm A'
                                  )}
                                  formik={formik}
                                  setShow={setShow}
                                  carrierData={data}
                                  handleBulkSelection={handleBulkSelection}
                                  selectedItemsForBulkAction={selectedItemsForBulkAction}
                                />
                              ))}
                          </tbody>
                        </table>
                        {paginatedCarrierssData?.isLoading && (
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
                        {paginatedCarrierssData?.data?.length === 0 && <NoMatchingRecords />}
                      </div>
                      {paginatedCarrierssData?.meta?.pagination?.total > 0 && (
                        <Pagination
                          handlePagination={handlePaginationFunction}
                          count={paginatedCarrierssData?.meta?.pagination?.count}
                          currentPage={paginatedCarrierssData?.meta?.pagination?.current_page}
                          perPage={paginatedCarrierssData?.meta?.pagination?.per_page}
                          totalPages={paginatedCarrierssData?.meta?.pagination?.total_pages}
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

      <EditCarrierMrc
        show={show?.isVisible && show?.type === 'edit-carrier'}
        formik={formik}
        allCarrierGroups={allCarrierGroups}
        isLoading={dataSubmitting}
        setShow={setShow}
      />

      <Delete
        show={show?.isVisible && show?.type === 'delete-carrier'}
        heading="Delete Carrier"
        part1="This action will Delete the carrier"
        part2={show?.carrier?.name}
        tail=" from the list ."
        deleteSwitch={handleDeleteCarrier}
        loading={dataSubmitting}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
      />

      <CommonModal
        isVisible={show?.isVisible && show?.type === 'bulk-delete-carrier'}
        title="Delete Carriers"
        actionType="Delete "
        text="the selected carrier's."
        label="To confirm this action please type “Delete”"
        btnLabel="Delete"
        actionKey="Delete"
        handleAction={handleBulkDeleteCarriers}
        isProcessing={dataSubmitting}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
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
          {toastAction?.statusCode === 500 ? 'something went wrong!' : toastAction?.message}
        </ToastError>
      )}
    </Layout>
  );
}

export default VendorCarrierMRC;
