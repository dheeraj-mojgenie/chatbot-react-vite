import React from 'react';

function LotDetails({ show, onClose, lotDetails }) {
  return (
    <>
      <div
        className={`offcanvas offcanvas-end ${show ? ' show' : 'hiding'} `}
        tabIndex="-1"
        id="offcanvasViewDetails"
        aria-labelledby="offcanvasViewDetailsLabel"
      >
        <div className="offcanvas-header offcanvas-header-title p-23px pb-10px justify-content-between align-items-start">
          <div>
            <p className="fs-14px text-primary fw-medium mb-0">Lot details</p>
            <p className="mb-0">
              <span className="text-secondary">{lotDetails?.lotName}</span>
            </p>
          </div>
          <div>
            <button
              type="button"
              className="btn-close"
              // data-bs-dismiss="offcanvas"
              // aria-label="Close"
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
                <p className="text-secondary mb-0">Lot name</p>
                <p className="text-primary mb-0">{lotDetails?.lotName}</p>
              </div>
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Batch</p>
                <a href="/comm-telephony/vendor-batch/" className="mb-0">
                  {lotDetails?.batchName}
                </a>
              </div>
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Carrier</p>
                <a href="/comm-telephony/vendor-carriers-local-switch/" className="mb-0">
                  {lotDetails?.carrierName}
                </a>
              </div>
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">MRC/MRC(Inc)</p>
                <a href="/comm-telephony/vendor-lot-mrc-details" className="mb-0">
                  {lotDetails?.mrcMrcInc}
                </a>
              </div>
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">DID/TF Plan</p>
                <a href="/comm-telephony/vendor-did-plan" className=" mb-0">
                  {lotDetails?.didTfPlan}
                </a>
              </div>
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Type</p>
                <p className="text-primary mb-0">{lotDetails?.numberType}</p>
              </div>

              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">DID/TF count</p>
                <p className="text-primary mb-0">{lotDetails?.didTfCount}</p>
              </div>
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Channels</p>
                <a
                  href="#/"
                  data-bs-toggle="offcanvas"
                  data-bs-target="#offcanvasAddChannel"
                  className=" mb-0"
                >
                  {lotDetails?.channels}
                </a>
              </div>
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Description</p>
                <p className="text-primary mb-0">{lotDetails?.lotDescription}</p>
              </div>
            </div>

            <div className="mt-3 p-3 bg-pattens-blue">
              <div className="d-flex justify-content-between">
                <p className="mb-0 text-primary fw-medium">Local Switches</p>
                <p className="mb-0">
                  {' '}
                  <span className="fw-medium">{lotDetails?.localSwitchData?.length}</span> Local
                  switches available
                </p>
              </div>
              <div className="mt-2 gap-3 d-flex flex-column">
                {lotDetails?.localSwitchData?.map((switchItem) => (
                  <a href="/comm-telephony/vendor-lot-local-switch/">
                    {switchItem?.attributes?.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={`modal-backdrop ${show ? 'show' : 'd-none'}`} />
    </>
  );
}

export default LotDetails;
