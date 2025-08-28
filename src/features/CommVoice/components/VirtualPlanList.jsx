import { Link } from 'react-router-dom';
import { Tooltip } from 'react-tooltip';
import React from 'react';
import useStore from '../store/store';

function VirtualPlanList({
  groupId,
  groupData,
  carriersCount,
  createdDate,
  existCarriers,
  setShow,
  bulkSelectedItems,
  handleBulkSelection,
  setSelectedCarriers,
}) {
  const { setVendorTotalmrcData } = useStore();

  return (
    <tr className="carrier-table">
      <td>
        <div className="check-box">
          <input
            type="checkbox"
            id={groupId}
            checked={bulkSelectedItems?.some(
              (group) => parseInt(group?.id, 10) === parseInt(groupId, 10)
            )}
            onChange={() => {}}
          />
          <label
            className="text-primary mb-0 fw-normal"
            htmlFor={groupId}
            onClick={() => {
              handleBulkSelection({
                type: 'telephony_vendor_carrier_groups',
                id: parseInt(groupId, 10),
                carriersCount,
              });
            }}
          >
            {groupData?.name || '---'}
          </label>
        </div>
      </td>

      <td>
        <div className="d-flex gap-3">
          {carriersCount ? (
            <>
              <Link
                to={`/comm-telephony/vendor-view-carriers/${groupId}`}
                data-tooltip-id={`carriers-${groupId}`}
              >
                <p className="mb-0">{`${carriersCount} Carriers`}</p>
              </Link>
              <Tooltip id={`carriers-${groupId}`} content="View Carriers" place="top" />
            </>
          ) : (
            <p className="mb-0">---</p>
          )}
        </div>
      </td>

      <td>
        <div className="d-flex gap-3">
          {groupData?.usage_amount ? (
            <>
              <Link
                to={`/comm-telephony/vendor-account-due/${groupId}`}
                data-tooltip-id={`account-${groupId}`}
              >
                <p className="mb-0">{groupData?.usage_amount}</p>
              </Link>
              <Tooltip id={`account-${groupId}`} content="View Account Usage" place="top" />
            </>
          ) : (
            <p className="mb-0">---</p>
          )}
        </div>
      </td>

      <td>
        <div
          className="d-flex gap-3"
          onClick={() => {
            setVendorTotalmrcData(`${groupData?.total_mrc} / ${groupData?.total_mrc_included}`);
          }}
        >
          {groupData?.total_mrc && groupData?.total_mrc_included ? (
            <>
              <Link
                to={`/comm-telephony/vendor-carrier-mrc/${groupId}`}
                data-tooltip-id={`mrc-${groupId}`}
              >
                <p className="mb-0">{`${groupData?.total_mrc} / ${groupData?.total_mrc_included}`}</p>
              </Link>
              <Tooltip id={`mrc-${groupId}`} content="View MRC Details" place="top" />
            </>
          ) : (
            <p className="mb-0">---</p>
          )}
        </div>
      </td>

      <td className="d-flex justify-content-between gap-3 fw-normal">
        <p className="mb-0 ">{createdDate || '---'}</p>
      </td>
      <td>
        <div className="dropdown float-end">
          <a href="#/" role="button" className="" data-bs-toggle="dropdown" aria-expanded="false">
            <img src="/assets/vertical-dot.svg" alt="" />
          </a>
          <ul className="dropdown-menu dropdown-menu-group p-1">
            <li>
              <a
                href="#/"
                className="dropdown-item py-2 px-3"
                onClick={() => {
                  setShow({
                    isVisible: true,
                    type: 'carriers-group-details',
                    data: {
                      groupId,
                      groupName: groupData?.name,
                      carriersUsage: groupData?.usage_amount,
                      totalMrc: groupData?.total_mrc,
                      totalMrcInc: groupData?.total_mrc_included,
                      createdDate,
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
                  setShow({ isVisible: true, type: 'edit-carrier-group', groupId });
                }}
              >
                Edit group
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
                    type: 'add-existing-carriers-modal',
                    data: {
                      groupId,
                      groupName: groupData?.name,
                    },
                  });
                  setSelectedCarriers(existCarriers);
                }}
              >
                Add carriers to group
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
                    type: 'delete-group',
                    groupId,
                    groupName: groupData?.name,
                  });
                }}
                disabled={existCarriers?.length !== 0}
              >
                Delete group
              </button>
            </li>
          </ul>
        </div>
      </td>
    </tr>
  );
}

export default VirtualPlanList;
