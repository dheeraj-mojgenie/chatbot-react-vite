import React from 'react';
import { Link } from 'react-router-dom';
import NoMatchingRecords from '../NoMatchingRecords';
import useStore from '../../../features/CommVoice/store/store';

function BatchDetails({ show, batchDetails, setShow }) {
  const { setBatchLotMrc, setVendorCarrierPlanType } = useStore();

  const handleClose = () => {
    setShow({ isVisible: false, type: '' });
  };
  return (
    <>
      <div
        className={`offcanvas offcanvas-end ${show ? 'showing' : 'hiding'}`}
        tabIndex="-1"
        id="offcanvasBatchDetails"
        aria-labelledby="offcanvasViewDetailsLabel"
      >
        <div className="offcanvas-header offcanvas-header-title p-23px pb-10px justify-content-between align-items-start">
          <div>
            <p className="fs-14px text-primary fw-medium mb-0">Batch details</p>
            <p className="mb-0">
              <span className="text-secondary">{batchDetails?.batchName}</span>
            </p>
          </div>
          <div>
            <button
              type="button"
              className="btn-close"
              onClick={() => {
                handleClose();
              }}
            />
          </div>
        </div>
        <div className="offcanvas-body p-23px pt-0px">
          <div className="scroll-canvas scroll-custom pe-3 ps-1">
            <div className="bg-white rounded shadow-6 p-3">
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Batch name</p>
                <p className="text-primary mb-0">{batchDetails?.batchName || '---'}</p>
              </div>
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Carrier</p>
                <p className="text-primary mb-0">{batchDetails?.carrier || '---'}</p>
              </div>
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">DID/TF Count</p>
                <p className="text-primary mb-0">{batchDetails?.DIDTFCount || '---'}</p>
              </div>
              <div className="d-flex flex-column mb-3">
                <p className="text-secondary mb-0">Channels</p>
                <p className="text-primary mb-0">{batchDetails?.channels || '---'}</p>
              </div>
              <div
                className="d-flex flex-column mb-3"
                onClick={(e) => {
                  e.preventDefault();
                  setBatchLotMrc(`${batchDetails?.totalMrc}/${batchDetails?.totalIncludedMrc}`);
                }}
              >
                <p className="text-secondary mb-0">MRC/MRC(Inc)</p>
                {batchDetails?.totalMrc && batchDetails?.totalIncludedMrc ? (
                  <Link to={`/comm-telephony/vendor-batch-mrc-details/${batchDetails?.batchId}`}>
                    {`${batchDetails?.totalMrc}/${batchDetails?.totalIncludedMrc}`}
                  </Link>
                ) : (
                  <p className="mb-0">---</p>
                )}
              </div>
              <div
                className="d-flex flex-column mb-3"
                onClick={(e) => {
                  e.preventDefault();
                  setVendorCarrierPlanType('incoming');
                }}
              >
                <p className="text-secondary mb-0">Carrier Plan In Package</p>
                {batchDetails?.carrierPlanInPackage ? (
                  <Link
                    to={`/comm-telephony/vendor-carrier-add-plan/${batchDetails.carrierPlanInPackage?.id}`}
                    className="mb-0"
                  >
                    {batchDetails.carrierPlanInPackage?.name}
                  </Link>
                ) : (
                  <p className="mb-0">---</p>
                )}
              </div>
              <div
                className="d-flex flex-column mb-3"
                onClick={(e) => {
                  e.preventDefault();
                  setVendorCarrierPlanType('outgoing');
                }}
              >
                <p className="text-secondary mb-0">Carrier Plan Out Package</p>
                {batchDetails?.carrierPlanOutPackage ? (
                  <Link
                    to={`/comm-telephony/vendor-carrier-add-plan/${batchDetails.carrierPlanOutPackage?.id}`}
                    className="mb-0"
                  >
                    {batchDetails.carrierPlanOutPackage?.name}
                  </Link>
                ) : (
                  <p className="mb-0">---</p>
                )}
              </div>
            </div>
            <div className="mt-3 p-3 bg-pattens-blue">
              <div className="d-flex justify-content-between">
                <p className="mb-0 text-primary fw-medium">Lot List</p>
                <p className="mb-0">
                  <span className="fw-medium">{batchDetails?.lotData?.length}</span> Lots available
                </p>
              </div>
              <div className="mt-2 gap-3 d-flex flex-column">
                {batchDetails?.lotData?.map((Item) => (
                  <Link to={`/comm-telephony/vendor-batch-lot-details/${batchDetails?.batchId}`}>
                    {Item?.attributes?.name}
                  </Link>
                ))}
                {batchDetails?.lotData?.length === 0 && (
                  <NoMatchingRecords
                    title="No LotData Found"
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

export default BatchDetails;
