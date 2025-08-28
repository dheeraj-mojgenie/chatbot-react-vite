import React from 'react';
import { Tooltip } from 'react-tooltip';
import { Link } from 'react-router-dom';
import useStore from '../store/store';

function VendorBatchList({
  batchName = '',
  batchId,
  carrier,
  lot,
  didCount,
  tfCount,
  channels,
  totalMrc,
  totalIncludedMrc,
  type = '',
  createdDate = '',
  setShow,
  carrierPlanIn,
  carrierPlanInPackage,
  carrierPlanOut,
  carrierPlanOutPackage,
  formik,
  description,
  handleBulkSelection,
  selectedItemsForBulkDelete,
  selectedLots = [],
  lotData,
}) {
  const { setVendorLotType, setBatchLotMrc } = useStore();

  return (
    <tr className="horizontal-table">
      <td>
        <div className="check-box">
          <input
            type="checkbox"
            id={batchId}
            checked={selectedItemsForBulkDelete?.some(
              (plan) => parseInt(plan?.id, 10) === parseInt(batchId, 10)
            )}
            onChange={() => {}}
          />
          <label
            className="text-primary mb-0 "
            htmlFor={batchId}
            onClick={() => {
              handleBulkSelection({
                type: 'telephony_vendor_carrier_plans',
                id: parseInt(batchId, 10),
              });
            }}
          >
            {batchName || '---'}
          </label>
        </div>
      </td>
      <td>{carrier?.name || '---'}</td>
      <td>
        {lot ? (
          <>
            <Link
              to={`/comm-telephony/vendor-batch-lot-details/${batchId}`}
              data-tooltip-id={`batch-${batchId}`}
            >
              {lot}
            </Link>{' '}
            <Tooltip id={`batch-${batchId}`} content="View Lots" place="top" />
          </>
        ) : (
          <p className="mb-0">---</p>
        )}
      </td>
      <td>{`${didCount}/${tfCount}(${didCount + tfCount})`}</td>
      <td>{channels || '---'}</td>
      <td>
        {totalMrc && totalIncludedMrc ? (
          <>
            <Link
              to={`/comm-telephony/vendor-batch-mrc-details/${batchId}`}
              data-tooltip-id={`mrc-${batchId}`}
            >
              {`${totalMrc}/${totalIncludedMrc}`}
            </Link>{' '}
            <Tooltip id={`mrc-${batchId}`} content="View MRC details" place="top" />
          </>
        ) : (
          <p className="mb-0">---</p>
        )}
      </td>
      {/* <td>{type || '---'}</td> */}

      <td>{createdDate || '---'}</td>

      <td>
        <div className="d-flex gap-3">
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
                    setShow({
                      isVisible: true,
                      type: 'batch-details',
                      data: 'dfdfdf',
                      batchDetails: {
                        lotData,
                        batchId,
                        batchName,
                        carrier: carrier?.name,
                        lot,
                        DIDTFCount: `${didCount}/${tfCount}(${didCount + tfCount})`,
                        channels,
                        carrierPlanIn: carrierPlanIn?.name,
                        carrierPlanOut: carrierPlanOut?.name,
                        carrierPlanInPackage,
                        carrierPlanOutPackage,
                        totalMrc,
                        totalIncludedMrc,
                      },
                      editData: {
                        batchId,
                        batchName,
                        carrier: carrier?.id,
                        carrierPlanInPackage,
                        carrierPlanOutPackage,
                        carrierPlanOut,
                        carrierPlanIn,
                        description,
                        selectedLots,
                      },
                    });
                  }}
                >
                  Batch details
                </a>
              </li>
              <li>
                <a
                  href="#/"
                  className="dropdown-item py-2 px-3"
                  onClick={(e) => {
                    e.preventDefault();
                    setShow({
                      isVisible: true,
                      type: 'edit-batch',
                      batchId,
                    });
                    formik.setFieldValue('batchName', batchName);
                    formik.setFieldValue('carrier', carrier?.id);
                    formik.setFieldValue('carrierPlanInPackage', carrierPlanInPackage);
                    formik.setFieldValue('carrierPlanOutPackage', carrierPlanOutPackage);
                    formik.setFieldValue('carrierPlanOut', carrierPlanOut);
                    formik.setFieldValue('carrierPlanIn', carrierPlanIn);
                    formik.setFieldValue('batchDescription', description);
                    formik.setFieldValue('lots', selectedLots);
                    formik.setFieldValue('currentLots', selectedLots);
                  }}
                >
                  Edit batch
                </a>
              </li>
              <li
                onClick={(e) => {
                  e.preventDefault();
                  setVendorLotType('new');
                }}
              >
                <Link
                  to={`/comm-telephony/vendor-lot-new-batch-lot/${batchId}`}
                  className="dropdown-item py-2 px-3"
                >
                  Add Lot
                </Link>
              </li>
              <li
                onClick={(e) => {
                  e.preventDefault();
                  setBatchLotMrc(`${totalMrc}/${totalIncludedMrc}`);
                }}
              >
                <Link
                  to={`/comm-telephony/vendor-batch-mrc-details/${batchId}`}
                  className="dropdown-item py-2 px-3"
                >
                  View MRC details
                </Link>
              </li>
              <li>
                <a
                  to="/#"
                  className="dropdown-item py-2 px-3"
                  onClick={(e) => {
                    e.preventDefault();
                    setShow({
                      isVisible: true,
                      type: 'delete-batch',
                      selectedBatchForDelete: { name: batchName, id: batchId },
                    });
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

export default VendorBatchList;
