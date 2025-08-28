/* eslint-disable implicit-arrow-linebreak */
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SearchWithBorder from '../../../../common/components/common/SearchWithBorder';
import FilterDropdown from '../../../../common/components/common/FilterDropdown';
import FilterOption from '../../../../common/components/common/FilterOption';
import '../../../../styles/scss/pages/tenant/tenant-tab-header.scss';

function KycApprovalHeader({
  activeTab,
  setActiveTab,
  searchTerm,
  setSearchTerm,
  activeFilter,
  setActiveFilter,
}) {
  const [selectedFilter, setSelectedFilter] = useState({
    isEnable: null,
  });

  const handleClearFilter = () => {
    setSelectedFilter({
      isEnable: null,
    });
    setActiveFilter({
      isEnable: '',
    });
  };

  const handleCloseFilter = () => {
    setSelectedFilter({
      isEnable: null,
    });
    setActiveFilter({
      isEnable: '',
    });
  };

  const handleApplyFilter = () => {
    const { isEnable } = selectedFilter;
    setActiveFilter({
      ...activeFilter,
      isEnable: isEnable?.value ?? '',
    });
  };

  const handleTabClick = (tabName) => {
    setActiveTab(tabName);
  };

  const getTabClass = (tabName) =>
    `kyc-approval-tab-btn text-capitalize px-3 py-2 rounded fs-13px fw-normal ${
      activeTab === tabName ? 'active' : ''
    }`;

  const renderTabs = () => (
    <div className="d-flex align-items-center gap-2 flex-wrap">
      {[
        { name: 'all', label: 'All' },
        { name: 'pending', label: 'Pending' },
        { name: 'verified', label: 'Verified' },
        { name: 'rejected', label: 'Rejected' },
      ].map((tab) => (
        <button
          key={tab.name}
          type="button"
          className={getTabClass(tab.name)}
          onClick={() => handleTabClick(tab.name)}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );

  return (
    <>
      <div className="d-lg-flex justify-content-between align-items-center gap-3 d-none">
        <div className="d-flex align-items-center gap-5">
          <h4 className="fs-15px fw-500 m-0">KYC Approval</h4>
          <div>{renderTabs()}</div>
        </div>

        <div>
          <div className="d-flex align-items-center gap-3">
            <div>
              <SearchWithBorder
                placeholderText="Search..."
                onChange={(e) => setSearchTerm(e.target.value)}
                clearBtn={() => setSearchTerm('')}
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
      <div className="d-block d-lg-none">
        <div className="mb-3">
          <h4 className="fs-15px fw-500 m-0 d-flex align-items-center gap-3">
            <Link to="/comm-admin-centre/tenant-sidebar-mobile" className="boxed-icon d-lg-none">
              <img src="/sub-and-billing/arrow-left-with-tail.svg" alt="" />
            </Link>
            <span>KYC Approval</span>
          </h4>
        </div>
        <div className="w-100 mb-3">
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
            <div style={{ width: '48px', textAlign: 'right' }}>
              <FilterDropdown
                onApplyFilter={handleApplyFilter}
                onClearFilter={handleClearFilter}
                onCloseFilter={handleCloseFilter}
              >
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
        <div className="w-100 mb-3">{renderTabs()}</div>
      </div>
    </>
  );
}

export default KycApprovalHeader;
