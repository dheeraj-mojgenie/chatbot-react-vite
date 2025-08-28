import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function VendorCarrierBatchList({
  formik,
  batchAttributes,
  batchRelationships,
  normalizedBatch,
  carrierBatchId,
  setShow,
  handleBulkSelection,
  selectedItemsForBulkExport,
}) {
  const [batchDetails, setBatchDetails] = useState({
    batchName: '',
    incomingPlanName: '',
    outgoingPlanName: '',
    incomingPlanId: '',
    outgoingPlanId: '',
    carrierId: '',
    lotIds: '',
  });

  useEffect(() => {
    const { inwardCarrierPackage } = normalizedBatch;
    const { outwardCarrierPackage } = normalizedBatch;
    if (inwardCarrierPackage) {
      const filteredInwardCarrierPackage = Object.values(inwardCarrierPackage)?.find(
        (inward) => parseInt(inward?.id, 10) === batchAttributes?.inward_carrier_package_id
      );
      const filteredOutwardCarrierPackage = Object.values(outwardCarrierPackage)?.find(
        (inward) => parseInt(inward?.id, 10) === batchAttributes?.outward_carrier_package_id
      );
      setBatchDetails((prevDetails) => ({
        ...prevDetails,
        batchName: batchAttributes?.name,
        incomingPlanName: filteredInwardCarrierPackage?.attributes?.name,
        outgoingPlanName: filteredOutwardCarrierPackage?.attributes?.name,
        batchDescription: batchAttributes?.description,
        incomingPlanId: parseInt(filteredInwardCarrierPackage?.id, 10),
        outgoingPlanId: parseInt(filteredOutwardCarrierPackage?.id, 10),
        carrierId: batchAttributes?.carrier_id,
        lotIds: batchRelationships?.lots?.data,
      }));
    }
  }, [normalizedBatch]);

  return (
    <tr className="carrier-table" key={carrierBatchId}>
      <td>
        <div className="check-box">
          <input
            type="checkbox"
            id={carrierBatchId}
            checked={selectedItemsForBulkExport?.some(
              (group) => parseInt(group?.id, 10) === parseInt(carrierBatchId, 10)
            )}
            onChange={() => {}}
          />
          <label
            className="text-primary mb-0"
            htmlFor={carrierBatchId}
            onClick={() => {
              handleBulkSelection({
                type: 'telephony_vendor_batches',
                id: parseInt(carrierBatchId, 10),
              });
            }}
          >
            {batchAttributes?.name || '---'}
          </label>
        </div>
      </td>
      <td>
        <div className="d-flex align-items-center gap-2">
          {batchAttributes?.lots_count ? (
            <Link to={`/comm-telephony/vendor-batch-lot-details/${carrierBatchId}`}>
              {`${batchAttributes.lots_count} Lot`}
            </Link>
          ) : (
            '---'
          )}
        </div>
      </td>
      <td>{`${batchAttributes?.did_count || '---'}/${batchAttributes?.tf_count || '---'}`}</td>
      <td>{batchAttributes?.channel_count || '---'}</td>
      <td className="d-flex align-items-center gap-2">
        {batchAttributes?.total_mrc || batchAttributes?.total_included_mrc ? (
          <Link to={`/comm-telephony/vendor-batch-mrc-details/${carrierBatchId}`}>
            {`${batchAttributes?.total_mrc || '---'} / ${
              batchAttributes?.total_included_mrc || '---'
            }`}
          </Link>
        ) : (
          '---'
        )}
      </td>
      <td style={{ paddingRight: '0.6rem' }}>
        <div className="dropdown">
          <a href="#/" className="" data-bs-toggle="dropdown" aria-expanded="false">
            <img src="/assets/vertical-dot.svg" alt="" />
          </a>
          <ul className="dropdown-menu dropdown-menu-group p-1">
            <li>
              <a
                href="#/"
                className="dropdown-item py-2 px-3"
                onClick={(e) => {
                  e.preventDefault();
                  setShow({ isVisible: true, type: 'edit-batch', carrierBatchId });
                  formik.setFieldValue('batchId', carrierBatchId);
                  formik.setFieldValue('batchName', batchDetails?.batchName);
                  formik.setFieldValue('carrier', batchDetails?.carrierId);
                  formik.setFieldValue('carrierPlanInPackage.id', batchDetails?.incomingPlanId);
                  formik.setFieldValue('carrierPlanInPackage.name', batchDetails?.incomingPlanName);
                  formik.setFieldValue('carrierPlanOutPackage.id', batchDetails?.outgoingPlanId);
                  formik.setFieldValue(
                    'carrierPlanOutPackage.name',
                    batchDetails?.outgoingPlanName
                  );
                  formik.setFieldValue('batchDescription', batchDetails?.batchDescription);
                  formik.setFieldValue('lots', batchDetails?.lotIds);
                  formik.setFieldValue('currentLots', batchDetails?.lotIds);
                }}
              >
                Edit
              </a>
            </li>
            <li>
              <a
                href="#/"
                className="dropdown-item py-2 px-3"
                onClick={(e) => {
                  e.preventDefault();
                  setShow({ isVisible: true, type: 'delete-batch', carrierBatchId });
                }}
              >
                Delete
              </a>
            </li>
          </ul>
        </div>
      </td>
    </tr>
  );
}

export default VendorCarrierBatchList;
