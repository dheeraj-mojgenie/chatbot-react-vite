import React from 'react';
import { Link } from 'react-router-dom';
import { Tooltip } from 'react-tooltip';
import CheckboxTickChat from '../../../common/components/forms/CheckboxTIckChat';

function VendorCarriersList({
  carrierId,
  carrierData,
  localSwitchName,
  localSwitchCount,
  carrierGroupName,
  createdDate,
  batchIds,
  batches,
  switches,
  formik,
  setShow,
  bulkSelectedItems,
  handleBulkSelection,
  display = 'd-none',
}) {
  return (
    <tr className="carrier-table">
      <td>
        <div className="check-box">
          <input
            type="checkbox"
            id={carrierId}
            checked={bulkSelectedItems?.some(
              (carrier) => parseInt(carrier?.id, 10) === parseInt(carrierId, 10)
            )}
            onChange={() => {}}
          />
          <label
            className="text-primary mb-0"
            htmlFor={carrierData?.carrier_group_id}
            onClick={() => {
              handleBulkSelection({
                type: 'telephony_vendor_carriers',
                id: parseInt(carrierId, 10),
              });
            }}
          >
            {carrierData?.name || '---'}
          </label>
        </div>
      </td>
      <td>{carrierData?.region || '---'}</td>
      <td>{carrierData?.ip || '---'}</td>
      <td>{carrierData?.port || '---'}</td>
      <td className="d-flex align-items-center gap-2">
        {localSwitchCount ? (
          <>
            <Link
              to={`/comm-telephony/vendor-carriers-local-switch/${carrierId}`}
              data-tooltip-id={`switches-${carrierId}`}
            >
              {localSwitchName || 0}{' '}
              {localSwitchCount > 1 ? (
                <span
                  style={{
                    width: '10px',
                    height: '10px',
                    backgroundColor: 'Gray',
                    padding: '2px',
                    borderRadius: '3px',
                    color: 'white',
                  }}
                >
                  1+
                </span>
              ) : null}
            </Link>
            <Tooltip id={`switches-${carrierId}`} content="View Local Switches" place="top" />
          </>
        ) : (
          <p className="mb-0">---</p>
        )}
        <div className={`bg-gray-blue rounded text-white plus-one fs-12px ${display}`}>1+</div>
      </td>
      <td className="text-blue-active">
        {carrierGroupName ? (
          <>
            <Link
              to="/comm-telephony/vendor-management#vendor-plans-and-packges"
              data-tooltip-id={`group-${carrierId}`}
            >
              {carrierGroupName}
            </Link>
            <Tooltip id={`group-${carrierId}`} content="View Group" place="top" />
          </>
        ) : (
          <p className="mb-0">---</p>
        )}
      </td>

      <td className="d-flex align-items-center gap-2">
        {carrierData?.batches_count ? (
          <>
            <Link
              to={`/comm-telephony/vendor-carrier-batch/${carrierId}`}
              data-tooltip-id={`batches-${carrierId}`}
            >
              {`${carrierData?.batches_count} Batch`}
            </Link>
            <Tooltip id={`batches-${carrierId}`} content="View Batches" place="top" />
          </>
        ) : (
          <p className="mb-0">---</p>
        )}
      </td>

      <td>
        <div className="d-flex align-items-center gap-2">
          {carrierData?.usage_amount ? (
            <>
              <Link
                to={`/comm-telephony/vendor-carrier-usage/${carrierId}`}
                data-tooltip-id={`usage-${carrierId}`}
              >
                ₹{carrierData?.usage_amount}
              </Link>
              <Tooltip id={`usage-${carrierId}`} content="View Usage Summary" place="top" />
            </>
          ) : (
            <p className="mb-0">---</p>
          )}
        </div>
      </td>
      <td>{createdDate}</td>
      <td>
        <div className="d-flex gap-3 justify-content-between">
          <CheckboxTickChat
            checkid="activeId"
            title=""
            toolTipId={`active-${carrierId}`}
            toolTipContent="Enable/Disable"
            active={carrierData?.is_enabled}
            onChange={() => {}}
            onClick={(e) => {
              e.preventDefault();
              setShow({
                isVisible: true,
                type: carrierData?.is_enabled ? 'disable-carrier' : 'enable-carrier',
                key: `${carrierData?.is_enabled ? 'Disable' : 'Enable'}`,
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
                  setShow({
                    isVisible: true,
                    type: 'view-carrier-details',
                    carrierId,
                    carriersData: {
                      ...carrierData,
                      batches,
                      switches,
                      carrier_group_name: carrierGroupName,
                    },
                  });
                }}
              >
                View details
              </a>
            </li>
            <li>
              <a
                href="#/"
                className="dropdown-item py-2 px-3"
                onClick={(e) => {
                  e.preventDefault();
                  setShow({ isVisible: true, type: 'edit-carrier', carrierId });
                  formik.setFieldValue('carrierName', carrierData?.name);
                  formik.setFieldValue('carrierRegion', carrierData?.region);
                  formik.setFieldValue('carrierGroup', carrierData?.carrier_group_id);
                  formik.setFieldValue('batch', batchIds);
                  formik.setFieldValue('carrierIp', carrierData?.ip);
                  formik.setFieldValue('carrierPort', carrierData?.port);
                  formik.setFieldValue(
                    'isCarrierCredentialsActive',
                    carrierData?.is_authentication_required
                  );
                  formik.setFieldValue('username', carrierData?.username);
                  formik.setFieldValue('password', carrierData?.password);
                  formik.setFieldValue('enable', carrierData?.is_enabled);
                }}
              >
                Edit carrier
              </a>
            </li>
            <li>
              <button
                type="button"
                className="dropdown-item py-2 px-3"
                onClick={(e) => {
                  e.preventDefault();
                  setShow({
                    isVisible: true,
                    type: 'view-credentials-carrier',
                    carrierName: carrierData?.name,
                    userName: carrierData?.username,
                    password: carrierData?.password,
                  });
                }}
                disabled={!carrierData?.is_authentication_required}
              >
                View credentials
              </button>
            </li>
            <li>
              <a
                href="/#"
                className="dropdown-item py-2 px-3"
                onClick={(e) => {
                  e.preventDefault();
                  setShow({ isVisible: true, type: 'delete-carrier', carrierId });
                }}
              >
                Delete carrier
              </a>
            </li>
          </ul>
        </div>
      </td>
    </tr>
  );
}

export default VendorCarriersList;
