import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SearchWithBorder from '../../../../common/components/common/SearchWithBorder';
import FilterDropdown from '../../../../common/components/common/FilterDropdown';
import FilterOption from '../../../../common/components/common/FilterOption';
import '../../../../styles/scss/pages/campaigns-agent/campaigns-agent.scss';
import '../../../../styles/scss/pages/campaigns/campaign__scroll.scss';
import '../../../../styles/scss/pages/tenant/button.scss';
import '../../../../styles/scss/components/custom-toast.scss';
import '../../../../styles/scss/pages/tenant/tenant.scss';

function TenantConfiguration() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isUpgradeImmediate, setIsUpgradeImmediate] = useState(true);
  const [isDowngradeImmediate, setIsDowngradeImmediate] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState({
    isEnable: null,
    tenantId: null,
  });

  const [activeFilter, setActiveFilter] = useState({
    isEnable: '',
    tenantId: '',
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
    <>
      <div className="d-lg-flex align-items-center justify-content-between">
        <div>
          <h4 className="fs-15px fw-500 m-0 d-flex align-items-center gap-3">
            <Link
              to="/comm-admin-centre/tenant-sidebar-mobile"
              className="boxed-icon d-lg-none"
              id="back-button"
            >
              <img src="/sub-and-billing/arrow-left-with-tail.svg" alt="" />
            </Link>
            <span>Configuration</span>
          </h4>
        </div>
        <div>
          <div className="d-flex align-items-center gap-3 w-100 mt-lg-0 mt-3">
            <div className="configuration-search">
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
            <div className="tenant-filter-outer">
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
      <div className="mt-3 p-30px rounded-2" style={{ border: '1px solid #BABABA' }}>
        <h4 className="mb-4 fs-14px fw-500">Plan Activation</h4>
        <div>
          <h4 className="fs-13px fw-500 mb-2">Plan Upgrade</h4>
          <div className="d-flex align-items-lg-center flex-wrap">
            <div style={{ width: '100%', maxWidth: '350px' }}>
              <p className="fs-13px m-0 text-secondary">When the new plan get active on upgrade</p>
            </div>
            <div className="d-flex align-items-center gap-5">
              <div>
                <div className="">
                  <input
                    id="upgrade-radio-1"
                    className="gs-radio"
                    name="upgrade-radio"
                    type="radio"
                    checked={isUpgradeImmediate}
                    onChange={() => setIsUpgradeImmediate(true)}
                  />
                  <label htmlFor="upgrade-radio-1" className="radio-tick-label text-primary">
                    Immediate
                  </label>
                </div>
              </div>
              <div>
                <div className="">
                  <input
                    id="upgrade-radio-2"
                    className="gs-radio"
                    name="upgrade-radio"
                    type="radio"
                    checked={!isUpgradeImmediate}
                    onChange={() => setIsUpgradeImmediate(false)}
                  />
                  <label htmlFor="upgrade-radio-2" className="radio-tick-label text-primary">
                    On Next Billing Cycle
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-4">
          <h4 className="fs-13px fw-500 mb-2">Plan Downgrade</h4>
          <div className="d-flex align-items-lg-center flex-wrap">
            <div style={{ width: '100%', maxWidth: '350px' }}>
              <p className="fs-13px m-0 text-secondary">
                When the new plan get active on downgrade
              </p>
            </div>
            <div className="d-flex align-items-center gap-5">
              <div>
                <div className="">
                  <input
                    id="downgrade-radio-1"
                    className="gs-radio"
                    name="downgrade-radio"
                    type="radio"
                    checked={isDowngradeImmediate}
                    onChange={() => setIsDowngradeImmediate(true)}
                  />
                  <label htmlFor="downgrade-radio-1" className="radio-tick-label text-primary">
                    Immediate
                  </label>
                </div>
              </div>
              <div>
                <div className="">
                  <input
                    id="downgrade-radio-2"
                    className="gs-radio"
                    name="downgrade-radio"
                    type="radio"
                    checked={!isDowngradeImmediate}
                    onChange={() => setIsDowngradeImmediate(false)}
                  />
                  <label htmlFor="downgrade-radio-2" className="radio-tick-label text-primary">
                    On Next Billing Cycle
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default TenantConfiguration;
