import React, { useState } from 'react';
import IncommingActivityContent from './IncommingActivityContent';
import OutgoingActivityContent from './OutgoingActivityContent';
import Selectbox from '../../../Subscription/components/Selectbox';
import '../../../../styles/scss/components/dashboard/activity-summary.scss';

function ActivitySummarySection() {
  const [activeToggle, setActiveToggle] = useState('incoming');
  const [refresh, setRefresh] = useState(false);

  const handleToggleClick = (toggleType) => {
    setActiveToggle(toggleType);
  };

  const handleRefresh = () => {
    setRefresh(!refresh);
  };

  return (
    <div className="bg-white rounded shadow-3 rounded p-4 activity__summary__outer mt-lg-0 mt-3">
      <div className="d-flex align-items-center justify-content-between">
        <div>
          <span className="fs-14px fw-500">Activity Summary</span>
        </div>
        <div>
          <div
            className="refresh__btn d-flex align-items-center justify-content-center cursor-pointer"
            data-bs-toggle="tooltip"
            data-bs-placement="top"
            title="Refresh"
            onClick={() => handleRefresh()}
          >
            <img src="/dashboard/refresh__icon.svg" alt="" />
          </div>
        </div>
      </div>
      <div className="d-flex align-items-center justify-content-between flex-wrap gap-3 mt-3">
        <div className="incomming__outgoing__toggle__outer">
          <ul className="incomming__outgoing__toggle">
            <li
              className={`fs-12px fw-500 ${activeToggle === 'incoming' ? 'active' : ''}`}
              onClick={() => handleToggleClick('incoming')}
            >
              Incoming
            </li>
            <li
              className={`fs-12px fw-500 ${activeToggle === 'outgoing' ? 'active' : ''}`}
              onClick={() => handleToggleClick('outgoing')}
            >
              Outgoing
            </li>
          </ul>
        </div>
        <div className="activity__summery__selectbox__wrapper">
          <Selectbox
            options={[
              { id: 0, label: 'Today so far', value: 'today_so_far' },
              { id: 1, label: 'After 2 hours', value: 'after_2_hours' },
              { id: 2, label: 'After 4 hours', value: 'after_4_hours' },
              { id: 3, label: 'After 8 hours', value: 'after_8_hours' },
            ]}
          />
        </div>
      </div>
      <div
        className={`incomming__activity__content mt-2 ${
          activeToggle === 'outgoing' ? 'd-none' : ''
        }`}
      >
        <IncommingActivityContent refresh={refresh} />
      </div>
      <div
        className={`outgoing__activity__content mt-2 ${
          activeToggle === 'incoming' ? 'd-none' : ''
        }`}
      >
        <OutgoingActivityContent refresh={refresh} />
      </div>
    </div>
  );
}

export default ActivitySummarySection;
