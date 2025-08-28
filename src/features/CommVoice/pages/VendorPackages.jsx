import React, { useEffect, useState } from 'react';
import moment from 'moment';
import { ListAllCarrierPlans } from '../../../common/api-collection/Telephony/CarrierPlans';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import FilterDropdown from '../../../common/components/common/FilterDropdown';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';
import FilterOption from '../../../common/components/common/FilterOption';
import CarrierPackageDetails from '../components/CarrierPackageDetails';
import CommonModal from '../../../common/components/modals/CommonModal';
import ConditionalBilling from '../components/ConditionalBilling';
import {
  CreateCarrierPackage,
  DeleteCarrierPackage,
  ExportCarrierPackage,
  ListPaginatedCarrierPackages,
  UpdateCarrierPackage,
} from '../../../common/api-collection/Telephony/CarrierPackages';
import VendorPackageList from '../components/VendorPackageList';
import AddVendorPackage from '../components/AddVendorPackage';
import Pagination from '../components/pagination/Pagination';
import SlabBilling from '../components/SlabBilling';
import VenderPackageDelete from '../components/VenderPackageDelete';
import VenderPackageChangeMode from '../components/VenderPackageChangeMode';

function VendorPackages({ updateCount, setToastAction }) {
  const tempSlabBilling = [];
  const tempConditionBilling = [];
  const [show, setShow] = useState({ isVisible: false, type: ' ' });
  const [refresh, setRefresh] = useState(false);
  const [dataSubmitting, setDataSubmitting] = useState(false);
  const [page, setPage] = useState();
  const [packageName, setPackageName] = useState('');
  const [unPaginatedCarrierPlans, setUnPaginatedCarrierPlans] = useState([]);
  const [packageType, setPackageType] = useState('in');
  const [billingSlabs, setBillingSlabs] = useState({});
  const [billingConditions, setBillingConditions] = useState({});
  const [conditionalBillingElseCondition, setConditionalBillingElseCondition] = useState({});
  const [billingMode, setBillingMode] = useState({ type: 'slab_billing' });
  const [searchTermIn, setSearchTermIn] = useState('');
  const [searchTermOut, setSearchTermOut] = useState('');
  const [paginatedPackagesIn, setPaginatedPackagesIn] = useState({
    data: {},
    links: {},
    meta: {},
    isLoading: false,
  });
  const [paginatedPackagesOut, setPaginatedPackagesOut] = useState({
    data: {},
    links: {},
    meta: {},
    isLoading: false,
  });
  const [slabs, setSlabs] = useState([
    {
      id: 1,
      startMinute: 0,
      endMinute: -1,
      carrierPlan: 'select',
    },
  ]);
  const [conditions, setConditions] = useState([
    {
      id: 1,
      condition: 'select',
      conditionalMinute: '',
      startMinute: '',
      endMinute: '',
      carrierPlan: 'select',
    },
  ]);
  const [selectedFilter, setSelectedFilter] = useState({
    isEnableIn: null,
    isEnableOut: null,
  });
  const [activeFilter, setActiveFilter] = useState({
    isEnableIn: '',
    isEnableOut: '',
  });

  const handleApplyFilter = () => {
    if (packageType === 'in') {
      setActiveFilter({
        ...activeFilter,
        isEnableIn: selectedFilter?.isEnableIn?.value,
      });
    } else {
      setActiveFilter({
        ...activeFilter,
        isEnableOut: selectedFilter?.isEnableOut?.value,
      });
    }
  };

  const handleClearFilter = () => {
    if (packageType === 'in') {
      setSelectedFilter({
        ...selectedFilter,
        isEnableIn: null,
      });
    } else {
      setSelectedFilter({
        ...selectedFilter,
        isEnableOut: null,
      });
    }
  };

  const handleCloseFilter = () => {
    if (packageType === 'in') {
      setActiveFilter({ ...activeFilter, isEnableIn: '' });
      setSelectedFilter({
        ...selectedFilter,
        isEnableIn: null,
      });
    } else {
      setActiveFilter({ ...activeFilter, isEnableOut: '' });
      setSelectedFilter({
        ...selectedFilter,
        isEnableOut: null,
      });
    }

    const filterKey = packageType === 'in' ? 'isEnableIn' : 'isEnableOut';
    setActiveFilter((prevActiveFilter) => ({
      ...prevActiveFilter,
      [filterKey]: '',
    }));
    setSelectedFilter((prevSelectedFilter) => ({
      ...prevSelectedFilter,
      [filterKey]: null,
    }));
  };

  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  const handleAddVendorPackage = () => {
    setDataSubmitting(true);
    const data = {
      type: 'telephony_vendor_carrier_packages',
      attributes: {
        name: packageName,
        billing_mode: billingMode?.type,
        is_enabled: true,
        type: packageType === 'in' ? 'incoming' : 'outgoing',
      },

      relationships: {
        ...(billingMode?.type === 'slab_billing' && {
          billing_slabs: {
            data: billingSlabs,
          },
        }),
        ...(billingMode?.type === 'conditional_billing' && {
          billing_conditions: {
            data: billingConditions,
          },
        }),
      },
    };
    CreateCarrierPackage(data)
      ?.then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'You have successfully added the condition.',
        });
        setShow({ isVisible: false, type: '' });
        setRefresh(!refresh);
        setPackageName('');
        setBillingMode({ type: 'slab_billing' });
        setBillingSlabs([]);
        setBillingConditions([]);
        setSlabs([
          {
            id: 1,
            startMinute: 0,
            endMinute: -1,
            carrierPlan: 'select',
          },
        ]);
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
            statusCode: error?.response.status,
          });
        }
      })
      .finally(() => {
        setDataSubmitting(false);
      });
  };

  const handleEeditVendorPackage = () => {
    setDataSubmitting(true);
    const data = {
      type: 'telephony_vendor_carrier_packages',
      id: parseInt(show?.id, 10),
      attributes: {
        name: packageName,
        billing_mode: billingMode?.type,
        is_enabled: true,
      },
    };

    UpdateCarrierPackage(data)
      ?.then(() => {
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'You have successfully added the condition.',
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
            statusCode: error?.response.status,
          });
        }
      })
      ?.finally(() => {
        setDataSubmitting(false);
        setPackageName('');
        setBillingMode({ type: 'slab_billing' });
        setSlabs([
          {
            id: 1,
            startMinute: 0,
            endMinute: -1,
            carrierPlan: 'select',
          },
        ]);
      });
  };

  const handleBillingAction = () => {
    if (show?.attributes?.actionType === 'add-carrier-package') {
      handleAddVendorPackage();
    }
    if (show?.attributes?.actionType === 'edit-carrier-package') {
      handleEeditVendorPackage();
    }
  };

  const handleChangePackagStatus = () => {
    if (show?.type === 'enable-carrier-package') {
      const data = {
        type: 'telephony_vendor_carrier_packages',
        id: parseInt(show?.id, 10),
        attributes: {
          name: show?.packageName,
          billing_mode: show?.billingModeType,
          is_enabled: true,
        },
      };
      setDataSubmitting(true);
      UpdateCarrierPackage(data)
        ?.then(() => {
          setToastAction({
            isVisible: true,
            type: 'success',
            message: 'You have successfully enable',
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
        ?.finally(() => {
          setDataSubmitting(false);
          setShow({ isVisible: false, type: '' });
        });
    } else if (show?.type === 'disable-carrier-package') {
      const data = {
        type: 'telephony_vendor_carrier_packages',
        id: parseInt(show?.id, 10),
        attributes: {
          name: show?.packageName,
          billing_mode: show?.billingModeType,
          is_enabled: false,
        },
      };

      setDataSubmitting(true);
      UpdateCarrierPackage(data)
        ?.then(() => {
          setToastAction({
            isVisible: true,
            type: 'success',
            message: 'You have successfully disable',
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
        ?.finally(() => {
          setDataSubmitting(false);
          setShow({ isVisible: false, type: '' });
        });
    }
  };

  const handleDeleteCarrierPackage = () => {
    setDataSubmitting(true);
    DeleteCarrierPackage(show?.id)
      ?.then(() => {
        setToastAction({
          isVisible: true,
          message: 'You have successfully deleted the plan from the list',
          type: 'success',
        });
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
        setShow({ isVisible: false, type: '' });
        setDataSubmitting(false);
      });
  };

  const handleBulkExport = (data, type) => {
    setDataSubmitting(true);
    ExportCarrierPackage(data, type)
      ?.then((res) => {
        const blob = new Blob([res], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'packages.csv';
        a.click();
        window.URL.revokeObjectURL(url);
        setToastAction({
          isVisible: true,
          type: 'success',
          message: 'You have successfully downloaded',
        });
      })
      .catch((error) => {
        if (error?.response?.status === 500) {
          setToastAction({
            isVisible: true,
            type: 'failed',
            message: 'Something went wrong.',
          });
        } else if (error?.response?.status === 422) {
          if (error?.response?.data?.message) {
            setToastAction({
              isVisible: true,
              type: 'failed',
              message: error?.response?.data?.message,
            });
          }
        }
      })
      .finally(() => {
        setDataSubmitting(false);
      });
  };

  useEffect(() => {
    setPaginatedPackagesIn({
      isLoading: true,
    });
    if (packageType === 'in') {
      ListPaginatedCarrierPackages(searchTermIn, page, 'incoming', activeFilter?.isEnableIn)?.then(
        (response) => {
          updateCount(response?.meta?.pagination?.total);
          setPaginatedPackagesIn({
            data: response?.data,
            links: response?.links,
            meta: response?.meta,
            isLoading: false,
          });
        }
      );
    }
  }, [refresh, page, searchTermIn, searchTermOut, packageType === 'in', activeFilter?.isEnableIn]);

  useEffect(() => {
    setPaginatedPackagesOut({
      isLoading: true,
    });
    if (packageType === 'out') {
      ListPaginatedCarrierPackages(
        searchTermOut,
        page,
        'outgoing',
        activeFilter?.isEnableOut
      )?.then((response) => {
        updateCount(response?.meta?.pagination?.total);

        setPaginatedPackagesOut({
          data: response?.data,
          links: response?.links,
          meta: response?.meta,
          isLoading: false,
        });
      });
    }
  }, [
    refresh,
    page,
    searchTermIn,
    searchTermOut,
    packageType === 'out',
    activeFilter?.isEnableOut,
  ]);

  useEffect(() => {
    ListAllCarrierPlans('', '')?.then((response) => {
      setUnPaginatedCarrierPlans(response?.data);
    });
  }, []);

  useEffect(() => {
    if (slabs?.length > 0 && billingMode?.type === 'slab_billing') {
      slabs?.map((slab) => {
        tempSlabBilling.push({
          type: 'telephony_vendor_carrier_package_slabs',
          id: slab?.id,
          attributes: {
            plan_id: parseInt(slab?.carrierPlan, 10),
            start_minute: slab?.startMinute,
            end_minute: slab?.endMinute,
          },
        });
        return null;
      });
      setBillingSlabs(tempSlabBilling);
    }
    if (conditions?.length > 0 && billingMode?.type === 'conditional_billing') {
      conditions?.map((condition) => {
        tempConditionBilling.push({
          type: 'telephony_vendor_carrier_package_conditions',
          id: condition?.id,
          attributes: {
            plan_id: parseInt(condition?.carrierPlan, 10),
            condition: condition?.condition,
            conditional_minute: condition?.conditionalMinute,
            start_minute: condition?.startMinute,
            end_minute: condition?.endMinute,
          },
        });
        return null;
      });
      setBillingConditions(tempConditionBilling);
    }
  }, [slabs, billingMode, conditions]);

  useEffect(() => {
    if (show?.type === 'edit-carrier-package') {
      setPackageName(show?.attributes?.packageName);
      setBillingMode({ type: show?.attributes?.billingModeType });
    }
  }, [show]);

  return (
    <>
      <div className="con mt-0 mt-lg-2">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <ul className="nav  d-flex ps-0 mb-0" id="myTab" role="tablist">
              <li className="nav-item pe-4" role="presentation">
                <a
                  href="#/"
                  className="nav-calendar-link py-2 px-0 fw-medium nav-link text-primary active"
                  id="did"
                  data-bs-toggle="tab"
                  data-bs-target="#tab-did"
                  type="button"
                  role="tab"
                  aria-controls="did-tab"
                  aria-selected="true"
                  onClick={() => {
                    updateCount(0);
                    setPackageType('in');
                  }}
                >
                  Carrier Plan In
                </a>
              </li>
              <li className="nav-item pe-4" role="presentation">
                <a
                  href="#/"
                  className="nav-calendar-link py-2 px-0 fw-medium nav-link text-primary"
                  id="toll-tab"
                  data-bs-toggle="tab"
                  data-bs-target="#tab-toll-free"
                  type="button"
                  role="tab"
                  aria-controls="call"
                  aria-selected="false"
                  tabIndex="-1"
                  onClick={() => {
                    updateCount(0);
                    setPackageType('out');
                  }}
                >
                  Carrier Plan Out
                </a>
              </li>
            </ul>
          </div>
          <div className="col-lg-6">
            <div className="d-flex justify-content-between align-items-center  row">
              <div className="col-lg-8 col-sm-4 pe-lg-0 col-md-8 col-12 mt-3 mt-lg-0 vendor-mobile-search d-flex align-items-center gap-3 gap-lg-4">
                <SearchWithBorder
                  placeholderText="Search Plan"
                  onChange={(e) => {
                    if (packageType === 'in') {
                      setSearchTermIn(e.target.value);
                    } else {
                      setSearchTermOut(e.target.value);
                    }
                  }}
                  clearBtn={() => {
                    if (packageType === 'in') {
                      setSearchTermIn('');
                    } else {
                      setSearchTermOut('');
                    }
                  }}
                  searchTerm={packageType === 'in' ? searchTermIn : searchTermOut}
                />
                <FilterDropdown
                  onApplyFilter={handleApplyFilter}
                  onClearFilter={handleClearFilter}
                  onCloseFilter={handleCloseFilter}
                  isActiveFilter={(() => {
                    if (packageType === 'in') {
                      return activeFilter?.isEnableIn !== '';
                    }
                    if (packageType === 'out') {
                      return activeFilter?.isEnableOut !== '';
                    }
                    return null;
                  })()}
                >
                  <FilterOption
                    label="Enabled/Disabled"
                    selectedOptionName={
                      packageType === 'in'
                        ? (selectedFilter?.isEnableIn &&
                            selectedFilter?.isEnableIn?.attributes?.name) ||
                          'All'
                        : (selectedFilter?.isEnableOut &&
                            selectedFilter?.isEnableOut?.attributes?.name) ||
                          'All'
                    }
                  >
                    {[
                      { id: 1, attributes: { name: 'Active' }, value: true },
                      { id: 2, attributes: { name: 'Inactive' }, value: false },
                    ].map((status) => (
                      <li
                        key={status?.id}
                        onClick={() => {
                          if (packageType === 'in') {
                            setSelectedFilter({
                              ...selectedFilter,
                              isEnableIn: status || '',
                            });
                          } else if (packageType === 'out') {
                            setSelectedFilter({
                              ...selectedFilter,
                              isEnableOut: status || '',
                            });
                          }
                        }}
                        className={`cursor-pointer bg-titan-water-hover color-blue-active-hover rounded ${
                          (packageType === 'in' &&
                            selectedFilter?.isEnableIn &&
                            selectedFilter?.isEnableIn?.id === status?.id &&
                            'active') ||
                          ''
                        } ${
                          (packageType === 'out' &&
                            selectedFilter?.isEnableOut &&
                            selectedFilter?.isEnableOut?.id === status?.id &&
                            'active') ||
                          ''
                        }`}
                        style={{ padding: '10px', marginBottom: '2px' }}
                      >
                        {status?.attributes?.name}
                      </li>
                    ))}
                  </FilterOption>
                </FilterDropdown>
              </div>
              <div className="col-lg-4 col-sm-5 col-md-4 col-12 mt-4 mt-lg-0 mt-sm-0 gap-3 text-end d-flex align-items-center justify-content-start justify-content-sm-end justify-content-lg-end">
                <a
                  href="#/"
                  className="btn bg-black fw-medium fs-14px text-white px-3 py-12px plan-btn-mob px-sm-3 px-lg-3"
                  onClick={(e) => {
                    e.preventDefault();
                    setShow({
                      id: null,
                      attributes: {
                        stage: 1,
                        isVisible: true,
                        billingModeType: null,
                        actionType: 'add-carrier-package',
                        packageName: null,
                        type: 'in',
                      },
                    });
                  }}
                >
                  Add Package
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="tab-content" id="pills-tabContent">
          <div
            className="tab-pane fade active show"
            id="tab-did"
            role="tabpanel"
            aria-labelledby="did-tab"
          >
            {paginatedPackagesIn?.data?.length > 0 &&
              paginatedPackagesIn?.data?.map((carrierPackage, index) => (
                <VendorPackageList
                  key={index}
                  id={carrierPackage?.id}
                  packageName={carrierPackage?.attributes?.name}
                  billingMode={carrierPackage?.attributes?.billing_mode}
                  lastUpdatedOn={moment(carrierPackage?.attributes?.created_at)?.format(
                    'DD/MM/YYYY'
                  )}
                  enabled={carrierPackage?.attributes?.is_enabled}
                  setShow={setShow}
                  billingConditions={carrierPackage?.relationships?.billingConditions?.data}
                  billingSlabs={carrierPackage?.relationships?.billingSlabs?.data}
                  handleBulkExport={handleBulkExport}
                />
              ))}
            {paginatedPackagesIn?.data?.length === 0 && <NoMatchingRecords />}
            {paginatedPackagesIn?.isLoading && (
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
            {paginatedPackagesIn?.meta?.pagination?.total > 0 && (
              <Pagination
                handlePagination={handlePaginationFunction}
                count={paginatedPackagesIn?.meta?.pagination?.count}
                currentPage={paginatedPackagesIn?.meta?.pagination?.current_page}
                perPage={paginatedPackagesIn?.meta?.pagination?.per_page}
                totalPages={paginatedPackagesIn?.meta?.pagination?.total_pages}
              />
            )}
          </div>
          <div
            className="tab-pane fade"
            id="tab-toll-free"
            role="tabpanel"
            aria-labelledby="toll-free-tab"
          >
            {paginatedPackagesOut?.data?.length > 0 &&
              paginatedPackagesOut?.data?.map((carrierPackage, index) => (
                <VendorPackageList
                  key={index}
                  id={carrierPackage?.id}
                  carrierPackage={carrierPackage}
                  packageName={carrierPackage?.attributes?.name}
                  billingMode={carrierPackage?.attributes?.billing_mode}
                  lastUpdatedOn={moment(carrierPackage?.attributes?.created_at)?.format(
                    'DD/MM/YYYY'
                  )}
                  enabled={carrierPackage?.attributes?.is_enabled}
                  setShow={setShow}
                  billingConditions={carrierPackage?.relationships?.billingConditions?.data}
                  billingSlabs={carrierPackage?.relationships?.billingSlabs?.data}
                  handleBulkExport={handleBulkExport}
                />
              ))}
            {paginatedPackagesOut?.data?.length === 0 && <NoMatchingRecords />}
            {paginatedPackagesOut?.isLoading && (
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
            {paginatedPackagesOut?.meta?.pagination?.total > 0 && (
              <Pagination
                handlePagination={handlePaginationFunction}
                count={paginatedPackagesOut?.meta?.pagination?.count}
                currentPage={paginatedPackagesOut?.meta?.pagination?.current_page}
                perPage={paginatedPackagesOut?.meta?.pagination?.per_page}
                totalPages={paginatedPackagesOut?.meta?.pagination?.total_pages}
              />
            )}
          </div>
        </div>
      </div>
      <AddVendorPackage
        details={show}
        show={
          show?.attributes?.isVisible &&
          (show?.attributes?.actionType === 'add-carrier-package' ||
            show?.attributes?.actionType === 'edit-carrier-package') &&
          show?.attributes?.stage === 1
        }
        onClose={() => {
          setShow({ isVisible: false, type: '' });
          setPackageName('');
        }}
        setShow={setShow}
        packageName={packageName}
        setPackageName={setPackageName}
        billingMode={billingMode}
        setBillingMode={setBillingMode}
      />
      <ConditionalBilling
        details={show}
        show={
          show?.attributes?.isVisible &&
          show?.attributes?.billingModeType === 'conditional_billing' &&
          show?.attributes?.stage === 2
        }
        onClose={() => {
          setPackageName('');
          setShow({ isVisible: false, type: '' });
        }}
        setShow={setShow}
        action={handleBillingAction}
        unPaginatedCarrierPlans={unPaginatedCarrierPlans}
        isLoading={dataSubmitting}
        billingMode={billingMode?.type}
        conditions={conditions}
        setConditions={setConditions}
        conditionalBillingElseCondition={conditionalBillingElseCondition}
        setConditionalBillingElseCondition={setConditionalBillingElseCondition}
      />
      <SlabBilling
        details={show}
        show={
          show?.attributes?.isVisible &&
          show?.attributes?.billingModeType === 'slab_billing' &&
          show?.attributes?.stage === 2
        }
        onClose={() => {
          setPackageName('');
          setShow({ isVisible: false, type: '' });
        }}
        setShow={setShow}
        action={() => {
          handleBillingAction();
        }}
        unPaginatedCarrierPlans={unPaginatedCarrierPlans}
        isLoading={dataSubmitting}
        billingMode={billingMode?.type}
        setPackageName={setPackageName}
        setSlabs={setSlabs}
        slabs={slabs}
      />
      <CommonModal
        isVisible={
          show?.isVisible &&
          (show?.type === 'enable-carrier-package' || show?.type === 'disable-carrier-package')
        }
        title={
          show?.type === 'enable-carrier-package'
            ? ' Enable Carrier package'
            : ' Disable Carrier package'
        }
        actionType={show?.key}
        text=" the carrier package."
        label={`To confirm this action please type “${show?.key}”`}
        btnLabel={show?.key}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        actionKey={show?.key}
        isProcessing={dataSubmitting}
        handleAction={handleChangePackagStatus}
      />
      <VenderPackageDelete
        show={show?.isVisible && show?.type === 'delete-carrier-package'}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        packageName={packageName}
        loading={dataSubmitting}
        handleAction={handleDeleteCarrierPackage}
      />
      <VenderPackageChangeMode
        show={
          show?.attributes?.isVisible &&
          show?.attributes?.actionType === 'package-change-mode' &&
          show?.attributes?.stage === 1
        }
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        details={show}
        setShow={setShow}
        packageName={packageName}
        billingMode={billingMode}
        setBillingMode={setBillingMode}
      />
      <CarrierPackageDetails
        show={show?.isVisible && show?.type === 'carrier-package-details'}
        packageDetails={show?.data}
        setShow={setShow}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
      />
    </>
  );
}

export default VendorPackages;
