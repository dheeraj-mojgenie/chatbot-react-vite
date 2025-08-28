import React from 'react';
import { Link } from 'react-router-dom';

function PlanDetails({ title, plan, expiry, license, used, icon }) {
  return (
    <div className="border-blue-active-hover border cursor-pointer rounded-3 d-flex gap-3 p-4">
      <div>
        <img src={icon} alt="" />
      </div>
      <div className="d-flex flex-column">
        <p className="text-primary fw-medium mb-2">{title}</p>
        <p className="text-secondary mb-3">Plan expires on {expiry}</p>
        <div className="d-flex justify-content-between">
          <div>
            <p className="text-secondary mb-2">
              Plan: <span className="text-blue-badge fw-medium">{plan}</span>
            </p>
            <p className="text-secondary mb-2">
              Agent licenses: <span className="text-blue-badge fw-medium">{license}</span>
            </p>
          </div>
          <div
            className="circle-wrap align-self-end"
            data-bs-toggle="tooltip"
            data-bs-placement="top"
            data-bs-title={`${used} of ${license} agent license were used`}
          >
            <div className="circle position-relative">
              <div className="mask full">
                <div className="fill" />
              </div>
              <div className="mask half">
                <div className="fill" />
              </div>
              <div className="inside-circle">1/5</div>
            </div>
          </div>
        </div>
        <Link href="/comm-admin-centre/license-users" className="d-flex gap-3 text-blue-active mt-3">
          <img src="/svg/icons/users-sm.svg" width="16" alt="" />
          Users (1)
        </Link>
      </div>
    </div>
  );
}

export default PlanDetails;
