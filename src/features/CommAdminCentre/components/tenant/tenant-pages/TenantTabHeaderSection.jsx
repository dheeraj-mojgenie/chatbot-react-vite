import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import FilterDropdown from '../../../../../common/components/common/FilterDropdown';
import FilterOption from '../../../../../common/components/common/FilterOption';
import SearchWithBorder from '../../../../../common/components/common/SearchWithBorder';

function TenantTabHeaderSection({
  activeTab,
  setActiveTab,
  searchTerm,
  setSearchTerm,
  activeFilter,
  setActiveFilter,
}) {
  const [selectedFilter, setSelectedFilter] = useState({
    isEnable: null,
    tenantId: null,
  });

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

  return (
    <div>
      <div className="d-flex align-items-center justify-content-between">
        <div className="d-flex align-items-center gap-5">
          <div>
            <h4 className="fs-15px fw-500 m-0 d-flex align-items-center gap-3">
              <Link
                to="/comm-admin-centre/tenant-sidebar-mobile"
                type="button"
                className="boxed-icon d-lg-none"
              >
                <img src="/sub-and-billing/arrow-left-with-tail.svg" alt="" />
              </Link>
              <span>Tenants</span>
            </h4>
          </div>
          <div className="d-lg-block d-none">
            <div className="d-flex align-items-center gap-2">
              <button
                type="button"
                className={`campaign-agent-tab-btn text-capitalize px-3 py-2 rounded fs-13px fw-normal ${
                  activeTab === 'all' ? 'active' : ''
                }`}
                onClick={() => setActiveTab('all')}
              >
                All
              </button>
              <button
                type="button"
                className={`campaign-agent-tab-btn text-capitalize px-3 py-2 rounded fs-13px fw-normal ${
                  activeTab === 'favourites' ? 'active' : ''
                }`}
                onClick={() => setActiveTab('favourites')}
              >
                Favourites
              </button>
              <button
                type="button"
                className={`campaign-agent-tab-btn text-capitalize px-3 py-2 rounded fs-13px fw-normal ${
                  activeTab === 'restricted' ? 'active' : ''
                }`}
                onClick={() => setActiveTab('restricted')}
              >
                Restricted
              </button>
            </div>
          </div>
        </div>
        <div className="d-flex align-items-center gap-3 d-lg-flex d-none">
          <div style={{ width: '300px' }}>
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
              {/* <FilterOption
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
              </FilterOption> */}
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
      <div className="d-lg-none d-block mt-3">
        <div className="d-flex align-items-center gap-2">
          <div className="w-100">
            <SearchWithBorder
              placeholderText="Search Batch"
              onChange={(e) => {
                setSearchTerm(e.target.value);
              }}
              clearBtn={() => {
                setSearchTerm('');
              }}
              searchTerm={searchTerm || ''}
            />
          </div>
          <div style={{ width: '48px', textAlign: 'right' }}>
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
        <div className="d-flex align-items-center gap-2 mt-3">
          <button
            type="button"
            className={`campaign-agent-tab-btn text-capitalize px-3 py-2 rounded fs-13px fw-normal ${
              activeTab === 'all' ? 'active' : ''
            }`}
            onClick={() => setActiveTab('all')}
          >
            All
          </button>
          <button
            type="button"
            className={`campaign-agent-tab-btn text-capitalize px-3 py-2 rounded fs-13px fw-normal ${
              activeTab === 'favourites' ? 'active' : ''
            }`}
            onClick={() => setActiveTab('favourites')}
          >
            Favourites
          </button>
          <button
            type="button"
            className={`campaign-agent-tab-btn text-capitalize px-3 py-2 rounded fs-13px fw-normal ${
              activeTab === 'restricted' ? 'active' : ''
            }`}
            onClick={() => setActiveTab('restricted')}
          >
            Restricted
          </button>
        </div>
      </div>
    </div>
  );
}

export default TenantTabHeaderSection;
