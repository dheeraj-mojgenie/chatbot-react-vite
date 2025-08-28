import React from 'react';
import '../../../../styles/scss/components/dashboard/activity-summary-item.scss';

function ActivitySummaryItem({ title, status, loss, percentage, days }) {
  return (
    <div className="activity__summary__item p-3 rounded">
      <p className="color-secondary-color fs-12px mt-0 mb-2">{title}</p>
      <h4 className="fs-17px fw-bolder mt-0 mb-2">{status}</h4>
      <div className="d-flex align-items-center justify-content-between">
        <div>
          {loss === true && (
            <div className="d-flex align-items-center gap-2 color-red fs-13px fw-500">
              <span>
                <img src="/dashboard/red__arrow__down.svg" alt="" />
              </span>
              <span>{percentage}</span>
            </div>
          )}
          {loss === false && (
            <div className="d-flex align-items-center gap-2 color-green fs-13px fw-500">
              <span>
                <img src="/dashboard/green__arrow__up.svg" alt="" />
              </span>
              <span>{percentage}</span>
            </div>
          )}
        </div>
        <div>
          <span className="text-primary fs-13px fw-500">{days}</span>
        </div>
      </div>
      <div className="d-flex align-items-center justify-content-between">
        <div>
          <div className="color-secondary-color fs-12px ">
            <span>Change</span>
          </div>
        </div>
        <div>
          <span className="text-secondary fs-12px">Prev. day</span>
        </div>
      </div>
    </div>
  );
}

export default ActivitySummaryItem;
