import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function BackHeaderStrip({ tenantType, onTypeChange, isEditMode }) {
  const navigate = useNavigate();

  const handleBackClick = (e) => {
    e.preventDefault();
    if (isEditMode) {
      navigate(-1);
    } else {
      onTypeChange('select-type');
    }
  };

  const isSelectTypeMode = !isEditMode && tenantType === 'select-type';

  return (
    <div className="create__plan__header">
      <div className="d-flex align-items-center gap-2 plan__detail__header">
        {/* Desktop Back Button */}
        {isSelectTypeMode ? (
          <Link to="/comm-admin-centre/tenant" className="d-flex justify-content-center">
            <div className="left-widget d-none d-lg-flex align-items-center">
              <img src="/sub-and-billing/arrow-left-with-tail.svg" alt="Back" />
            </div>
          </Link>
        ) : (
          <a href="#/" className="d-flex justify-content-center" onClick={handleBackClick}>
            <div className="left-widget d-none d-lg-flex align-items-center">
              <img src="/sub-and-billing/arrow-left-with-tail.svg" alt="Back" />
            </div>
          </a>
        )}

        {/* Mobile Back Button */}
        <div role="button" className="d-block d-lg-none">
          {isSelectTypeMode ? (
            <Link
              to="/comm-admin-centre/tenant"
              className="msg-temp-back d-flex justify-content-center"
            >
              <img src="/assets/mobile-back.svg" alt="Back" />
            </Link>
          ) : (
            <a
              href="#/"
              className="msg-temp-back d-flex justify-content-center"
              onClick={handleBackClick}
            >
              <img src="/assets/mobile-back.svg" alt="Back" />
            </a>
          )}
        </div>

        <h4 className="m-0 fw-500 fs-15px text-primary">
          {isEditMode ? 'Edit Tenant' : 'Add Tenant'}
        </h4>
      </div>
    </div>
  );
}

export default BackHeaderStrip;
