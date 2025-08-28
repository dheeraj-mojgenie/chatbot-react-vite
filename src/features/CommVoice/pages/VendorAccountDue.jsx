/* eslint-disable indent */
import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import normalize from 'json-api-normalizer';
import { useFormik } from 'formik';
import moment from 'moment';
import {
  CSVExportCarrierGroupUsage,
  CreateCarrierGroupUsage,
  DeleteCarrierGroupUsage,
  ListPaginatedCarrierGroupsUsage,
  UpdateCarrierGroupUsage,
} from '../../../common/api-collection/Telephony/CarrierGroupsUsage';
import {
  GetOrganizationProfile,
  GetSassAdminProfile,
} from '../../../common/api-collection/TenantAdmin/Organization Profile';
import { GetCarrierGroup } from '../../../common/api-collection/Telephony/VendorCarrierGroups';
import MomentaryFileUpload from '../../../common/api-collection/Common/MomentaryFileUpload';
import { ListAllCarriers } from '../../../common/api-collection/Telephony/VendorCarriers';
import DeleteAccountDetailsModal from '../components/modals/DeleteAccountDetailsModal';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';
import FilterDropdown from '../../../common/components/common/FilterDropdown';
import EditTransactionModal from '../components/modals/EditTransactionModal';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';
import AddTransactionModal from '../components/modals/AddTransactionModal';
import FilterOption from '../../../common/components/common/FilterOption';
import ToastSuccess from '../../../common/components/toast/ToastSucess';
import ToastError from '../../../common/components/toast/ToastError';
import SidebarMenuList from '../components/common/SidebarMenuList';
import Pagination from '../components/pagination/Pagination';
import AccountDueList from '../components/AccountDueList';
import Layout from '../../../common/layout';
import '../../../styles/formvalidation.css';
import { isSuperAdminFunction } from '../../../common/helpers/utils';

function VendorAccountDue() {
  const params = useParams();
  const isSuperAdmin = isSuperAdminFunction();
  const [page, setPage] = useState();
  const [searchTerm, setSearchTerm] = useState('');
  const [show, setShow] = useState({ isVisible: false, type: ' ' });
  const [carrierGroupDetails, setCarrierGroupDetails] = useState();
  const [loading, setLoading] = useState(false);
  const [toastAction, setToastAction] = useState({ isVisible: false, message: '', type: '' });
  const [refresh, setRefresh] = useState(false);
  const [normalizedBatchList, setNormalizedBatchList] = useState();
  const [unPaginatedCarriersList, setUnPaginatedCarriersList] = useState([]);
  const [loagedOrganizationDetails, setOrganizationDetails] = useState('');
  const [paginatedUsageData, setPaginatedUsageData] = useState({
    data: {},
    links: {},
    meta: {},
    isLoading: false,
  });
  const [selectedFilter, setSelectedFilter] = useState({
    carriersUsageType: null,
    isEnable: null,
  });
  const [activeFilter, setActiveFilter] = useState({
    carriersUsageType: '',
    isEnable: '',
  });

  const validate = (data) => {
    const errors = {};
    if (!data.amountPaid) {
      errors.amountPaid = 'amount paid is required';
    }
    if (!data.totalTaxPaid) {
      errors.totalTaxPaid = 'total tax paid is required';
    }
    if (!data.paymentMethod) {
      errors.paymentMethod = 'payment method is required';
    }
    if (!data.carrierId) {
      errors.carrierId = 'carrier is required';
    }
    if (!data.transRefNo) {
      errors.transRefNo = 'transaction reference no. is required';
    }
    if (!data.description) {
      errors.description = 'description is required';
    }
    return errors;
  };

  const formik = useFormik({
    initialValues: {
      amountPaid: '',
      totalTaxPaid: '',
      paymentMethod: '',
      transRefNo: '',
      reciptUrl: '',
      description: '',
      carrierId: '',
    },
    validate,
    onSubmit: () => {
      setLoading(true);
      if (show?.type === 'add-transaction') {
        const data = {
          type: 'telephony_vendor_carrier_group_usages',
          attributes: {
            carrier_id: parseInt(formik.values?.carrierId, 10),
            carrier_group_id: parseInt(params?.groupId, 10),
            type: 'payment',
            description: formik.values?.description,
            payment_method: formik.values?.paymentMethod,
            transaction_reference_no: formik.values?.transRefNo,
            amount: parseInt(formik.values?.amountPaid, 10),
            tax_amount: parseInt(formik.values?.totalTaxPaid, 10),
            carrier_group_usage_image: formik.values?.reciptUrl,
          },
        };

        CreateCarrierGroupUsage(data)
          ?.then(() => {
            setToastAction({
              isVisible: true,
              message: 'You have successfully Transaction added',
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
            setLoading(false);
            setShow({ isVisible: false, type: '' });
            formik.resetForm();
          });
      }
      if (show?.type === 'edit-transaction') {
        const data = {
          type: 'telephony_vendor_carrier_group_usages',
          id: parseInt(show?.usageId, 10),
          attributes: {
            carrier_id: parseInt(formik.values?.carrierId, 10),
            carrier_group_id: parseInt(params?.groupId, 10),
            type: 'payment',
            description: formik.values?.description,
            payment_method: formik.values?.paymentMethod,
            transaction_reference_no: formik.values?.transRefNo,
            amount: parseInt(formik.values?.amountPaid, 10),
            tax_amount: parseInt(formik.values?.totalTaxPaid, 10),
            ...(formik.values?.reciptUrl?.startsWith('temp-media/') && {
              carrier_group_usage_image: formik.values?.reciptUrl,
            }),
          },
        };
        UpdateCarrierGroupUsage(data)
          ?.then(() => {
            setToastAction({
              isVisible: true,
              message: 'You have successfully Transaction added',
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
            setLoading(false);
            setShow({ isVisible: false, type: '' });
            formik.resetForm();
          });
      }
    },
  });

  const handleApplyFilter = () => {
    setActiveFilter({
      ...activeFilter,
      carriersUsageType: selectedFilter?.carriersUsageType?.attributes?.value,
      isEnable: selectedFilter?.isEnable?.value,
    });
  };

  const handleClearFilter = () => {
    setSelectedFilter({
      carriersUsageType: null,
      isEnable: null,
    });
  };

  const handleCloseFilter = () => {
    setActiveFilter({ carriersUsageType: '', isEnable: '' });
    setSelectedFilter({
      carriersUsageType: null,
      isEnable: null,
    });
  };

  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  const handleDelete = () => {
    setLoading(true);
    DeleteCarrierGroupUsage(show?.id)
      ?.then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'You have successfully Carrier deleted',
        });
        setRefresh(!refresh);
      })
      .catch((error) => {
        setToastAction({
          isVisible: true,
          type: 'failed',
          message: error?.response?.data?.message
            ? error?.response?.data?.message
            : 'Error while deleting policy!',
        });
      })
      .finally(() => {
        setLoading(false);
        setShow({ isVisible: false, type: '' });
      });
  };

  const handleFileInputChange = (event) => {
    const formData = new FormData();
    formData.append('upload_file', event.target.files[0]);
    MomentaryFileUpload(formData).then((response) => {
      formik.setFieldValue('reciptUrl', response?.data?.data?.attributes?.storage_name);
    });
  };

  const handleBulkExport = () => {
    CSVExportCarrierGroupUsage()
      .then((res) => {
        const blob = new Blob([res], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'group.csv';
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
      ?.finally(() => {});
  };

  useEffect(() => {
    setPaginatedUsageData({ isLoading: true });
    ListPaginatedCarrierGroupsUsage(
      searchTerm,
      activeFilter?.isEnable,
      activeFilter?.carriersUsageType,
      params?.groupId
    )?.then((response) => {
      const normalizedData = normalize(response);
      setNormalizedBatchList(normalizedData);
      setPaginatedUsageData({
        data: response?.data,
        links: response?.links,
        meta: response?.meta,
        isLoading: false,
      });
    });
  }, [
    page,
    searchTerm,
    refresh,
    params?.groupId,
    activeFilter?.carriersUsageType,
    activeFilter?.isEnable,
  ]);

  useEffect(() => {
    GetCarrierGroup(params?.groupId)?.then((response) => {
      setCarrierGroupDetails(response?.data);
    });
    ListAllCarriers()?.then((response) => {
      setUnPaginatedCarriersList(response?.data);
    });
  }, [params?.groupId, refresh]);

  const ProfileHandler = isSuperAdmin ? GetSassAdminProfile : GetOrganizationProfile;

  useEffect(() => {
    const fetchOrganizationDetails = async () => {
      try {
        const res = await ProfileHandler();
        setOrganizationDetails(res?.data);
      } catch (error) {
        // console.error('Error fetching organization details:', error);
      }
    };

    fetchOrganizationDetails();
  }, []);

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
                            Carrier Group{' '}
                          </Link>{' '}
                          {`(${carrierGroupDetails?.attributes?.name})`}{' '}
                          <span className="fs-16px text-secondary">&gt;</span> Carrier Usage
                        </h5>
                        <p className="mb-0 fs-13px">
                          <b>{paginatedUsageData?.data?.length}</b> Records available
                        </p>
                      </div>
                      <div className="d-flex justify-content-between align-items-center mt-lg-2 mt-0 mt-sm-4 mb-2 row">
                        <div className="col-lg-4 col-sm-4 col-md-6 col-10 vendor-mobile-search">
                          <SearchWithBorder
                            placeholderText="Search Batch"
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
                              label="Type"
                              selectedOptionName={
                                selectedFilter?.carriersUsageType
                                  ? selectedFilter?.carriersUsageType?.attributes?.name
                                  : 'All'
                              }
                            >
                              {[
                                {
                                  id: 1,
                                  attributes: { name: 'Payment', value: 'payment' },
                                },
                                {
                                  id: 2,
                                  attributes: { name: 'Charge', value: 'charge' },
                                },
                              ]?.map((item) => (
                                <li
                                  key={item?.id}
                                  onClick={() => {
                                    setSelectedFilter({
                                      ...selectedFilter,
                                      carriersUsageType: item || '',
                                    });
                                  }}
                                  className={`cursor-pointer bg-titan-water-hover color-blue-active-hover rounded ${
                                    selectedFilter?.carriersUsageType &&
                                    selectedFilter?.carriersUsageType?.id === item?.id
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
                              label="carriers"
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
                        <div className="col-lg-4 col-sm-4 col-12 mt-4 mt-sm-0 text-end d-flex align-items-center justify-content-start justify-content-sm-end  gap-3">
                          <a
                            href="#/"
                            id="newTransaction"
                            className="btn bg-black fw-medium fs-14px text-white px-3 py-12px  newCarrier"
                            onClick={(e) => {
                              e.preventDefault();
                              setShow({ isVisible: true, type: 'add-transaction' });
                            }}
                          >
                            Add Transaction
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
                                    handleBulkExport();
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
                              <th scope="col">Date</th>
                              <th scope="col">Type</th>
                              <th scope="col">Carrier</th>
                              <th scope="col">Usage Amount</th>
                              <th scope="col">Tax</th>
                              <th className="text-center" scope="col">
                                Receipt
                              </th>
                              <th className="text-center" scope="col">
                                Description
                              </th>
                              <th scope="col" />
                            </tr>
                          </thead>
                          <tbody>
                            {paginatedUsageData?.data?.length > 0 &&
                              paginatedUsageData?.data?.map((usage) => (
                                <AccountDueList
                                  key={usage?.id}
                                  id={usage?.id}
                                  date={moment(usage?.attributes?.created_at)?.format(
                                    'DD-MM-YYYY hh:mm A'
                                  )}
                                  type={usage?.attributes?.type}
                                  paymentBy={loagedOrganizationDetails?.attributes?.address}
                                  paymentMethod={usage?.attributes?.payment_method}
                                  carrier={
                                    {
                                      name: normalizedBatchList?.carrier[
                                        usage?.attributes?.carrier_id
                                      ]?.attributes?.name,
                                    } || '---'
                                  }
                                  amount={`${
                                    usage?.attributes?.type === 'payment' ? '+' : '-'
                                  } $ ${parseFloat(usage?.attributes?.total, 10)?.toFixed(2)}`}
                                  tax={`$ ${parseFloat(usage?.attributes?.tax_amount, 10)?.toFixed(
                                    2
                                  )}`}
                                  receipt={usage?.attributes?.carrier_group_usage_media_url}
                                  description={usage?.attributes?.description}
                                  carrierName={usage?.attributes?.name}
                                  setShow={setShow}
                                  formik={formik}
                                />
                              ))}
                          </tbody>
                        </table>
                        {paginatedUsageData?.isLoading && (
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
                        {paginatedUsageData?.data?.length === 0 && <NoMatchingRecords />}
                      </div>
                      {paginatedUsageData?.data?.length !== 0 &&
                        paginatedUsageData?.meta?.pagination && (
                          <Pagination
                            handlePagination={handlePaginationFunction}
                            count={paginatedUsageData?.meta?.pagination?.count}
                            currentPage={paginatedUsageData?.meta?.pagination?.current_page}
                            perPage={paginatedUsageData?.meta?.pagination?.per_page}
                            totalPages={paginatedUsageData?.meta?.pagination?.total_pages}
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

      <AddTransactionModal
        show={show?.isVisible && show?.type === 'add-transaction'}
        groupName={carrierGroupDetails?.attributes?.name}
        formik={formik}
        fileInputChange={handleFileInputChange}
        carriersList={unPaginatedCarriersList}
        isLoading={loading}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        isClearData={refresh}
      />

      <EditTransactionModal
        usageId={show?.usageId}
        show={show?.isVisible && show?.type === 'edit-transaction'}
        formik={formik}
        fileInputChange={handleFileInputChange}
        carriersList={unPaginatedCarriersList}
        isLoading={loading}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        isClearData={refresh}
      />

      <DeleteAccountDetailsModal
        show={show?.isVisible && show?.type === 'delete-account-details'}
        actionKey={handleDelete}
        isLoading={loading}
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
          <span>{toastAction?.message}</span>
        </ToastError>
      )}
    </Layout>
  );
}

export default VendorAccountDue;
