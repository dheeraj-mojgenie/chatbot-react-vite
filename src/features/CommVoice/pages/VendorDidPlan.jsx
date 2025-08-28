/* eslint-disable indent */
import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import moment from 'moment';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';
import FilterDropdown from '../../../common/components/common/FilterDropdown';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';
import FilterOption from '../../../common/components/common/FilterOption';
import CommonModal from '../../../common/components/modals/CommonModal';
import EditNumberingPlan from '../components/EditNumberingPlan';
import AddNumberingPlan from '../components/AddNumberingPlan';
import {
  CreateNumberPlan,
  DeleteNumberPaln,
  DisableDidPlan,
  EnableDidPlan,
  ExportDidTfPlan,
  ListPaginatedNumberPlans,
  UpdateNumberPlan,
} from '../../../common/api-collection/Telephony/NumberPlans';
import Pagination from '../components/pagination/Pagination';
import DidPlanList from '../components/DidPlanList';
import Delete from '../components/Delete';
import useStore from '../store/store';

function VendorDidPlan({ updateCount, setToastAction }) {
  const { vendorDidPlanSection, setVendorDidPlanType } = useStore();
  const [show, setShow] = useState({ isVisible: false, type: ' ' });
  const [page, setPage] = useState(1);
  const [refresh, setRefresh] = useState(false);
  const [loding, setLoding] = useState(false);
  const [paginatedPlansDid, setPaginatedPlansDid] = useState({
    data: {},
    links: {},
    meta: {},
    isLoading: false,
  });
  const [paginatedPlansTf, setPaginatedPlansTf] = useState({
    data: {},
    links: {},
    meta: {},
    isLoading: false,
  });
  const [searchTermDid, setSearchTermDid] = useState('');
  const [searchTermTf, setSearchTermTf] = useState('');
  const [activeFilter, setActiveFilter] = useState({
    isEnableDid: '',
    isEnableTf: '',
  });
  const [selectedFilter, setSelectedFilter] = useState({
    isEnableDid: null,
    isEnableTf: null,
  });

  const validate = (data) => {
    const errors = {};
    if (!data.planName) {
      errors.planName = 'plan name is required';
    }
    if (!data.numberType) {
      errors.numberType = 'number type is required';
    }
    return errors;
  };

  const formik = useFormik({
    initialValues: {
      planName: '',
      numberType: 'did',
      enable: true,
    },
    validate,
    onSubmit: () => {
      if (show.type === 'add-numbering-plan') {
        setLoding(true);
        const data = {
          type: 'telephony_vendor_number_plans',
          attributes: {
            number_type: formik.values.numberType,
            name: formik.values.planName,
            is_enabled: formik.values.enable,
          },
        };
        CreateNumberPlan(data)
          ?.then(() => {
            setToastAction({
              isVisible: true,
              message: 'You have successfully created Plan',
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
            setLoding(false);
            setShow({ isVisible: false, type: '' });
          });
      }
      if (show.type === 'edit-numbering-plan') {
        setLoding(true);
        const data = {
          type: 'telephony_vendor_number_plans',
          id: parseInt(show?.planDetails?.id, 10),
          attributes: {
            number_type: formik.values.numberType,
            name: formik.values.planName,
            is_enabled: formik.values.enable,
          },
        };
        UpdateNumberPlan(data)
          ?.then(() => {
            setToastAction({
              isVisible: true,
              type: 'success',
              message: 'You have successfully saved the changes',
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
            setLoding(false);
          });
      }
    },
  });

  const handleApplyFilter = () => {
    if (vendorDidPlanSection?.type === 'did') {
      setActiveFilter({
        ...activeFilter,
        isEnableDid: selectedFilter?.isEnableDid?.value,
      });
    } else {
      setActiveFilter({
        ...activeFilter,
        isEnableTf: selectedFilter?.isEnableTf?.id,
      });
    }
  };

  const handleClearFilter = () => {
    if (vendorDidPlanSection?.type === 'did') {
      setSelectedFilter({
        ...selectedFilter,
        isEnableDid: null,
      });
    } else {
      setSelectedFilter({
        ...selectedFilter,
        isEnableTf: null,
      });
    }
  };

  const handleCloseFilter = () => {
    if (vendorDidPlanSection?.type === 'did') {
      setActiveFilter({ ...activeFilter, isEnableDid: '' });
      setSelectedFilter({
        ...selectedFilter,
        isEnableDid: null,
      });
    } else {
      setActiveFilter({ ...activeFilter, isEnableTf: '' });
      setSelectedFilter({
        ...selectedFilter,
        isEnableTf: null,
      });
    }
  };

  const handlePagination = (newPage) => {
    setPage(newPage);
  };

  const handleDeleteNumberPlan = () => {
    setLoding(true);
    if (show?.id) {
      DeleteNumberPaln(show?.id)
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
              message: error?.response?.data?.error?.message
                ? error?.response?.data?.error?.message
                : 'Something went wrong.',
              type: 'failed',
            });
          }
        })
        ?.finally(() => {
          setLoding(false);
          setShow({ isVisible: false, type: '' });
        });
    }
  };

  const handleChangePlanStatus = () => {
    if (show?.type === 'enable-did-plan') {
      setLoding(true);
      const data = {
        type: 'telephony_vendor_number_plans',
        id: parseInt(show?.id, 10),
        attributes: {
          number_type: vendorDidPlanSection?.type,
          name: show?.name,
          is_enabled: show?.isEnabled,
        },
      };
      EnableDidPlan(data)
        ?.then(() => {
          setToastAction({
            isVisible: true,
            type: 'success',
            message: `You have successfully ${show?.isEnabled ? 'disable' : 'enable'}`,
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
          setLoding(false);
          setShow({ isVisible: false, type: '' });
        });
    } else if (show?.type === 'disable-did-plan') {
      setLoding(true);
      const data = {
        type: 'telephony_vendor_number_plans',
        id: parseInt(show?.id, 10),
        attributes: {
          number_type: vendorDidPlanSection?.type,
          name: show?.name,
          is_enabled: show?.isEnabled,
        },
      };
      DisableDidPlan(data)
        ?.then(() => {
          setToastAction({
            isVisible: true,
            type: 'success',
            message: `You have successfully ${show?.isEnabled ? 'disable' : 'enable'}`,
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
          setLoding(false);
          setShow({ isVisible: false, type: '' });
        });
    }
  };

  const handleExport = (data, type) => {
    ExportDidTfPlan(data, type)
      .then((res) => {
        const blob = new Blob([res], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'dit/tf_plan.csv';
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
      });
  };

  useEffect(() => {
    if (vendorDidPlanSection?.type === 'did') {
      setPaginatedPlansDid({ isLoading: true });
      ListPaginatedNumberPlans(
        searchTermDid,
        page,
        vendorDidPlanSection?.type,
        activeFilter?.isEnableDid
      )?.then((response) => {
        updateCount(response?.meta?.pagination?.total);
        setPaginatedPlansDid({
          data: response?.data,
          links: response?.links,
          meta: response?.meta,
          isLoading: false,
        });
      });
    }
  }, [
    refresh,
    vendorDidPlanSection?.type === 'did',
    page,
    searchTermDid,
    activeFilter?.isEnableDid,
  ]);

  useEffect(() => {
    if (vendorDidPlanSection?.type === 'tf') {
      setPaginatedPlansTf({ isLoading: true });
      ListPaginatedNumberPlans(
        searchTermTf,
        page,
        vendorDidPlanSection?.type,
        activeFilter?.isEnableTf
      )?.then((response) => {
        updateCount(response?.meta?.pagination?.total);
        setPaginatedPlansTf({
          data: response?.data,
          links: response?.links,
          meta: response?.meta,
          isLoading: false,
        });
      });
    }
  }, [refresh, vendorDidPlanSection?.type === 'tf', page, searchTermTf, activeFilter?.isEnableTf]);

  return (
    <>
      <div className="con mt-0 mt-lg-2">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <ul className="nav  d-flex ps-0 mb-0 " id="myTab" role="tablist">
              <li className="nav-item pe-4" role="presentation">
                <a
                  href="#/"
                  className={`nav-calendar-link py-2 px-0 fw-medium nav-link text-primary  ${
                    vendorDidPlanSection?.type === 'did' && 'active'
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    updateCount(0);
                    setVendorDidPlanType('did');
                    formik.setFieldValue('numberType', 'did');
                  }}
                >
                  DID Plan
                </a>
              </li>
              <li className="nav-item pe-4" role="presentation">
                <a
                  href="#/"
                  className={`nav-calendar-link py-2 px-0 fw-medium nav-link text-primary ${
                    vendorDidPlanSection?.type === 'tf' && 'active'
                  }`}
                  onClick={(e) => {
                    e.preventDefault();
                    updateCount(0);
                    setVendorDidPlanType('tf');
                    formik.setFieldValue('numberType', 'tf');
                  }}
                >
                  TF Plan(Toll free)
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
                    if (vendorDidPlanSection?.type === 'did') {
                      setSearchTermDid(e.target.value);
                    } else {
                      setSearchTermTf(e.target.value);
                    }
                  }}
                  clearBtn={() => {
                    if (vendorDidPlanSection?.type === 'did') {
                      setSearchTermDid('');
                    } else {
                      setSearchTermTf('');
                    }
                  }}
                  searchTerm={vendorDidPlanSection?.type === 'did' ? searchTermDid : searchTermTf}
                />
                <FilterDropdown
                  onApplyFilter={handleApplyFilter}
                  onClearFilter={handleClearFilter}
                  onCloseFilter={handleCloseFilter}
                  isActiveFilter={(() => {
                    if (vendorDidPlanSection?.type === 'did') {
                      return activeFilter?.isEnableDid !== '';
                    }
                    if (vendorDidPlanSection?.type === 'tf') {
                      return activeFilter?.isEnableTf !== '';
                    }
                    return null;
                  })()}
                >
                  <FilterOption
                    label="Enabled/Disabled"
                    selectedOptionName={
                      vendorDidPlanSection?.type === 'did'
                        ? (selectedFilter?.isEnableDid &&
                            selectedFilter?.isEnableDid?.attributes?.name) ||
                          'All'
                        : (selectedFilter?.isEnableTf &&
                            selectedFilter?.isEnableTf?.attributes?.name) ||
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
                          if (vendorDidPlanSection?.type === 'did') {
                            setSelectedFilter({
                              ...selectedFilter,
                              isEnableDid: status,
                            });
                          } else if (vendorDidPlanSection?.type === 'tf') {
                            setSelectedFilter({
                              ...selectedFilter,
                              isEnableTf: status,
                            });
                          }
                        }}
                        className={`cursor-pointer bg-titan-water-hover color-blue-active-hover rounded ${
                          (vendorDidPlanSection?.type === 'did' &&
                            selectedFilter?.isEnableDid &&
                            selectedFilter?.isEnableDid?.id === status?.id &&
                            'active') ||
                          ''
                        } ${
                          (vendorDidPlanSection?.type === 'tf' &&
                            selectedFilter?.isEnableTf &&
                            selectedFilter?.isEnableTf?.id === status?.id &&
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
                  href="#/"
                  className="btn bg-black fw-medium fs-14px text-white px-3 py-12px  plan-btn-mob"
                  onClick={(e) => {
                    e.preventDefault();
                    setShow({ isVisible: true, type: 'add-numbering-plan' });
                  }}
                >
                  Add Plan
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="tab-content" id="pills-tabContent">
          <div className={`tab-pane fade ${vendorDidPlanSection?.type === 'did' && 'active show'}`}>
            {paginatedPlansDid?.data?.length > 0 &&
              paginatedPlansDid?.data?.map((plan, index) => (
                <DidPlanList
                  key={index}
                  id={plan?.id}
                  numberPlan={plan?.attributes?.name}
                  planNumber={plan?.attributes?.records_count}
                  planDate={moment(plan?.attributes?.updated_at).format('DD/MM/YYYY')}
                  isEnabled={plan?.attributes?.is_enabled}
                  setShow={setShow}
                  numberType={plan?.attributes?.number_type}
                  formik={formik}
                  handleExport={handleExport}
                  vendorDidPlanSection={vendorDidPlanSection?.type}
                />
              ))}
            {paginatedPlansDid?.data?.length === 0 && <NoMatchingRecords />}
            {paginatedPlansDid?.isLoading && (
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
            {paginatedPlansDid?.data?.length > 0 && paginatedPlansDid?.meta?.pagination != null && (
              <Pagination
                handlePagination={handlePagination}
                count={paginatedPlansDid?.meta?.pagination?.count}
                currentPage={paginatedPlansDid?.meta?.pagination?.current_page}
                perPage={paginatedPlansDid?.meta?.pagination?.per_page}
                totalPages={paginatedPlansDid?.meta?.pagination?.total_pages}
              />
            )}
          </div>
          <div className={`tab-pane fade ${vendorDidPlanSection?.type === 'tf' && 'active show'}`}>
            {paginatedPlansTf?.data?.length > 0 &&
              paginatedPlansTf?.data?.map((plan, index) => (
                <DidPlanList
                  key={index}
                  id={plan?.id}
                  numberPlan={plan?.attributes?.name}
                  planNumber={plan?.attributes?.records_count}
                  planDate={moment(plan?.attributes?.updated_at).format('DD/MM/YYYY')}
                  isEnabled={plan?.attributes?.is_enabled}
                  setShow={setShow}
                  numberType={plan?.attributes?.number_type}
                  formik={formik}
                  handleExport={handleExport}
                />
              ))}
            {paginatedPlansTf?.data?.length === 0 && <NoMatchingRecords />}
            {paginatedPlansTf?.isLoading && (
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
            {paginatedPlansTf?.data?.length > 0 && paginatedPlansTf?.meta?.pagination != null && (
              <Pagination
                handlePagination={handlePagination}
                count={paginatedPlansTf?.meta?.pagination?.count}
                currentPage={paginatedPlansTf?.meta?.pagination?.current_page}
                perPage={paginatedPlansTf?.meta?.pagination?.per_page}
                totalPages={paginatedPlansTf?.meta?.pagination?.total_pages}
              />
            )}
          </div>
        </div>
      </div>
      <AddNumberingPlan
        show={show?.isVisible && show?.type === 'add-numbering-plan'}
        onClose={() => {
          formik.resetForm();
          setShow({ isVisible: false, type: '' });
        }}
        formik={formik}
        loding={loding}
        vendorDidPlanSection={vendorDidPlanSection?.type}
      />
      <EditNumberingPlan
        show={show?.isVisible && show?.type === 'edit-numbering-plan'}
        onClose={() => {
          formik.resetForm();
          setShow({ isVisible: false, type: '' });
        }}
        formik={formik}
        loding={loding}
        planDetails={show?.planDetails}
      />
      <CommonModal
        isVisible={
          show?.isVisible && (show?.type === 'enable-did-plan' || show?.type === 'disable-did-plan')
        }
        title={show?.type === 'enable-did-plan' ? 'Enable DID Plan' : ' Disable DID Plan'}
        actionType={show?.key}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        text=" the plan."
        label={`To confirm this action please type “${show?.key}”`}
        btnLabel={show?.key}
        actionKey={show?.key}
        isProcessing={loding}
        handleAction={handleChangePlanStatus}
      />
      <Delete
        heading="Delete plan"
        part1="This action will Delete the number plan "
        part2={show?.Plan?.name}
        tail=" from the list ."
        show={show?.isVisible && show?.type === 'delete-numbering-plan'}
        loading={loding}
        onClose={() => {
          setShow({ isVisible: false, type: '' });
        }}
        deleteSwitch={handleDeleteNumberPlan}
      />
    </>
  );
}

export default VendorDidPlan;
