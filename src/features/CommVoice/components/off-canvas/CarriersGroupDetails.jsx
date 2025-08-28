import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import NoMatchingRecords from '../../../../common/components/NoMatchingRecords';
import useStore from '../../store/store';

function CarriersGroupDetails({ show, groupDetails = {}, includedData = [], onClose }) {
  const [carriersList, setCarriersList] = useState([]);
  const { setVendorTotalmrcData } = useStore();

  useEffect(() => {
    if (includedData?.length > 0) {
      const groupId = groupDetails?.groupId;
      const filteredItems = includedData.filter(
        (e) => e.type === 'carriers' && String(e.attributes.carrier_group_id) === String(groupId)
      );
      setCarriersList(filteredItems);
    }
  }, [groupDetails?.carriers, groupDetails?.groupId, includedData]);

  if (show) {
    return (
      <>
        <div
          className="offcanvas offcanvas-end show"
          tabIndex="-1"
          id="offcanvasViewDetails"
          aria-labelledby="offcanvasViewDetailsLabel"
        >
          <div className="offcanvas-header offcanvas-header-title p-23px pb-10px justify-content-between align-items-start">
            <div>
              <p className="fs-14px text-primary fw-medium mb-0">Carriers group details</p>
              <p className="mb-0">
                <span className="text-secondary">{groupDetails?.groupName}</span>
              </p>
            </div>
            <div>
              <button type="button" className="btn-close" onClick={onClose} />
            </div>
          </div>
          <div className="offcanvas-body p-23x pt-0px">
            <div className="scroll-canvas scroll-custom pe-3 ps-1">
              <div className="bg-white rounded shadow-6 p-4">
                <div className="d-flex flex-column mb-3">
                  <p className="text-secondary mb-0">Group name</p>
                  <p className="text-primary mb-0">{groupDetails?.groupName}</p>
                </div>
                <div className="d-flex flex-column mb-3">
                  <p className="text-secondary mb-0">Carrier Usage</p>
                  {groupDetails?.carriersUsage ? (
                    <Link to={`/comm-telephony/vendor-account-due/${groupDetails?.groupId}`}>
                      {groupDetails.carriersUsage}
                    </Link>
                  ) : (
                    <p className="mb-0">---</p>
                  )}
                </div>
                <div className="d-flex flex-column mb-3">
                  <p className="text-secondary mb-0">Total MRC/MRC(Inc)</p>
                  {groupDetails?.totalMrc && groupDetails?.totalMrcInc ? (
                    <Link
                      to={`/comm-telephony/vendor-carrier-mrc/${groupDetails?.groupId}`}
                      onClick={() => {
                        setVendorTotalmrcData(
                          `${groupDetails.totalMrc} / ${groupDetails.totalMrcInc}`
                        );
                      }}
                    >
                      {`${groupDetails.totalMrc} / ${groupDetails.totalMrcInc}`}
                    </Link>
                  ) : (
                    <p className="mb-0">---</p>
                  )}
                </div>
                <div className="d-flex flex-column">
                  <p className="text-secondary mb-0">Created On</p>
                  <p className="text-primary mb-0">{groupDetails?.createdDate || '---'}</p>
                </div>
              </div>
              <div className="mt-3 p-4 shadow-6 rounded">
                <div className="d-flex justify-content-between">
                  <p className="mb-0 text-primary fw-medium">Carrier List</p>
                  <p className="mb-0">
                    <span className="fw-medium">{carriersList?.length}</span> Records available
                  </p>
                </div>
                <div className="mt-2 gap-2 d-flex flex-column">
                  {carriersList?.map((carrrier, index) => (
                    <Link
                      to={`/comm-telephony/vendor-view-carriers/${groupDetails?.groupId}`}
                      key={index}
                    >
                      {carrrier?.attributes?.name ? carrrier?.attributes?.name : '---'}
                    </Link>
                  ))}
                  {carriersList?.length === 0 && <NoMatchingRecords title="No Carriers Found" />}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="modal-backdrop show" />
      </>
    );
  }
  return null;
}

export default CarriersGroupDetails;
