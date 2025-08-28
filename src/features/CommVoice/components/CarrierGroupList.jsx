import React from 'react';
import { Link } from 'react-router-dom';
import CheckboxTickChat from '../../../common/components/forms/CheckboxTIckChat';

function CarrierGroupList({
  carrierId,
  carriersIp,
  carrierGroup,
  region,
  carriersPort,
  localSwitch,
  localSwitchCount,
  usage,
  enabled,
  handleBulkSelection,
  selectedForBulkItems,
  setShow,
  formik,
  batchCount,
  selectBatchIds,
  batch,
  isAuthRequired,
  CarrierCredentials,
  usageHistory,
}) {
  return (
    <tr className="carrier-table">
      <td>
        <div className="check-box">
          <input
            type="checkbox"
            id={carrierId}
            checked={selectedForBulkItems?.some(
              (group) => parseInt(group?.id, 10) === parseInt(carrierId, 10)
            )}
            onChange={() => {}}
          />
          <label
            className="text-primary mb-0"
            htmlFor={carrierId}
            onClick={() => {
              handleBulkSelection({
                type: 'telephony_vendor_carriers',
                id: parseInt(carrierId, 10),
              });
            }}
          >
            {carrierGroup?.name || '---'}
          </label>
        </div>
      </td>
      <td>{region || '---'}</td>
      <td>{carriersIp || '---'}</td>
      <td>{carriersPort || '---'}</td>
      <td className="col d-flex align-items-center gap-2">
        {localSwitchCount > 0 ? (
          <>
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                setShow({
                  isVisible: true,
                  type: 'manage-local-switches',
                  localSwitch,
                  name: carrierGroup?.name,
                  carrierId,
                });
              }}
            >
              {localSwitch[0]?.attributes?.name || '---'}
            </a>
            <div
              role="button"
              className={`bg-gray-blue rounded text-white plus-one fs-12px ${
                localSwitchCount < 2 && 'd-none'
              }`}
            >
              1+
            </div>
          </>
        ) : (
          '---'
        )}
      </td>

      <td className="text-blue-active">
        {batch[0]?.attributes?.name ? (
          <Link to="/comm-telephony/vendor-management#vendor-batch">
            {batch[0]?.attributes?.name}
          </Link>
        ) : (
          '---'
        )}
      </td>

      <td className={`${usage && 'text-blue-active'}`}>
        {usage ? (
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              setShow({
                isVisible: true,
                type: 'view-usages',
                CarrierUsage: { usage, history: usageHistory },
              });
            }}
          >
            ₹{usage}
          </a>
        ) : (
          '---'
        )}
      </td>

      <td>
        <div className="d-flex justify-content-between">
          <CheckboxTickChat
            active={enabled}
            checkid="activeId"
            toolTipId={`carriers-${carrierId}`}
            toolTipContent="Enable/Disable"
            title=""
            onChange={() => {}}
            onClick={(e) => {
              e.preventDefault();
              setShow({
                isVisible: true,
                type: enabled ? 'disable-carrier-group' : 'enable-carrier-group',
                key: `${enabled ? 'Disable' : 'Enable'}`,
                id: carrierId,
              });
            }}
          />
        </div>
      </td>
      <td>
        <div className="dropdown float-end">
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
              <a
                href="#/"
                className="dropdown-item py-2 px-3"
                onClick={(e) => {
                  e.preventDefault();
                  formik.setFieldValue('carrierName', carrierGroup?.name);
                  formik.setFieldValue('carrierRegion', region);
                  formik.setFieldValue('carrierGroup', carrierGroup?.id);
                  formik.setFieldValue('batch', batch);
                  formik.setFieldValue('batchCount', batchCount);
                  formik.setFieldValue('selectBatchIds', selectBatchIds);
                  formik.setFieldValue('carrierIp', carriersIp);
                  formik.setFieldValue('carrierPort', carriersPort);
                  formik.setFieldValue('isCarrierCredentialsActive', isAuthRequired);
                  formik.setFieldValue('username', CarrierCredentials?.username);
                  formik.setFieldValue('password', CarrierCredentials?.password);
                  formik.setFieldValue('enable', CarrierCredentials?.enable);
                  setShow({ isVisible: true, type: 'edit-carrier', carrierId });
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
                  setShow({
                    isVisible: true,
                    type: 'delete-carrier',
                    carrier: { id: carrierId, name: carrierGroup?.name },
                  });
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

export default CarrierGroupList;
