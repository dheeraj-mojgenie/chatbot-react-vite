import React from 'react';

function CreatePlanSubHead({ planId }) {
  return (
    <div className="create__plan__header">
      <div className="d-flex align-items-center gap-2 plan__detail__header">
        <a href="#plans" className="left-widget d-none d-lg-block">
          <span className="d-flex justify-content-center">
            <img src="/assets/leftback.svg" alt="" />
          </span>
        </a>
        <a href="#plans" className="d-block d-lg-none">
          <span className="msg-temp-back d-flex justify-content-center">
            <img src="/assets/mobile-back.svg" alt="" />
          </span>
        </a>
        <h4 className="m-0 fw-500 fs-15px text-primary">{planId ? 'Edit Plan' : 'Create Plan'}</h4>
      </div>
    </div>
  );
}

export default CreatePlanSubHead;
