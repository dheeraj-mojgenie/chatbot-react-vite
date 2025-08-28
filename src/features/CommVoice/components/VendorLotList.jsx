/* eslint-disable max-len */
import React from 'react';
import moment from 'moment';
import { Tooltip } from 'react-tooltip';
import { Link } from 'react-router-dom';
import CheckboxTickChat from '../../../common/components/forms/CheckboxTIckChat';
import useStore from '../store/store';

function VendorLotList({
  lotId,
  lot,
  batchName,
  carrierId,
  carrierName,
  mrcMrcInc,
  didTfPlan,
  numberType,
  didTfCount,
  channels,
  localSwitchName,
  localSwitchCount,
  setShow,
  lotBulkSelection,
  handleLotBulkSelection,
  localSwitchData,
  didTfPlanId,
}) {
  const { setVendorLotId, setVendorLotType } = useStore();
  return (
    <tr className="lot-table">
      <td>
        <div className="check-box">
          <input
            type="checkbox"
            id={lotId}
            onChange={() => {}}
            onClick={() => {
              handleLotBulkSelection({
                type: 'telephony_vendor_lots',
                id: parseInt(lotId, 10),
              });
            }}
            checked={lotBulkSelection?.some(
              (lots) => parseInt(lots?.id, 10) === parseInt(lotId, 10)
            )}
          />
          <label className="text-primary mb-0" htmlFor={lotId}>
            {lot?.name || '---'}
          </label>
        </div>
      </td>
      <td className="text-blue-active">
        {batchName ? (
          <Link to="/comm-telephony/vendor-management#vendor-batch">{batchName}</Link>
        ) : (
          '---'
        )}
      </td>
      {/* <td className="text-blue-active">
        {carrierName ? (
          <Link to={`/comm-telephony/vendor-carriers-local-switch/${carrierId}`}>
            {carrierName}
          </Link>
        ) : (
          '---'
        )}
      </td> */}
      <td>
        <div className="d-flex gap-2">
          {mrcMrcInc ? (
            <>
              <Link
                to={`/comm-telephony/vendor-lot-mrc-details/${lotId}`}
                data-tooltip-id={`mrc-details-${lotId}`}
              >
                {mrcMrcInc}
              </Link>{' '}
              <Tooltip id={`mrc-details-${lotId}`} content="View MRC details" place="top" />
            </>
          ) : (
            '---'
          )}
        </div>
      </td>
      <td className="text-blue-active">
        {didTfPlan ? (
          <Link to={`/comm-telephony/vendor-did/${didTfPlanId}`}>{didTfPlan}</Link>
        ) : (
          '---'
        )}
      </td>
      <td>
        <p className=" mb-0">{numberType || '---'}</p>
      </td>
      <td>{didTfCount || '---'}</td>
      <td>
        {channels ? (
          <>
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                setShow({
                  isVisible: true,
                  type: 'show-channelDetails',
                  lotId,
                  lotName: lot?.name,
                });
              }}
            >
              <span data-tooltip-id={`channels-${lotId}`}>{channels}</span>
            </a>
            <Tooltip id={`channels-${lotId}`} content="View Channel details" place="top" />
          </>
        ) : (
          '---'
        )}
      </td>
      <td className="col d-flex gap-2">
        {localSwitchName ? (
          <>
            <Link
              to={`/comm-telephony/vendor-lot-local-switchList/${carrierId}`}
              data-tooltip-id={`local-switchList-${lotId}`}
              onClick={() => {
                setVendorLotId(lotId);
              }}
            >
              {localSwitchName}
            </Link>
            <Tooltip id={`local-switchList-${lotId}`} content="View Local Switch" place="top" />
          </>
        ) : (
          '---'
        )}
        {localSwitchCount > 1 && localSwitchName ? (
          <div
            role="button"
            className="local-switchList bg-gray-blue rounded text-white plus-one fs-12px d-block"
          >
            {localSwitchCount - 1}+
          </div>
        ) : null}
      </td>

      <td className="text-center">
        <a href="#/" role="button" onClick={(e) => e.preventDefault()}>
          <img
            src="/assets/description.svg"
            alt=""
            data-tooltip-id={`tooltip-description-${lotId}`}
          />
          <Tooltip id={`tooltip-description-${lotId}`} content={lot?.description} place="top" />
        </a>
      </td>

      <td className="text-center">{moment(lot?.created_at)?.format('DD-MM-YYYY, hh:mm A')}</td>
      <td>
        <div className="d-flex gap-3">
          <CheckboxTickChat
            checkid="activeId"
            title=""
            toolTipId={`active-${lotId}`}
            toolTipContent="Enable/Disable"
            active={lot?.is_enabled}
            onChange={() => {}}
            onClick={(e) => {
              e.preventDefault();
              setShow({
                isVisible: true,
                type: lot?.is_enabled ? 'disable-lot' : 'enable-lot',
                key: `${lot?.is_enabled ? 'Disable' : 'Enable'}`,
                id: lotId,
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
                    type: 'lot-details',
                    lotDetails: {
                      batchName,
                      carrierName,
                      mrcMrcInc,
                      didTfPlan,
                      numberType,
                      didTfCount,
                      channels,
                      lotName: lot?.name,
                      lotDescription: lot?.description,
                      localSwitchData,
                    },
                  });
                }}
              >
                View details
              </a>
            </li>
            <li
              onClick={(e) => {
                e.preventDefault();
                setVendorLotType('edit');
              }}
            >
              <Link
                to={`/comm-telephony/vendor-lot-new-lot/${lotId}`}
                className="dropdown-item py-2 px-3"
              >
                Edit Lot
              </Link>
            </li>
            <li>
              <Link
                to={`/comm-telephony/vendor-lot-mrc-details/${lotId}`}
                className="dropdown-item py-2 px-3"
              >
                View MRC details
              </Link>
            </li>
            <li>
              <a
                href="/#"
                className="dropdown-item py-2 px-3"
                onClick={(e) => {
                  e.preventDefault();
                  setShow({
                    isVisible: true,
                    type: 'delete-lot',
                    lot: { id: lotId, name: lot?.name },
                  });
                }}
              >
                {' '}
                Delete
              </a>
            </li>
          </ul>
        </div>
      </td>
    </tr>
  );
}

export default VendorLotList;
