import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import FilterDropdown from '../../../../common/components/common/FilterDropdown';
import FilterOption from '../../../../common/components/common/FilterOption';
import UsageSummaryTable from '../../components/tenant/UsageSummaryTable';
import PaginationNew from '../../components/tenant/PaginationNew';
import SelectBoxNew from '../../../CommVoice/components/SelectBoxNew';
import SpinningLoader from '../../../../common/components/Loader/SpinningLoader';
import NoMatchingRecords from '../../../../common/components/NoMatchingRecords';

function TenantUsageSummary() {
  const [selectedFilter, setSelectedFilter] = useState({
    isEnable: null,
    tenantId: null,
  });
  const [activeFilter, setActiveFilter] = useState({
    isEnable: '',
    tenantId: '',
  });
  const [page, setPage] = useState(1);
  const [paginatedData, setPaginatedData] = useState({
    data: [],
    includedList: [],
    links: {},
    meta: {},
    isLoading: false,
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
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setPaginatedData((prev) => ({ ...prev, isLoading: true }));
        const response = { data: [], includedList: [], meta: {} };
        setPaginatedData({
          data: response?.data || {},
          includedList: response?.includedList || [],
          links: response?.links || {},
          meta: response?.meta || {},
          isLoading: false,
        });
      } catch (error) {
        setPaginatedData((prev) => ({ ...prev, isLoading: false }));
      }
    };

    fetchData();
  }, [activeFilter?.tenantId, activeFilter?.isEnable, page]);

  return (
    <>
      <div className="d-lg-flex d-none align-items-center justify-content-between">
        <div>
          <h4 className="m-0 fs-15px fw-500">Usage Summary</h4>
        </div>
        <div>
          <div className="d-flex align-items-center gap-3">
            <div style={{ width: '259px' }}>
              <SelectBoxNew
                options={['Starstruk solutions', 'Tenant 1', 'Tenant 2']}
                onSelect={() => {}}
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
      </div>
      <div className="d-lg-none d-block">
        <div className="mb-3">
          <h4 className="fs-15px fw-500 m-0 d-flex align-items-center gap-3">
            <Link
              to="/comm-admin-centre/tenant-sidebar-mobile"
              className="boxed-icon d-lg-none"
              id="back-button"
            >
              <img src="/sub-and-billing/arrow-left-with-tail.svg" alt="" />
            </Link>
            <span>Usage Summary</span>
          </h4>
        </div>
        <div>
          <div className="w-100 d-flex align-items-center">
            <div className="w-100">
              <SelectBoxNew options={['Starstruk solutions']} onSelect={() => {}} />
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
      </div>
      <div className="mt-3">
        {!paginatedData?.isLoading && <UsageSummaryTable data={paginatedData?.data} />}
        {paginatedData?.isLoading && (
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
        )}
      </div>
      {!paginatedData?.isLoading && paginatedData.data?.length === 0 && (
        <NoMatchingRecords title="No Data" />
      )}

      <div className="mt-2">
        {!paginatedData?.isLoading && paginatedData?.meta?.pagination?.total > 0 && (
          <PaginationNew
            handlePagination={handlePaginationFunction}
            currentPage={paginatedData.meta?.pagination?.current_page}
            totalPages={paginatedData.meta?.pagination?.total_pages}
            count={paginatedData.meta?.pagination?.per_page}
          />
        )}
      </div>
    </>
  );
}

export default TenantUsageSummary;
