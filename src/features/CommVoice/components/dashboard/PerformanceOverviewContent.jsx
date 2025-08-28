import React, { useState } from 'react';
import PerformanceOverviewGroupContentTable from './PerformanceOverviewGroupContentTable';
import PerformanceOverviewAgentContentTable from './PerformanceOverviewAgentContentTable';
import PerformanceOverviewContentTableOutgoing from './PerformanceOverviewContentTableOutgoing';
import PerformanceOverviewContentTableIncoming from './PerformanceOverviewContentTableIncoming';
import Selectbox from '../../../Subscription/components/Selectbox';
import '../../../../styles/scss/components/dashboard/performance-overview-content.scss';

function PerformanceOverviewContent() {
  const [activeMainTab, setActiveMainTab] = useState('agent');
  const [activeFilterTab, setActiveFilterTab] = useState('overall');
  const [refresh, setRefresh] = useState(false);
  const [globalFilter, setGlobalFilter] = useState({
    selectedAgents: [],
    selectedGroups: [],
    timeGap: 'today_so_far',
  });

  const handleAgentGroupSelectChange = (value) => {
    setGlobalFilter({
      ...globalFilter,
      selectedAgents: value,
    });
  };

  const handleTimeGapSelectChange = (value) => {
    setGlobalFilter({
      ...globalFilter,
      timeGap: value,
    });
  };

  const handleMainTabClick = (tabType) => {
    setActiveMainTab(tabType);
  };

  const handleFilterTabClick = (filterType) => {
    setActiveFilterTab(filterType);
  };

  const handleRefresh = () => {
    setRefresh(!refresh);
  };

  return (
    <div className="bg-white rounded p-4 shadow-2 performance__overview__content">
      <div className="performance__overview__content__header d-flex align-items-center justify-content-between">
        <div>
          <ul className="performance__overview__content__tab__header d-flex align-items-center">
            <li
              className={`fw-500 fs-13px me-4 ${activeMainTab === 'agent' ? 'active' : ''}`}
              onClick={() => handleMainTabClick('agent')}
            >
              Agent Performance
            </li>
            <li
              className={`fw-500 fs-13px ${activeMainTab === 'group' ? 'active' : ''}`}
              onClick={() => handleMainTabClick('group')}
            >
              Group Performance
            </li>
          </ul>
        </div>
        <div
          className={`performance__overview__content__filter__tab__outer ${
            activeMainTab === 'group' ? 'd-none' : ''
          }`}
        >
          <ul className="performance__overview__content__filter__tab d-flex align-items-center ">
            <li
              className={`d-flex align-items-center justify-content-center fs-12px fw-500 ${
                activeFilterTab === 'overall' ? 'active' : ''
              }`}
              onClick={() => handleFilterTabClick('overall')}
            >
              Overall
            </li>
            <li
              className={`d-flex align-items-center justify-content-center fs-12px fw-500 ${
                activeFilterTab === 'incoming' ? 'active' : ''
              }`}
              onClick={() => handleFilterTabClick('incoming')}
            >
              Incoming
            </li>
            <li
              className={`d-flex align-items-center justify-content-center fs-12px fw-500 ${
                activeFilterTab === 'outgoing' ? 'active' : ''
              }`}
              onClick={() => handleFilterTabClick('outgoing')}
            >
              Outgoing
            </li>
          </ul>
        </div>
        <div className="d-flex align-items-center gap-3 performance__overview__content__header__agent__group__select__outer">
          <div className="performance__overview__content__header__agent__group__select">
            <Selectbox
              options={[
                { id: 0, label: 'All Agents', value: 'agents' },
                { id: 1, label: 'All Groups', value: 'groups' },
              ]}
              onChange={(value) => handleAgentGroupSelectChange(value)}
            />
          </div>
          <div className="d-flex align-items-center gap-3 performance__overview__content__header__time__gap__select__outer">
            <div className="performance__overview__content__header__time__gap__select">
              <Selectbox
                options={[
                  { id: 0, label: 'Today so far', value: 'today_so_far' },
                  { id: 1, label: 'after 2 hours', value: 'after_2_hours' },
                  { id: 2, label: 'after 4 hours', value: 'after_4_hours' },
                ]}
                onChange={(value) => handleTimeGapSelectChange(value)}
              />
            </div>
            <div>
              <span
                className="refresh__button d-flex align-items-center justify-content-center"
                onClick={() => handleRefresh()}
              >
                <img src="/dashboard/refresh__icon.svg" alt="" />
              </span>
            </div>
          </div>
        </div>
      </div>
      <div
        className={`performance__overview__agent__content scroll-custom mt-4 ${
          activeMainTab === 'group' ? 'd-none' : ''
        }`}
      >
        <div
          className={`performance__overview__table__overall ${
            activeFilterTab !== 'overall' ? 'd-none' : ''
          }`}
        >
          <PerformanceOverviewAgentContentTable globalFilter={globalFilter} refresh={refresh} />
        </div>
        <div
          className={`performance__overview__table__outgoing ${
            activeFilterTab !== 'outgoing' ? 'd-none' : ''
          }`}
        >
          <PerformanceOverviewContentTableOutgoing globalFilter={globalFilter} refresh={refresh} />
        </div>
        <div
          className={`performance__overview__table__incoming ${
            activeFilterTab !== 'incoming' ? 'd-none' : ''
          }`}
        >
          <PerformanceOverviewContentTableIncoming globalFilter={globalFilter} refresh={refresh} />
        </div>
      </div>
      <div
        className={`performance__overview__group__content mt-4 ${
          activeMainTab === 'agent' ? 'd-none' : ''
        }`}
      >
        <div>
          <PerformanceOverviewGroupContentTable globalFilter={globalFilter} refresh={refresh} />
        </div>
      </div>
    </div>
  );
}

export default PerformanceOverviewContent;
