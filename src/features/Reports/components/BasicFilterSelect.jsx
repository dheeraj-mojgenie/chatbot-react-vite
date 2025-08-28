import React, { useState } from 'react';
import '../../../styles/scss/pages/analytics-dashboard/page-filter.scss';
import { basicFilterTypes } from '../data';
import DurationFilter from './FilterComponents/DurationFilter';
import HoldTimeFilter from './FilterComponents/HoldTimeFilter';
import NumberFilter from './FilterComponents/NumberFilter';
import DirectionFilter from './FilterComponents/DirectionFilter';
import TypeFilter from './FilterComponents/TypeFilter';
import HandlingTimeFilter from './FilterComponents/HandlingTimeFilter';
import ACWTimeFilter from './FilterComponents/ACWTimeFilter';
import TransfferedFilter from './FilterComponents/TransfferedFilter';
import WaitTimeFilter from './FilterComponents/WaitTimeFilter';
import AbandonmentReasonFilter from './FilterComponents/AbandonmentReasonFilter';
import CustomerNumberFilter from './FilterComponents/CustomerNumberFilter';
import BusinessHoursFilter from './FilterComponents/BusinessHoursFilter';
import SpeedToAnswerFilter from './FilterComponents/SpeedToAnswerFilter';
import TimeToAnswerFilter from './FilterComponents/TimeToAnswerFilter';
import TransferTypFilter from './FilterComponents/TransferTypFilter';
import SlaBreachedFilter from './FilterComponents/SlaBreachedFilter';
import CallbackFlagFilter from './FilterComponents/CallbackFlagFilter';
import TimeToCallbackFilter from './FilterComponents/TimeToCallbackFilter';
import TeamsFilter from './FilterComponents/TeamsFilter';
import AgentsFilter from './FilterComponents/AgentsFilter';
import TimePeriodFilter from './FilterComponents/TimePeriodFilter';

function BasicFilterSelect({ name = '' }) {
  const [timePeriodType, setTtimePeriodType] = useState();

  return (
    <div
      className={`basic__filter__select form-control bg-white px-2 d-flex align-items-center gap-2 flex-wrap ${name}`}
    >
      <div className="dropdown dropdown__one">
        <div
          className="dropdown__trigger py-1 px-2 d-inline-flex align-items-center gap-2 rounded bg-seaShell cursor-pointer"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <span className="fs-13px">
            {timePeriodType?.title ? timePeriodType?.title : timePeriodType?.label || 'Time period'}
          </span>
          <img src="/analytics__images/arrow__down.svg" alt="" />
        </div>
        <ul
          className="dropdown-menu first__select__menu scroll-custom"
          aria-labelledby="dropdownMenuButton1"
          style={{ height: '200px' }}
        >
          {basicFilterTypes.map((e) => (
            <li
              key={e.id}
              onClick={() => {
                setTtimePeriodType(e);
              }}
            >
              <span className="dropdown-item">{e.label}</span>
            </li>
          ))}
        </ul>
      </div>
      {timePeriodType?.type === 'duration' && <DurationFilter />}
      {timePeriodType?.type === 'hold-time' && <HoldTimeFilter />}
      {timePeriodType?.type === 'number' && <NumberFilter />}
      {timePeriodType?.type === 'direction' && <DirectionFilter />}
      {timePeriodType?.type === 'type' && <TypeFilter />}
      {timePeriodType?.type === 'handling-time' && <HandlingTimeFilter />}
      {timePeriodType?.type === 'average-call-waiting-time' && <ACWTimeFilter />}
      {timePeriodType?.type === 'transffered' && <TransfferedFilter />}
      {timePeriodType?.type === 'wait-time' && <WaitTimeFilter />}
      {timePeriodType?.type === 'abandonment-reason' && <AbandonmentReasonFilter />}
      {timePeriodType?.type === 'customer-number' && <CustomerNumberFilter />}
      {timePeriodType?.type === 'business-hours' && <BusinessHoursFilter />}
      {timePeriodType?.type === 'speed-to-answer' && <SpeedToAnswerFilter />}
      {timePeriodType?.type === 'time-to-answer' && <TimeToAnswerFilter />}
      {timePeriodType?.type === 'transfer-type' && <TransferTypFilter />}
      {timePeriodType?.type === 'sla-breached' && <SlaBreachedFilter />}
      {timePeriodType?.type === 'callback-flag' && <CallbackFlagFilter />}
      {timePeriodType?.type === 'time-to-callback' && <TimeToCallbackFilter />}
      {timePeriodType?.type === 'teams' && <TeamsFilter />}
      {timePeriodType?.type === 'agents' && <AgentsFilter />}
      {timePeriodType?.type === 'time-period' && <TimePeriodFilter />}
    </div>
  );
}

export default BasicFilterSelect;
