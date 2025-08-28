import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useFormik } from 'formik';
import moment from 'moment';
import {
  CsvExportLotMrc,
  DeleteCarrierGroupUsage,
  ListAllLotMrc,
  ListPaginatedLotMrc,
} from '../../../common/api-collection/Telephony/CarrierGroupsUsage';
import DeleteCallerListModal from '../../CommVoiceAdmin/components/modals/DeleteCallerListModal';
import SearchWithBorder from '../../../common/components/common/SearchWithBorder';
import SpinningLoader from '../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';
import FilterDropdown from '../../../common/components/common/FilterDropdown';
import FilterOption from '../../../common/components/common/FilterOption';
import SidebarMenuList from '../components/common/SidebarMenuList';
import Pagination from '../components/pagination/Pagination';
import CarrierMRCList from '../components/CarrierMRCList';
import Layout from '../../../common/layout';

function CarrierMrcDetails() {
  const temp = [];
  const [mrcListData, setMrcListData] = useState([]);
  const [paginationData, setPaginationData] = useState([]);
  const [page, setPage] = useState();
  const [selectedItemsForBulkSelection, setSelectedItemsForBulkSelection] = useState([]);
  const [isAllSelected, setIsAllSelected] = useState(false);
  const [show, setShow] = useState({ isVisible: false, type: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const [pageLoading, setPageLoading] = useState({ isLoading: false, type: '' });
  const [selectedFilter, setSelectedFilter] = useState({
    carrierGroup: null,
    paymentType: null,
    isEnable: null,
  });
  const [activeFilter, setActiveFilter] = useState({
    carrierGroup: '',
    paymentType: '',
    isEnable: '',
  });

  const formik = useFormik({
    initialValues: {},
    onSubmit: () => {},
  });

  const handleClearFilter = () => {
    setSelectedFilter({
      carrierGroup: null,
      paymentType: null,
      isEnable: null,
    });
  };

  const handleCloseFilter = () => {
    setSelectedFilter({
      carrierGroup: null,
      paymentType: null,
      isEnable: null,
    });
    setActiveFilter({ isEnable: '', paymentType: '', carrierGroup: '' });
  };

  const handleApplyFilter = () => {
    const { isEnable, carrierGroup, paymentType } = selectedFilter;
    setActiveFilter({
      ...activeFilter,
      carrierGroup: carrierGroup?.id ? parseInt(carrierGroup.id, 10) : '',
      paymentType: paymentType?.value ?? '',
      isEnable: isEnable?.value ?? '',
    });
  };

  const handleBulkSelection = (selectedplans) => {
    const existingItem = selectedItemsForBulkSelection.find(
      (plan) => plan?.id === selectedplans?.id
    );
    if (existingItem) {
      const newArray = selectedItemsForBulkSelection.filter(
        (plan) => plan?.id !== selectedplans?.id
      );
      setSelectedItemsForBulkSelection(newArray);
    } else {
      setSelectedItemsForBulkSelection([...selectedItemsForBulkSelection, selectedplans]);
    }
  };

  const handleBulkExport = () => {
    if (selectedItemsForBulkSelection.length !== 0) {
      CsvExportLotMrc(selectedItemsForBulkSelection)
        .then((res) => {
          const blob = new Blob([res], { type: 'text/csv' });
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'batch.csv';
          a.click();
          window.URL.revokeObjectURL(url);
        })
        .then(() => {});
    }
  };

  const handleDetete = () => {
    const carrierGroupId = show?.carrier?.id;
    DeleteCarrierGroupUsage(carrierGroupId)
      .then(() => {})
      .finally(() => {
        setShow({ isVisible: false, type: '' });
      });
  };

  const handlePaginationFunction = (data) => {
    setPage(parseInt(data, 10));
  };

  const formatDateTime = (dateTimeString) => {
    const formattedDateTime = moment(dateTimeString).format('DD MMM YYYY hh:mm A');
    return formattedDateTime;
  };

  useEffect(() => {
    if (isAllSelected) {
      mrcListData?.map((e) => {
        temp.push({ type: 'carrierMRCList', id: parseInt(e?.id, 10) });
        return null;
      });

      setSelectedItemsForBulkSelection(temp);
    } else {
      setSelectedItemsForBulkSelection([]);
    }
  }, [isAllSelected]);

  useEffect(() => {
    setPageLoading({ isLoading: true, type: '' });
    ListPaginatedLotMrc(page, searchTerm)
      .then((response) => {
        setMrcListData(response?.data);
        setPaginationData(response.meta.pagination);
        setPageLoading({ isLoading: false, type: '' });
      })
      .finally(() => {});
  }, [page, searchTerm]);

  useEffect(() => {
    ListAllLotMrc()
      .then((response) => {
        setPaginationData(response.meta.pagination);
      })
      .finally(() => {});
  }, [page]);

  return (
    <>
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
                <div className="d-flex gap-2 left-mob mb-0 mb-lg-4 mb-sm-4 mb-md-4 mb-xl-4 align-items-center">
                  <div className="bg-dark-gray-color left-widget d-none d-lg-block">
                    <Link
                      to="/comm-telephony/vendor-management#vendor-plans-and-packges"
                      class="d-flex justify-content-center"
                    >
                      <img src="/assets/leftback.svg" alt="" />
                    </Link>
                  </div>
                  <div className="roles-top">
                    <h5 className="fs-16px fw-500 d-flex gap-2 mb-0">
                      <Link
                        to="/comm-telephony/vendor-management#vendor-plans-and-packges"
                        class="d-block d-lg-none"
                      >
                        <img src="/assets/left-arrow-black.svg" className="me-2" alt="" />
                      </Link>{' '}
                      Vendor Operations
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
                            <a href="/comm-telephony/vendor-carriers/">Carrier Group</a> (---){' '}
                            <span className="fs-16px text-secondary">&gt;</span>{' '}
                            <span className="fw-normal">Usage</span>
                          </p>
                          <p className="mb-0">
                            <span className="text-primary fw-medium">--- </span>
                            <span className="text-secondary">Records available</span>
                          </p>
                        </div>
                        <div className="d-flex justify-content-between align-items-center mt-lg-2 mt-0 mt-sm-4 mb-4 row px-1">
                          <div className="col-lg-4 col-sm-4 col-md-4 col-10">
                            <SearchWithBorder
                              placeholderText="Search Group"
                              onChange={(e) => setSearchTerm(e.target.value)}
                            />
                          </div>
                          <div className="col-lg-2 col-sm-3 col-2 col-md-2 filter-col">
                            <FilterDropdown
                              onApplyFilter={handleApplyFilter}
                              onClearFilter={handleClearFilter}
                              onCloseFilter={handleCloseFilter}
                            >
                              <FilterOption
                                label="Type"
                                selectedOptionName={
                                  selectedFilter?.paymentType
                                    ? selectedFilter?.paymentType?.attributes?.name
                                    : 'All'
                                }
                              >
                                {[
                                  {
                                    id: 1,
                                    attributes: { name: 'Bank Transfer' },
                                    value: 'bank_transfer',
                                  },
                                  {
                                    id: 2,
                                    attributes: { name: 'Charge' },
                                    value: 'charge',
                                  },
                                ]?.map((status) => (
                                  <li
                                    key={status?.id}
                                    onClick={() => {
                                      setSelectedFilter({
                                        ...selectedFilter,
                                        paymentType: status,
                                      });
                                    }}
                                    className={`cursor-pointer bg-titan-water-hover color-blue-active-hover rounded ${
                                      selectedFilter?.paymentType &&
                                      selectedFilter?.paymentType?.id === status?.id &&
                                      'active'
                                    }`}
                                    style={{ padding: '10px', marginBottom: '2px' }}
                                  >
                                    {status?.attributes?.name}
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

                          <div className="col-lg-4 col-10 col-md-5 col-sm-4">
                            <h5 className="fs-13px bg-chat-blue p-3 rounded px-2 justify-content-center d-flex mt-sm-0 mt-4">
                              Total MRC/MRC(Inc) - --- /---
                            </h5>
                          </div>
                          <div className="col-lg-2 col-sm-1 col-md-1 col-2 mt-3 mt-sm-0 text-end d-flex align-items-center justify-content-start justify-content-sm-end justify-content-lg-end">
                            <div className="dropdown">
                              <a
                                href="#/"
                                className="hor-dots ms-0"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                                onClick={(e) => e.preventDefault()}
                              >
                                <img src="/assets/3-dots-horizontal.svg" alt="" />
                              </a>
                              <ul className="dropdown-menu dropdown-menu-group py-2 px-1 mt-1">
                                <li>
                                  <button
                                    type="button"
                                    className="dropdown-item py-2 px-3"
                                    onClick={handleBulkExport}
                                    disabled
                                  >
                                    <img src="/assets/export-black.svg" alt="" /> Export
                                  </button>
                                </li>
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
                                      checked={
                                        mrcListData?.length ===
                                        selectedItemsForBulkSelection?.length
                                      }
                                      onChange={() => {}}
                                    />
                                    <label
                                      className="text-primary mb-0"
                                      htmlFor="groupId"
                                      onClick={() => {
                                        setIsAllSelected(!isAllSelected);
                                      }}
                                    >
                                      Batch
                                    </label>
                                  </div>
                                </th>
                                <th scope="col">Lot MRC</th>
                                <th scope="col">Lot MRC(Inc)</th>
                                <th scope="col">Last Updated</th>
                              </tr>
                            </thead>
                            <tbody>
                              {!pageLoading?.isLoading &&
                                mrcListData?.map((data, index) => (
                                  <CarrierMRCList
                                    key={index}
                                    groupId={data.id}
                                    carrier={`Batch-${data.attributes.lot_id}`}
                                    batchMRC={Number(
                                      data.attributes.monthly_free_usage_amount
                                    ).toFixed(0)}
                                    batchMRCInc={Number(
                                      data.attributes.monthly_recurring_cost
                                    ).toFixed(0)}
                                    createdDate={formatDateTime(data.attributes.updated_at)}
                                    carrierData={data}
                                    setShow={setShow}
                                    formik={formik}
                                    handleBulkSelection={handleBulkSelection}
                                    selectedItemsForBulkAction={selectedItemsForBulkSelection}
                                  />
                                ))}
                            </tbody>
                          </table>
                          {mrcListData?.isLoading && (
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
                          {mrcListData.length === 0 && !pageLoading?.isLoading && (
                            <NoMatchingRecords />
                          )}
                        </div>
                        {mrcListData.length > 0 && !pageLoading?.isLoading && (
                          <Pagination
                            handlePagination={handlePaginationFunction}
                            count={paginationData.count}
                            currentPage={paginationData.current_page}
                            perPage={paginationData.per_page}
                            totalPages={paginationData.total_pages}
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

      <DeleteCallerListModal
        show={show.type === 'delete-carrier' && show.isVisible}
        onClose={() => setShow({ isVisible: false, type: '' })}
        handleDeleteCallerList={handleDetete}
      />
    </>
  );
}

export default CarrierMrcDetails;
