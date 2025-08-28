import React from 'react';
import { Link } from 'react-router-dom';
import NoMatchingRecords from '../../../common/components/NoMatchingRecords';

function CarriersDetails({ carrierId, show, carrierDetails, onClose }) {
  return (
    <>
      <div
        className={`offcanvas offcanvas-end ${show ? 'show' : 'hiding'}`}
        tabIndex="-1"
        id="offcanvasViewDetails"
        aria-labelledby="offcanvasViewDetailsLabel"
        style={show ? { display: 'block' } : {}}
      >
        <div className="offcanvas-header offcanvas-header-title p-23px pb-10px justify-content-between align-items-start">
          <div>
            <p className="fs-14px text-primary fw-medium mb-0">Carriers details</p>
            <p className="mb-0">
              <span className="text-secondary">{carrierDetails?.name}</span>
            </p>
          </div>
          <div>
            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={(e) => {
                e.preventDefault();
                onClose();
              }}
            />
          </div>
        </div>
        <div className="offcanvas-body p-23px pt-0px">
          <div className="scroll-canvas scroll-custom pe-3 ps-1">
            <div className="bg-white rounded shadow-6 p-3">
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Carrier name</p>
                <p className="text-primary mb-0">{carrierDetails?.name}</p>
              </div>
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Region</p>
                <p className="mb-0 text-secondary">{carrierDetails?.region}</p>
              </div>
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Carrier IP</p>
                <p className="text-secondary mb-0">{carrierDetails?.ip}</p>
              </div>
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Port</p>
                <p className="text-primary mb-0">{carrierDetails?.port}</p>
              </div>
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Carrier Group</p>
                {carrierDetails?.carrier_group_name ? (
                  <Link to="/comm-telephony/vendor-management#vendor-plans-and-packges">
                    {carrierDetails?.carrier_group_name}
                  </Link>
                ) : (
                  <p className="mb-0">---</p>
                )}
              </div>
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Usage</p>
                {carrierDetails?.usage_amount_count ? (
                  <Link to={`/comm-telephony/vendor-carrier-usage/${carrierId}`}>
                    ₹{carrierDetails?.usage_amount_count}
                  </Link>
                ) : (
                  <p className="mb-0">---</p>
                )}
              </div>
            </div>
            <div className="mt-3 p-3 bg-pattens-blue rounded">
              <div className="d-flex justify-content-between">
                <p className="mb-0 text-primary fw-medium">Batch List</p>
                <p className="mb-0 text-primary">
                  {' '}
                  <span className="fw-medium">{carrierDetails?.batches?.length}</span> Batches
                  available
                </p>
              </div>
              <div className="mt-2 gap-3 d-flex flex-column">
                {carrierDetails?.batches?.map((batchItem) => (
                  <Link to={`/comm-telephony/vendor-carrier-batch/${carrierId}`}>
                    {batchItem?.attributes?.name}
                  </Link>
                ))}
                {carrierDetails?.batches?.length === 0 && (
                  <NoMatchingRecords
                    title="No Batches Found"
                    style={{ margin: 0, backgroundColor: '#abbce483' }}
                  />
                )}
              </div>
            </div>
            <div className="mt-3 p-3 bg-pattens-blue rounded">
              <div className="d-flex justify-content-between">
                <p className="mb-0 text-primary fw-medium">Local Switches</p>
                <p className="mb-0 text-primary">
                  <span className="fw-medium">{carrierDetails?.switches?.length}</span> Local
                  switches available
                </p>
              </div>
              <div className="mt-2 gap-3 d-flex flex-column">
                {carrierDetails?.switches?.map((switchItem) => (
                  <Link to={`/comm-telephony/vendor-carriers-local-switch/${carrierId}`}>
                    {switchItem?.attributes?.name}
                  </Link>
                ))}
                {carrierDetails?.switches?.length === 0 && (
                  <NoMatchingRecords
                    title="No Switches Found"
                    style={{ margin: 0, backgroundColor: '#abbce483' }}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      {show && <div className="offcanvas-backdrop fade show" />}
    </>
  );
}

export default CarriersDetails;
