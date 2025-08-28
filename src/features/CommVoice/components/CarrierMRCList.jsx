/* eslint-disable no-shadow */
import React from 'react';

function CarrierMRCList({
  groupId,
  carrier,
  batchMRC,
  batchMRCInc,
  createdDate,
  formik,
  setShow,
  carrierData,
  handleBulkSelection,
  selectedItemsForBulkAction,
}) {
  return (
    <tr className="vendor-table" key={carrierData?.id}>
      <td>
        <div className="check-box">
          <input
            type="checkbox"
            id={groupId}
            checked={selectedItemsForBulkAction?.some(
              (carrier) => parseInt(carrier?.id, 10) === parseInt(carrierData?.id, 10)
            )}
            onChange={(e) => {
              e.preventDefault();
            }}
          />
          <label
            className="text-primary mb-0"
            htmlFor={groupId}
            onClick={(e) => {
              e.preventDefault();
              handleBulkSelection({
                type: 'telephony_vendor_carriers',
                id: parseInt(carrierData?.id, 10),
              });
            }}
          >
            {carrier}
          </label>
        </div>
      </td>
      <td>{batchMRC}</td>
      <td>{batchMRCInc}</td>
      <td>
        <div className="d-flex justify-content-between">
          <p className="mb-0">{createdDate}</p>
          <div className="dropdown">
            <a
              href="#/"
              className=""
              data-bs-toggle="dropdown"
              aria-expanded="false"
              onClick={(e) => {
                e.preventDefault();
              }}
            >
              <img src="/assets/vertical-dot.svg" alt="" />
            </a>
            <ul className="dropdown-menu dropdown-menu-group p-1">
              <li>
                <button
                  type="button"
                  className="dropdown-item py-2 px-3"
                  onClick={(e) => {
                    e.preventDefault();
                    formik.setFieldValue('carrierName', carrierData?.attributes?.name);
                    formik.setFieldValue('carrierRegion', carrierData?.attributes?.region);
                    formik.setFieldValue('carrierGroup', carrierData?.attributes?.carrier_group_id);
                    formik.setFieldValue('batchCount', carrierData?.attributes?.batches_count || 0);
                    formik.setFieldValue('carrierIp', carrierData?.attributes?.ip);
                    formik.setFieldValue('carrierPort', carrierData?.attributes?.port);
                    formik.setFieldValue(
                      'isCarrierCredentialsActive',
                      carrierData?.attributes?.is_authentication_required
                    );
                    formik.setFieldValue('username', carrierData?.attributes?.password);
                    formik.setFieldValue('password', carrierData?.attributes?.password);
                    formik.setFieldValue('enable', carrierData?.attributes?.is_enabled);
                    setShow({ isVisible: true, type: 'edit-carrier', carrierId: carrierData?.id });
                  }}
                  disabled
                >
                  Edit
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="dropdown-item py-2 px-3"
                  onClick={(e) => {
                    e.preventDefault();
                    setShow({
                      isVisible: true,
                      type: 'delete-carrier',
                      carrier: { name: carrier, id: carrierData?.id },
                    });
                  }}
                  disabled
                >
                  Delete
                </button>
              </li>
            </ul>
          </div>
        </div>
      </td>
    </tr>
  );
}

export default CarrierMRCList;
