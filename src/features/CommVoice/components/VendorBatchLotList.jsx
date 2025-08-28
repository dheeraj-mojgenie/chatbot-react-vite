import React from 'react';
import { Link } from 'react-router-dom';
import useStore from '../store/store';

function VendorBatchLotList({
  lotId,
  batchId,
  lotName,
  carrier,
  mrc,
  mrcInc,
  didPlan,
  didCount,
  type,
  setShow,
  handleBulkSelection,
  selectedItemsForBulkExport,
  carrierId,
  didPlanId,
}) {
  const { setVendorLotType, setBatchLotMrc } = useStore();
  return (
    <tr className="carrier-table">
      <td>
        <div className="check-box">
          <input
            type="checkbox"
            id={batchId}
            checked={selectedItemsForBulkExport?.some(
              (lot) => parseInt(lot?.id, 10) === parseInt(lotId, 10)
            )}
            onChange={() => {}}
          />
          <label
            className="text-primary mb-0"
            htmlFor={batchId}
            onClick={() => {
              handleBulkSelection({
                type: 'telephony_vendor_lots',
                id: parseInt(lotId, 10),
              });
            }}
          >
            {lotName}
          </label>
        </div>
      </td>
      <td>
        <Link
          to={`/comm-telephony/vendor-carriers-local-switch/${carrierId}`}
          className="text-blue-active"
        >
          {carrier}
        </Link>
      </td>
      <td
        onClick={(e) => {
          e.preventDefault();
          setBatchLotMrc(
            `${mrc ? parseFloat(mrc, 10)?.toFixed(2) : '---'}/${
              mrcInc ? parseFloat(mrcInc, 10)?.toFixed(2) : '---'
            }`
          );
        }}
      >
        <Link
          to={`/comm-telephony/vendor-batch-mrc-details/${batchId}`}
          data-bs-toggle="tooltip"
          data-bs-title="View MRC details"
        >
          {mrc ? parseFloat(mrc, 10)?.toFixed(2) : '---'}/
          {mrcInc ? parseFloat(mrcInc, 10)?.toFixed(2) : '---'}
        </Link>{' '}
      </td>
      <td>
        <Link to={`/comm-telephony/vendor-did/${didPlanId}`} className="text-blue-active">
          {didPlan}
        </Link>
      </td>
      <td>{didCount}</td>
      <td>{type === 'did' ? type.toUpperCase() : type}</td>

      <td>
        <div className="d-flex gap-3">
          <div className="dropdown">
            <a href="#/" className="" data-bs-toggle="dropdown" aria-expanded="false">
              <img src="/assets/vertical-dot.svg" alt="" />
            </a>
            <ul className="dropdown-menu dropdown-menu-group p-1">
              <li
                onClick={(e) => {
                  e.preventDefault();
                  setVendorLotType('edit');
                }}
              >
                <Link
                  to={`/comm-telephony/vendor-lot-new-batch-lot/${lotId}/${batchId}`}
                  className="dropdown-item py-2 px-3"
                >
                  Edit
                </Link>
              </li>
              <li>
                <a
                  href="#/"
                  className="dropdown-item py-2 px-3"
                  onClick={(e) => {
                    e.preventDefault();
                    setShow({ isVisible: true, type: 'delete-lot', lotName, lotId });
                  }}
                >
                  Delete
                </a>
              </li>
            </ul>
          </div>
        </div>
      </td>
    </tr>
  );
}

export default VendorBatchLotList;
