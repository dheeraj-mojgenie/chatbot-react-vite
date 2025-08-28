import React, { useState } from 'react';
import AgentGroupActivitySection from './AgentGroupActivitySection';
import ActivitySummarySection from './ActivitySummarySection';
import PerformanceOverviewContent from './PerformanceOverviewContent';
import Selectbox from '../../../Subscription/components/Selectbox';
import '../../../../styles/scss/components/dashboard/dashboard-tab.scss';

function DashboardTab({ children }) {
  const [activeTab, setActiveTab] = useState('live');

  const handleTabClick = (tabType) => {
    setActiveTab(tabType);
  };

  return (
    <div className="dashboard__tab__outer">
      <div className="rounded shadow-3 bg-white p-3 d-flex align-items-center justify-content-center position-relative dashboard__tab__inner">
        <ul className="dashboard__tab__header d-flex align-items-center justify-content-center">
          <li
            className={`fs-14px fw-500 cursor-pointer dashboard__tab__header__item ${
              activeTab === 'live' ? 'active' : ''
            }`}
            onClick={() => handleTabClick('live')}
          >
            Live Dashboard
          </li>
          <li
            className={`fs-14px fw-500 cursor-pointer dashboard__tab__header__item ${
              activeTab === 'performance' ? 'active' : ''
            }`}
            onClick={() => handleTabClick('performance')}
          >
            Performance Overview
          </li>
        </ul>
        <div
          className={`dashboard__tab__selectbox__outer ${
            activeTab === 'performance' ? 'd-none' : ''
          }`}
        >
          <Selectbox
            options={[
              { id: 0, label: 'All Groups', value: '' },
              { id: 1, label: 'Groups 1', value: 'groups_1' },
              { id: 2, label: 'Groups 2', value: 'groups_2' },
              { id: 3, label: 'Groups 3', value: 'groups_3' },
            ]}
          />
        </div>
      </div>
      <div className="dashboard__content__outer mt-3">
        <div className={`live__dashboard__content ${activeTab === 'performance' ? 'd-none' : ''}`}>
          <div className="row">
            <div className="col-lg-8 ">
              <div className="dashboard-scroll-box">
                {children}
                <div className="row mt-3">
                  <div className="col-lg-12">
                    <AgentGroupActivitySection />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 ps-lg-1">
              <div className="dashboard-scroll-box">
                <ActivitySummarySection />
              </div>
            </div>
          </div>
        </div>
        <div className={`performance__overview__content ${activeTab === 'live' ? 'd-none' : ''}`}>
          <PerformanceOverviewContent />
        </div>
      </div>
    </div>
  );
}

export default DashboardTab;
