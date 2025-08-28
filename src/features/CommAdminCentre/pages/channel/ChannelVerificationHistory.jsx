import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import VerificationHistoryTable from '../../components/channels/verification-history/VerificationHistoryTable';
import SearchWithBorder from '../../../../common/components/common/SearchWithBorder';
import FilterDropdown from '../../../../common/components/common/FilterDropdown';
import FilterOption from '../../../../common/components/common/FilterOption';
import PaginationNew from '../../components/tenant/PaginationNew';

function ChannelVerificationHistory() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState({
    isEnable: null,
    tenantId: null,
  });
  const [activeFilter, setActiveFilter] = useState({
    isEnable: '',
    tenantId: '',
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

  return (
    <>
      <div className="d-block d-lg-flex align-items-center justify-content-between">
        <div className="mb-3 mb-lg-0">
          <h4 className="fs-15px fw-500 m-0 d-flex align-items-center gap-3">
            <Link to="/comm-admin-centre/channel-mobile-sidebar" className="boxed-icon d-lg-none">
              <img src="/sub-and-billing/arrow-left-with-tail.svg" alt="" />
            </Link>
            <span>Verification History</span>
          </h4>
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
      <div className="mt-3">
        <VerificationHistoryTable />
      </div>
      <div className="mt-2">
        <PaginationNew />
      </div>
    </>
  );
}

export default ChannelVerificationHistory;
