import React, { useState, useEffect } from 'react';
import normalize from 'json-api-normalizer';
import { useFormik } from 'formik';
import { ListAllCarrierGroups } from '../../../common/api-collection/Telephony/VendorCarrierGroups';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import VendorCarrierPlanIncoming from '../components/VendorCarrierPlanIncoming';
import VendorCarrierPlanOutgoing from '../components/VendorCarrierPlanOutgoing';
import FilterDropdown from '../../../common/components/common/FilterDropdown';
import FilterOption from '../../../common/components/common/FilterOption';
import CommonModal from '../../../common/components/modals/CommonModal';
import {
  CSVExportCarrierPlan,
  CreateCarrierPlan,
  DeleteCarrierPlan,
  DisableCarrierPlan,
  EnableCarrierPlan,
  ListPaginatedCarrierPlans,
  UpdateCarrierPlan,
  bulkDeleteCarrierPlan,
} from '../../../common/api-collection/Telephony/CarrierPlans';
import VendorPlanDeleteModal from './VendorPlanDeleteModal';
import EditCarrierPlan from '../components/EditCarrierPlan';
import AddCarrierPlan from '../components/AddCarrierPlan';
import '../../../styles/formvalidation.css';
import useStore from '../store/store';

function VendorCarrierPlan({ updateCount, setToastAction }) {
  const { vendorCarrierPlanSection, setVendorCarrierPlanType } = useStore();

  const [paginatedCarrierIncomingData, setPaginatedCarrierIncomingData] = useState({
    data: [],
    links: {},
    meta: {},
    isLoading: false,
  });
  const [normalizedCarrierPlanDataIncoming, setNormalizedCarrierPlanDataIncoming] = useState({});
  const [normalizedCarrierPlanDataOutgoing, setNormalizedCarrierPlanDataOutgoing] = useState({});
  const [paginatedCarrierOutgoingData, setPaginatedCarrierOutgoingData] = useState({
    data: {},
    links: {},
    meta: {},
    isLoading: false,
  });
  const [pageIncoming, setPageIncoming] = useState();
  const [pageOutgoing, setPageOutgoing] = useState();
  const [searchKeyIncoming, setSearchKeyIncoming] = useState('');
  const [searchKeyOutgoing, setSearchKeyOutgoing] = useState('');
  const [show, setShow] = useState({ isVisible: false, type: ' ' });
  const [refresh, setRefresh] = useState(false);
  const [allCarrierGroups, setAllCarrierGroups] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedItemsForBulkDelete, setSelectedItemsForBulkDelete] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState({
    isEnableIn: null,
    isEnableOut: null,
  });
  const [activeFilter, setActiveFilter] = useState({
    isEnableIn: '',
    isEnableOut: '',
  });

  const validate = (data) => {
    const errors = {};
    if (!data.carrierPlanName) {
      errors.carrierPlanName = 'carrier plan name is required';
    }
    return errors;
  };

  const formik = useFormik({
    initialValues: {
      carrierPlanName: '',
      carrierGroupId: '',
      isEnabled: true,
    },
    validate,
    onSubmit: () => {
      setLoading(true);
      if (show?.type === 'add-carrier-plan') {
        const data = {
          type: 'telephony_vendor_carrier_plans',
          attributes: {
            carrier_group_id: formik?.values?.carrierGroupId,
            call_type: vendorCarrierPlanSection?.type,
            name: formik?.values?.carrierPlanName,
            is_enabled: formik?.values?.isEnabled,
          },
        };
        CreateCarrierPlan(data)
          ?.then(() => {
            setToastAction({
              isVisible: true,
              message: 'You have successfully added carrier plan',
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
          ?.finally(() => {
            setLoading(false);
            formik.resetForm();
            setShow({ isVisible: false, type: '' });
          });
      }
      if (show?.type === 'edit-carrier-plan') {
        const data = {
          type: 'telephony_vendor_carrier_plans',
          id: parseInt(show?.data?.id, 10),
          attributes: {
            carrier_group_id: formik?.values?.carrierGroupId,
            call_type: vendorCarrierPlanSection?.type,
            name: formik?.values?.carrierPlanName,
            is_enabled: formik?.values?.isEnabled,
          },
        };
        UpdateCarrierPlan(data, show?.data?.id)
          ?.then(() => {
            setToastAction({
              isVisible: true,
              message: 'You have successfully updated carrier plan',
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
          ?.finally(() => {
            setLoading(false);
            formik.resetForm();
            setShow({ isVisible: false, type: '' });
          });
      }
    },
  });

  const handleApplyFilter = () => {
    if (vendorCarrierPlanSection?.type === 'incoming') {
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
    if (vendorCarrierPlanSection?.type === 'incoming') {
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
    if (vendorCarrierPlanSection?.type === 'incoming') {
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

    const filterKey = vendorCarrierPlanSection?.type === 'incoming' ? 'isEnableIn' : 'isEnableOut';
    setActiveFilter((prevActiveFilter) => ({
      ...prevActiveFilter,
      [filterKey]: '',
    }));
    setSelectedFilter((prevSelectedFilter) => ({
      ...prevSelectedFilter,
      [filterKey]: null,
    }));
  };

  const handleBulkExport = (data, type) => {
    if (data?.length !== 0) {
      CSVExportCarrierPlan(data, type)
        .then((res) => {
          const blob = new Blob([res], { type: 'text/csv' });
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'carrier_plan.csv';
          a.click();
          window.URL.revokeObjectURL(url);
          setSelectedItemsForBulkDelete([]);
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
        });
    } else {
      setToastAction({
        isVisible: true,
        type: 'failed',
        message: 'Please select at least one record to export.',
      });
    }
  };

  const handlePaginationFunctionIncoming = (newPage) => {
    setPageIncoming(newPage);
  };

  const handlePaginationFunctionOutgoing = (newPage) => {
    setPageOutgoing(newPage);
  };

  const handleDeleteCarrierPlan = () => {
    setLoading(true);
    if (show?.carrierPlan?.id) {
      DeleteCarrierPlan(show?.carrierPlan?.id)
        ?.then(() => {
          setToastAction({
            isVisible: true,
            message: 'You have successfully deleted the plan from the list',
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
        ?.finally(() => {
          setLoading(false);
          setShow({ isVisible: false, type: '' });
        });
    }
  };

  const handleChangePlanStatus = () => {
    if (show?.type === 'enable-carrier-plan') {
      setLoading(true);
      EnableCarrierPlan(show?.id)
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
          setLoading(false);
          setShow({ isVisible: false, type: '' });
        });
    } else if (show?.type === 'disable-carrier-plan') {
      setLoading(true);
      DisableCarrierPlan(show?.id)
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
          setLoading(false);
          setShow({ isVisible: false, type: '' });
        });
    }
  };

  const handleBulkDelete = () => {
    if (selectedItemsForBulkDelete?.length === 0) {
      setToastAction({
        isVisible: true,
        type: 'failed',
        message: 'Select at least one Plan',
      });
      setShow({ isVisible: false, type: '' });
    } else {
      setLoading(true);
      bulkDeleteCarrierPlan(selectedItemsForBulkDelete)
        ?.then(() => {
          setToastAction({
            isVisible: true,
            message: "You have successfully deleted carrier plans's",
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
          setLoading(false);
          setShow({ isVisible: false, type: '' });
          setSelectedItemsForBulkDelete([]);
        });
    }
  };

  useEffect(() => {
    setPaginatedCarrierIncomingData({
      isLoading: true,
    });
    setPaginatedCarrierOutgoingData({
      isLoading: true,
    });
    if (vendorCarrierPlanSection?.type === 'incoming') {
      ListPaginatedCarrierPlans(
        searchKeyIncoming,
        pageIncoming,
        'incoming',
        '',
        activeFilter?.isEnableIn
      )?.then((response) => {
        setPaginatedCarrierIncomingData({
          data: response?.data,
          links: response?.links,
          meta: response?.meta,
          isLoading: false,
        });
        const normalizedData = normalize(response);
        setNormalizedCarrierPlanDataIncoming(normalizedData);
        updateCount(response?.meta?.pagination?.total);
      });
    }
    if (vendorCarrierPlanSection?.type === 'outgoing') {
      ListPaginatedCarrierPlans(
        searchKeyOutgoing,
        pageOutgoing,
        'outgoing',
        '',
        activeFilter?.isEnableOut
      )?.then((response) => {
        setPaginatedCarrierOutgoingData({
          data: response?.data,
          links: response?.links,
          meta: response?.meta,
          isLoading: false,
        });
        const normalizedData = normalize(response);
        setNormalizedCarrierPlanDataOutgoing(normalizedData);
        updateCount(response?.meta?.pagination?.total);
      });
    }
  }, [
    refresh,
    pageIncoming,
    pageOutgoing,
    searchKeyIncoming,
    searchKeyOutgoing,
    vendorCarrierPlanSection?.type,
    activeFilter,
  ]);

  useEffect(() => {
    ListAllCarrierGroups()?.then((response) => {
      setAllCarrierGroups(response?.data);
    });
  }, []);

  useEffect(() => {
    if (show?.type === 'edit-carrier-plan' && show?.data) {
      formik.setFieldValue('carrierPlanName', show?.data?.name);
      formik.setFieldValue('carrierGroupId', show?.data?.carrierGroupId);
      formik.setFieldValue('isEnabled', show?.data?.isEnabled);
    }
  }, [show?.isVisible]);

  return (
    <>
      <div className="con mt-0 mt-lg-2 ">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <ul className="nav  border-0 d-flex  mb-0 " id="myTab" role="tablist">
              <li className="nav-item pe-4" role="presentation">
                <a
                  href="#/"
                  className={`nav-calendar-link py-2 px-0 fw-medium nav-link text-primary ${
                    vendorCarrierPlanSection?.type === 'incoming' && 'active'
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    setVendorCarrierPlanType('incoming');
                  }}
                >
                  Carrier Incoming
                </a>
              </li>
              <li className="nav-item pe-4" role="presentation">
                <a
                  href="#/"
                  className={`nav-calendar-link py-2 px-0 fw-medium nav-link text-primary ${
                    vendorCarrierPlanSection?.type === 'outgoing' && 'active'
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    setVendorCarrierPlanType('outgoing');
                  }}
                >
                  Carrier Outgoing
                </a>
              </li>
            </ul>
          </div>
          <div className="col-lg-6">
            <div className="d-flex justify-content-between align-items-center  row">
              <div className="col-lg-9 col-sm-4 col-md-8 col-12 mt-3 mt-lg-0 vendor-mobile-search d-flex align-items-center gap-3 gap-lg-4">
                <SearchWithBorder
                  placeholderText="Search Plan"
                  onChange={(e) => {
                    if (vendorCarrierPlanSection?.type === 'incoming') {
                      setSearchKeyIncoming(e.target.value);
                    } else {
                      setSearchKeyOutgoing(e.target.value);
                    }
                  }}
                  clearBtn={() => {
                    if (vendorCarrierPlanSection?.type === 'incoming') {
                      setSearchKeyIncoming('');
                    } else {
                      setSearchKeyOutgoing('');
                    }
                  }}
                  searchTerm={
                    vendorCarrierPlanSection?.type === 'incoming'
                      ? searchKeyIncoming
                      : searchKeyOutgoing
                  }
                />
                <FilterDropdown
                  onApplyFilter={handleApplyFilter}
                  onClearFilter={handleClearFilter}
                  onCloseFilter={handleCloseFilter}
                  isActiveFilter={(() => {
                    if (vendorCarrierPlanSection?.type === 'incoming') {
                      return activeFilter?.isEnableIn !== '';
                    }
                    if (vendorCarrierPlanSection?.type === 'outgoing') {
                      return activeFilter?.isEnableOut !== '';
                    }
                    return null;
                  })()}
                >
                  <FilterOption
                    label="Enabled/Disabled"
                    selectedOptionName={
                      vendorCarrierPlanSection?.type === 'incoming'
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
                          if (vendorCarrierPlanSection?.type === 'incoming') {
                            setSelectedFilter({
                              ...selectedFilter,
                              isEnableIn: status || '',
                            });
                          } else if (vendorCarrierPlanSection?.type === 'outgoing') {
                            setSelectedFilter({
                              ...selectedFilter,
                              isEnableOut: status || '',
                            });
                          }
                        }}
                        className={`cursor-pointer bg-titan-water-hover color-blue-active-hover rounded ${
                          (vendorCarrierPlanSection?.type === 'incoming' &&
                            selectedFilter?.isEnableIn &&
                            selectedFilter?.isEnableIn?.id === status?.id &&
                            'active') ||
                          ''
                        } ${
                          (vendorCarrierPlanSection?.type === 'outgoing' &&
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
              <div className="col-lg-3 col-sm-5 col-md-4 col-12 mt-4 mt-lg-0 mt-sm-0 gap-3 text-end d-flex align-items-center justify-content-start justify-content-sm-end justify-content-lg-end">
                <a
                  href="/#"
                  className="btn bg-black fw-medium fs-14px text-white px-3 py-12px  plan-btn-mob"
                  onClick={(e) => {
                    e.preventDefault();
                    setShow({ isVisible: true, type: 'add-carrier-plan' });
                  }}
                >
                  Add Plan
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="tab-content" id="pills-tabContent">
          <VendorCarrierPlanIncoming
            isActiveTab={vendorCarrierPlanSection?.type === 'incoming'}
            paginatedCarrierIncomingData={paginatedCarrierIncomingData}
            handlePaginationFunctionIncoming={handlePaginationFunctionIncoming}
            setShow={setShow}
            normalizedCarrierIncomingData={normalizedCarrierPlanDataIncoming}
            handleBulkExport={handleBulkExport}
          />
          <VendorCarrierPlanOutgoing
            isActiveTab={vendorCarrierPlanSection?.type === 'outgoing'}
            paginatedCarrierOutgoingData={paginatedCarrierOutgoingData}
            handlePaginationFunctionOutgoing={handlePaginationFunctionOutgoing}
            setShow={setShow}
            normalizedCarrierOutgoingData={normalizedCarrierPlanDataOutgoing}
            handleBulkExport={handleBulkExport}
          />
        </div>
      </div>
      <VendorPlanDeleteModal
        show={show?.isVisible && show?.type === 'delete-carrier-plan'}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        plaName={show?.carrierPlan?.name}
        actionKey={handleDeleteCarrierPlan}
        loading={loading}
      />
      {/* <Delete
        heading="Delete plan"
        part1="This action will Delete the carrier plan "
        part2={show?.carrierPlan?.name}
        tail=" from the list ."
        show={show?.isVisible && show?.type === 'delete-carrier-plan'}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        deleteSwitch={handleDeleteCarrierPlan}
        loading={loading}
      /> */}
      <EditCarrierPlan
        show={show?.isVisible && show?.type === 'edit-carrier-plan'}
        allCarrierGroups={allCarrierGroups}
        setShow={setShow}
        formik={formik}
        loading={loading}
      />
      <AddCarrierPlan
        show={show?.isVisible && show?.type === 'add-carrier-plan'}
        allCarrierGroups={allCarrierGroups}
        setShow={setShow}
        formik={formik}
        loading={loading}
      />
      <CommonModal
        isVisible={
          show?.isVisible &&
          (show?.type === 'enable-carrier-plan' || show?.type === 'disable-carrier-plan')
        }
        title={
          show?.type === 'enable-carrier-plan' ? ' Enable Carrier Plan' : ' Disable Carrier Plan'
        }
        actionType={show?.key}
        text=" the plan."
        label={`To confirm this action please type “${show?.key}”`}
        btnLabel={show?.key}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        actionKey={show?.key}
        isProcessing={loading}
        handleAction={handleChangePlanStatus}
      />
      <CommonModal
        isVisible={show?.isVisible && show?.type === 'bulk-delete-carrier-plans'}
        title="Delete Carrier Plans"
        actionType="Delete "
        text="the selected carrier plan's."
        label="To confirm this action please type “Delete”"
        btnLabel="Delete"
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        actionKey="Delete"
        isProcessing={loading}
        handleAction={() => {
          handleBulkDelete();
        }}
      />
    </>
  );
}

export default VendorCarrierPlan;
