import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SearchWithBorder from '../../../../TeamInbox/components/SearchWithBorder';
import FilterDropdown from '../../../../../common/components/common/FilterDropdown';
import FilterOption from '../../../../../common/components/common/FilterOption';

function ChannelDidNumberHeader({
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

  const resetFilters = () => {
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

  const AllNumberTabClick = () => {
    setActiveTab('allNumbers');
  };

  const ViewByCatagoryTabClick = () => {
    setActiveTab('viewByCategory');
  };

  return (
    <>
      <div className="d-lg-flex align-items-center justify-content-between d-none">
        <div className="d-flex align-items-center gap-5">
          <h4 className="fs-15px fw-500 m-0 d-flex align-items-center gap-3">
            <Link to="/comm-admin-centre/channel-mobile-sidebar" className="boxed-icon d-lg-none">
              <img src="/sub-and-billing/arrow-left-with-tail.svg" alt="" />
            </Link>
            <span>DID Numbers</span>
          </h4>
          <div>
            <div className="d-flex align-items-center gap-2">
              <button
                type="button"
                className={`campaign-agent-tab-btn text-capitalize px-3 py-2 rounded fs-13px fw-normal ${
                  activeTab === 'allNumbers' ? 'active' : ''
                }`}
                onClick={AllNumberTabClick}
              >
                All Numbers
              </button>
              <button
                type="button"
                className={`campaign-agent-tab-btn text-capitalize px-3 py-2 rounded fs-13px fw-normal ${
                  activeTab === 'viewByCategory' ? 'active' : ''
                }`}
                onClick={ViewByCatagoryTabClick}
              >
                View by Category
              </button>
            </div>
          </div>
        </div>
        <div className="d-flex align-items-center gap-4">
          <div>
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
              onClearFilter={resetFilters}
              onCloseFilter={resetFilters}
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
      <div className="d-lg-none d-block">
        <div>
          <h4 className="fs-15px fw-500 m-0 d-flex align-items-center gap-3 mb-3">
            <Link
              to="/comm-admin-centre/channel-mobile-sidebar"
              className="boxed-icon d-lg-none"
              id="back-button"
            >
              <img src="/sub-and-billing/arrow-left-with-tail.svg" alt="" />
            </Link>
            <span>DID Numbers</span>
          </h4>
        </div>
        <div className="">
          <div className="mb-3 d-flex align-items-center gap-3">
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
            <div className="text-right" style={{ width: '48px' }}>
              <FilterDropdown
                onApplyFilter={handleApplyFilter}
                onClearFilter={resetFilters}
                onCloseFilter={resetFilters}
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
        <div>
          <div className="d-flex align-items-center gap-2 flex-wrap">
            <button
              type="button"
              className={`campaign-agent-tab-btn text-capitalize px-3 py-2 rounded fs-13px fw-normal ${
                activeTab === 'allNumbers' ? 'active' : ''
              }`}
              onClick={AllNumberTabClick}
            >
              All Numbers
            </button>
            <button
              type="button"
              className={`campaign-agent-tab-btn text-capitalize px-3 py-2 rounded fs-13px fw-normal ${
                activeTab === 'viewByCategory' ? 'active' : ''
              }`}
              onClick={ViewByCatagoryTabClick}
            >
              View by Category
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default ChannelDidNumberHeader;
