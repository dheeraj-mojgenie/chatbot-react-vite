import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import FilterDropdown from '../../../../common/components/common/FilterDropdown';
import FilterOption from '../../../../common/components/common/FilterOption';
import SearchWithBorder from '../../../../common/components/common/SearchWithBorder';
import PlanUpdationTable from '../../components/tenant/PlanUpdationTable';
import TenantCreationTable from '../../components/tenant/TenantCreationTable';
import SubscriptionApprovalInvoiceModal from '../../components/tenant/modal/SubscriptionApprovalInvoiceModal';
import PaginationNew from '../../components/tenant/PaginationNew';
import SpinningLoader from '../../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../../common/components/NoMatchingRecords';

function TenantSubscriptionApproval() {
  const [searchTerm, setSearchTerm] = useState('');
  const [tabStatus, setTabStatus] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState({ isVisible: false, type: '' });
  const [page, setPage] = useState(1);
  const [paginatedData, setPaginatedData] = useState({
    planUpdation: {
      data: [],
      includedList: [],
      links: {},
      meta: {},
      isLoading: false,
      isInitialized: false,
    },
    tenantCreation: {
      data: [],
      includedList: [],
      links: {},
      meta: {},
      isLoading: false,
      isInitialized: false,
    },
  });

  const [selectedFilter, setSelectedFilter] = useState({
    isEnable: null,
    tenantId: null,
  });

  const [activeFilter, setActiveFilter] = useState({
    isEnable: '',
    tenantId: '',
  });

  const handlePaginationFunction = (newPage) => {
    setPage(newPage);
  };

  const handleClearFilter = () => {
    setSelectedFilter({
      isEnable: null,
      tenantId: null,
    });
    setActiveFilter({
      isEnable: '',
      tenantId: '',
    });
    setPage(1);
  };

  const handleCloseFilter = () => {
    setSelectedFilter({
      isEnable: null,
      tenantId: null,
    });
    setActiveFilter({
      isEnable: '',
      tenantId: '',
    });
  };

  const handleApplyFilter = () => {
    const { isEnable, tenantId } = selectedFilter;
    setActiveFilter({
      ...activeFilter,
      isEnable: isEnable?.value ?? '',
      tenantId: tenantId?.value ?? '',
    });
    setPage(1);
  };

  const handleTabChange = (newTabStatus) => {
    setTabStatus(newTabStatus);
    setPage(1);
  };

  const fetchPlanUpdationData = async () => {
    try {
      setPaginatedData((prev) => ({
        ...prev,
        planUpdation: { ...prev.planUpdation, isLoading: true },
      }));
      // const response = await planUpdationList(activeFilter?.tenantId,
      //  activeFilter?.isEnable, page);
      const response = { data: [], includedList: [], meta: {} };
      setPaginatedData((prev) => ({
        ...prev,
        planUpdation: {
          data: response?.data || [],
          includedList: response?.includedList || [],
          links: response?.links || {},
          meta: response?.meta || {},
          isLoading: false,
          isInitialized: true,
        },
      }));
    } catch (error) {
      setPaginatedData((prev) => ({
        ...prev,
        planUpdation: { ...prev.planUpdation, isLoading: false, isInitialized: true },
      }));
    }
  };

  const fetchTenantCreationData = async () => {
    try {
      setPaginatedData((prev) => ({
        ...prev,
        tenantCreation: { ...prev.tenantCreation, isLoading: true },
      }));
      // const response = await tenantCreationList(
      //   activeFilter?.tenantId,
      //   activeFilter?.isEnable,
      //   page
      // );
      const response = { data: [], includedList: [], meta: {} };
      setPaginatedData((prev) => ({
        ...prev,
        tenantCreation: {
          data: response?.data || [],
          includedList: response?.includedList || [],
          links: response?.links || {},
          meta: response?.meta || {},
          isLoading: false,
          isInitialized: true,
        },
      }));
    } catch (error) {
      setPaginatedData((prev) => ({
        ...prev,
        tenantCreation: { ...prev.tenantCreation, isLoading: false, isInitialized: true },
      }));
    }
  };

  useEffect(() => {
    const initializeData = async () => {
      await Promise.all([fetchPlanUpdationData(), fetchTenantCreationData()]);
    };
    initializeData();
  }, []);

  useEffect(() => {
    if (tabStatus && paginatedData.planUpdation.isInitialized) {
      fetchPlanUpdationData();
    } else if (!tabStatus && paginatedData.tenantCreation.isInitialized) {
      fetchTenantCreationData();
    }
  }, [activeFilter?.tenantId, activeFilter?.isEnable, page]);

  const getCurrentTabData = () => {
    if (tabStatus) {
      return {
        data: paginatedData.planUpdation.data,
        meta: paginatedData.planUpdation.meta,
        isLoading: paginatedData.planUpdation.isLoading,
        isInitialized: paginatedData.planUpdation.isInitialized,
      };
    }
    return {
      data: paginatedData.tenantCreation.data,
      meta: paginatedData.tenantCreation.meta,
      isLoading: paginatedData.tenantCreation.isLoading,
      isInitialized: paginatedData.tenantCreation.isInitialized,
    };
  };

  const currentTabData = getCurrentTabData();

  return (
    <>
      <div className="d-lg-flex align-items-center justify-content-between d-none">
        <div className="d-flex align-items-center gap-5">
          <h4 className="fs-15px fw-500 m-0">Activity Log</h4>
          <div>
            <div className="d-flex align-items-center gap-2">
              <button
                type="button"
                className={`subscription-approval-tab-btn text-capitalize px-3 py-2 rounded fs-13px fw-normal ${
                  tabStatus === true ? 'active' : ''
                }`}
                onClick={() => handleTabChange(true)}
              >
                Plan updation
              </button>
              <button
                type="button"
                className={`subscription-approval-tab-btn text-capitalize px-3 py-2 rounded fs-13px fw-normal ${
                  tabStatus === false ? 'active' : ''
                }`}
                onClick={() => handleTabChange(false)}
              >
                Tenant Creation
              </button>
            </div>
          </div>
        </div>
        <div className="d-flex align-items-center gap-3">
          <div style={{ width: '200px' }}>
            <SearchWithBorder
              placeholderText="Search..."
              onChange={(e) => {
                setSearchTerm(e.target.value);
              }}
              clearBtn={() => {
                setSearchTerm('');
              }}
              searchTerm={searchTerm || ''}
            />
          </div>
          <div>
            <FilterDropdown
              onApplyFilter={handleApplyFilter}
              onClearFilter={handleClearFilter}
              onCloseFilter={handleCloseFilter}
            >
              <FilterOption
                label="Tenants"
                selectedOptionName={
                  selectedFilter?.tenantId ? selectedFilter?.tenantId?.attributes?.name : 'All'
                }
              >
                {[
                  { id: 1, attributes: { name: 'All Tenants' }, value: 'All Tenants' },
                  { id: 2, attributes: { name: 'Tenant 1' }, value: 'Tenant 1' },
                  { id: 3, attributes: { name: 'Tenant 2' }, value: 'Tenant 2' },
                ]?.map((group) => (
                  <li
                    key={group?.id}
                    onClick={() => {
                      setSelectedFilter({
                        ...selectedFilter,
                        tenantId: group,
                      });
                    }}
                    className={`cursor-pointer bg-titan-water-hover
                   color-blue-active-hover rounded ${
                     selectedFilter?.tenantId && selectedFilter?.tenantId?.id === group?.id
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
        </div>
      </div>
      <div className="d-lg-none">
        <div className="mb-3">
          <h4 className="fs-15px fw-500 m-0 d-flex align-items-center gap-3">
            <Link
              to="/comm-admin-centre/tenant-sidebar-mobile"
              className="boxed-icon d-lg-none"
              id="back-button"
            >
              <img src="/sub-and-billing/arrow-left-with-tail.svg" alt="" />
            </Link>
            <span>Activity Log</span>
          </h4>
        </div>
        <div className="d-block">
          <div className="d-flex align-items-center gap-3">
            <div className="w-100">
              <SearchWithBorder
                placeholderText="Search..."
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                }}
                clearBtn={() => {
                  setSearchTerm('');
                }}
                searchTerm={searchTerm || ''}
              />
            </div>
            <div className="text-end" style={{ width: '48px' }}>
              <FilterDropdown
                onApplyFilter={handleApplyFilter}
                onClearFilter={handleClearFilter}
                onCloseFilter={handleCloseFilter}
              >
                <FilterOption
                  label="Tenants"
                  selectedOptionName={
                    selectedFilter?.tenantId ? selectedFilter?.tenantId?.attributes?.name : 'All'
                  }
                >
                  {[
                    { id: 1, attributes: { name: 'All Tenants' }, value: 'All Tenants' },
                    { id: 2, attributes: { name: 'Tenant 1' }, value: 'Tenant 1' },
                    { id: 3, attributes: { name: 'Tenant 2' }, value: 'Tenant 2' },
                  ]?.map((group) => (
                    <li
                      key={group?.id}
                      onClick={() => {
                        setSelectedFilter({
                          ...selectedFilter,
                          tenantId: group,
                        });
                      }}
                      className={`cursor-pointer bg-titan-water-hover
                   color-blue-active-hover rounded ${
                     selectedFilter?.tenantId && selectedFilter?.tenantId?.id === group?.id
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
          </div>
        </div>
        <div className="mt-2">
          <div className="d-flex align-items-center gap-2">
            <button
              type="button"
              className={`subscription-approval-tab-btn text-capitalize px-3 py-2 rounded fs-13px fw-normal ${
                tabStatus === true ? 'active' : ''
              }`}
              onClick={() => handleTabChange(true)}
            >
              Plan updation
            </button>
            <button
              type="button"
              className={`subscription-approval-tab-btn text-capitalize px-3 py-2 rounded fs-13px fw-normal ${
                tabStatus === false ? 'active' : ''
              }`}
              onClick={() => handleTabChange(false)}
            >
              Tenant Creation
            </button>
          </div>
        </div>
      </div>

      <div className="mt-3">
        {currentTabData.isLoading ? (
          <div
            style={{
              width: '100%',
              height: 'max-content',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              marginTop: '5rem',
            }}
          >
            <SpinningLoader />
          </div>
        ) : (
          <>
            {tabStatus === true && (
              <PlanUpdationTable
                data={paginatedData?.planUpdation?.data}
                setIsModalOpen={setIsModalOpen}
              />
            )}
            {tabStatus === false && (
              <TenantCreationTable
                data={paginatedData?.tenantCreation?.data}
                setIsModalOpen={setIsModalOpen}
              />
            )}
            {currentTabData.isInitialized && currentTabData.data?.length === 0 && (
              <NoMatchingRecords title="No Data" />
            )}
          </>
        )}
      </div>

      <div className="mt-2">
        {!currentTabData.isLoading && currentTabData.meta?.pagination?.total > 0 && (
          <PaginationNew
            handlePagination={handlePaginationFunction}
            currentPage={currentTabData.meta?.pagination?.current_page}
            totalPages={currentTabData.meta?.pagination?.total_pages}
            count={currentTabData.meta?.pagination?.per_page}
          />
        )}
      </div>
      <SubscriptionApprovalInvoiceModal
        isVisible={isModalOpen.isVisible}
        onClose={() => setIsModalOpen({ isVisible: false, type: '' })}
      />
    </>
  );
}

export default TenantSubscriptionApproval;
