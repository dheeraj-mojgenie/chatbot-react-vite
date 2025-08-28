import React from 'react';
import { Link } from 'react-router-dom';

function LocalSwitchDetails({ show, onClose, localSwitchDetails }) {
  return (
    <>
      <div
        className={`offcanvas offcanvas-end ${show ? 'show' : 'hiding'}`}
        tabIndex="-1"
        id="offcanvasViewDetails"
        aria-labelledby="offcanvasViewDetailsLabel"
      >
        <div className="offcanvas-header offcanvas-header-title p-23px pb-10px justify-content-between align-items-start">
          <div>
            <p className="fs-14px text-primary fw-medium mb-0">Local switch details</p>
            <p className="mb-0">
              <span className="text-secondary">{localSwitchDetails?.name}</span>
            </p>
          </div>
          <div>
            <button
              type="button"
              className="btn-close"
              onClick={() => {
                onClose();
              }}
            />
          </div>
        </div>
        <div className="offcanvas-body p-23px pt-0px">
          <div className="scroll-canvas scroll-custom pe-3 ps-1">
            <div className="bg-white rounded shadow-6 p-3">
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Switch name</p>
                <p className="text-primary mb-0">{localSwitchDetails?.name}</p>
              </div>
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Region</p>
                <p className="text-primary mb-0">{localSwitchDetails?.region}</p>
              </div>
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Carrier IP</p>
                <p className="text-primary mb-0">{localSwitchDetails?.ip}</p>
              </div>
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Switch Port</p>
                <p className="text-primary mb-0">{localSwitchDetails?.port}</p>
              </div>
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Carrier Mapping</p>
                <Link
                  className="mb-0"
                  to={`/comm-telephony/vendor-carriers-local-switch/${localSwitchDetails?.carrier_id}`}
                >
                  {localSwitchDetails?.carrier_mapping}
                </Link>
              </div>
              <div className="d-flex flex-column">
                <p className="text-secondary mb-0">Created On</p>
                <p className="text-primary mb-0">{localSwitchDetails?.created_at}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="offcanvas-backdrop fade show" style={show ? {} : { display: 'none' }} />
    </>
  );
}

export default LocalSwitchDetails;
