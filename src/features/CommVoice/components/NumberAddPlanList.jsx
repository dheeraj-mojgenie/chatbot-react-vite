/* eslint-disable implicit-arrow-linebreak */
import React from 'react';

function NumberAddPlanList({
  PlanId,
  number,
  mrc,
  channel,
  country,
  state,
  city,
  status,
  carrierDate,
  countryCode,
  plan,
  prefix,
  setShow,
  handleBulkSelection,
  selectedItemsForBulkSelection,
  planName,
  isCheckbox = true,
  isDropdown = true,
  updateColumn = [],
  isEnabled = true,
}) {
  return (
    <tr className="carrier-table">
      {updateColumn?.map(
        (column) =>
          column.checked && (
            <>
              {column.id === 'number' && isCheckbox && (
                <td>
                  <div className="check-box">
                    <input
                      type="checkbox"
                      id={PlanId}
                      onClick={() => {
                        handleBulkSelection({
                          type: 'telephony_vendor_carrier_plan_rate_sheets',
                          id: parseInt(PlanId, 10),
                        });
                      }}
                      checked={selectedItemsForBulkSelection?.some(
                        (group) => parseInt(group?.id, 10) === parseInt(PlanId, 10)
                      )}
                      onChange={() => {}}
                    />
                    <label className="text-primary mb-0" htmlFor={PlanId}>
                      {number}
                    </label>
                  </div>
                </td>
              )}
              {column.id === 'number' && !isCheckbox && (
                <td>
                  <label className="text-primary mb-0" htmlFor={PlanId}>
                    {number}
                  </label>
                </td>
              )}
              {column.id === 'mrc' && <td>{mrc}</td>}
              {column.id === 'channels' && <td>{channel}</td>}
              {column.id === 'country' && <td>{country}</td>}
              {column.id === 'state' && <td>{state}</td>}
              {column.id === 'city' && <td>{city}</td>}
              {column.id === 'status' && (
                <td>
                  {status}
                  {status === 'assigned' && (
                    <a
                      href="#/"
                      data-bs-toggle="tooltip"
                      onClick={(e) => e.preventDefault()}
                      data-bs-title="Assign To: John Doe"
                    >
                      <img className="ps-2" src="/assets/info-admin.svg" alt="" />
                    </a>
                  )}
                </td>
              )}
              {column.id === 'date' && <td>{carrierDate}</td>}
            </>
          )
      )}

      {isDropdown && (
        <td>
          <div className="d-flex gap-3">
            <div className="dropdown" style={{ marginLeft: '3px' }}>
              <a href="#/" className="" data-bs-toggle="dropdown" aria-expanded="false">
                <img src="/assets/vertical-dot.svg" alt="" />
              </a>
              <ul className="dropdown-menu dropdown-menu-group p-1">
                <li>
                  <a
                    href="#/"
                    // data-bs-toggle="offcanvas"
                    // data-bs-target="#offcanvasViewDetails"
                    onClick={(e) => {
                      e.preventDefault();
                      setShow({
                        isVisible: true,
                        type: 'did-plan-details',
                        id: PlanId,
                        data: {
                          ...plan.attributes,
                          country_id: country,
                          state_id: state,
                          city_id: city,
                          plan_name: planName,
                        },
                      });
                    }}
                    className="dropdown-item py-2 px-3"
                  >
                    View details
                  </a>
                </li>
                <li>
                  <a
                    href="#/"
                    // data-bs-toggle="modal"
                    // data-bs-target="#disableModal"
                    className="dropdown-item py-2 px-3"
                    onClick={() => {
                      setShow({
                        isVisible: true,
                        type: `${isEnabled ? 'disable-did-plan' : 'enable-did-plan'}`,
                        key: `${isEnabled ? 'Disable' : 'Enable'}`,
                        name: planName,
                        id: PlanId,
                        isEnabled,
                      });
                    }}
                  >
                    Disable
                  </a>
                </li>
                <li>
                  <a
                    href="#/"
                    // data-bs-toggle="offcanvas"
                    // data-bs-target="#offcanvasSetRole"
                    // aria-controls="offcanvasSetRole"
                    className="dropdown-item py-2 px-3"
                    onClick={(e) => {
                      e.preventDefault();
                      setShow({
                        isVisible: true,
                        type: 'set-value',
                        id: PlanId,
                        data: {
                          country: plan?.attributes?.country_id,
                          state: plan?.attributes?.state_id,
                          city: plan?.attributes?.city_id,
                          number,
                          countryCode,
                          channels: channel,
                          prefix,
                          mrc,
                          planName,
                          status,
                        },
                      });
                    }}
                  >
                    Set value
                  </a>
                </li>
                <li>
                  <a
                    href="#/"
                    // data-bs-toggle="modal"
                    // data-bs-target="#editNewRecord"
                    className="dropdown-item py-2 px-3"
                    onClick={(e) => {
                      e.preventDefault();
                      setShow({
                        isVisible: true,
                        type: 'edit-record',
                        id: PlanId,
                        data: {
                          country: plan?.attributes?.country_id,
                          state: plan?.attributes?.state_id,
                          city: plan?.attributes?.city_id,
                          number,
                          countryCode,
                          channels: channel,
                          prefix,
                          mrc,
                          planName,
                        },
                      });
                    }}
                  >
                    Edit Entry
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
                        type: 'delete-plan',
                        id: PlanId,
                        data: { number, name: planName },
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
      )}
      {!isDropdown && <td />}
    </tr>
  );
}

export default NumberAddPlanList;
