/* eslint-disable implicit-arrow-linebreak */
import moment from 'moment';
import React from 'react';
import { Tooltip } from 'react-tooltip';

function AddPlanList({
  formik,
  plan,
  normalizedData,
  setShow = () => {},
  updateColumn = [],
  handleBulkSelection,
  selectedItemsForBulkSelection,
  isCheckBox = true,
  isMenu = true,
}) {
  return (
    <tr className="carrier-table" key={plan?.id}>
      {updateColumn?.map(
        (column) =>
          column.checked && (
            <>
              {column.id === 'areacode' && isCheckBox && (
                <td key={column.id}>
                  <div className="check-box">
                    <input
                      type="checkbox"
                      id={plan?.id}
                      onClick={() => {
                        handleBulkSelection({
                          type: 'telephony_vendor_carrier_plan_rate_sheets',
                          id: parseInt(plan?.id, 10),
                        });
                      }}
                      checked={selectedItemsForBulkSelection?.some(
                        (group) => parseInt(group?.id, 10) === parseInt(plan?.id, 10)
                      )}
                      onChange={() => {}}
                    />
                    <label className="text-primary mb-0" htmlFor={plan?.id}>
                      {plan?.attributes?.area_code || '---'}
                    </label>
                  </div>
                </td>
              )}
              {column.id === 'areacode' && !isCheckBox && (
                <td>
                  <div className="d-flex">
                    <p className="mb-0 text-primary">{plan?.attributes?.area_code || '---'}</p>
                  </div>
                </td>
              )}
              {column.id === 'buyrate' && (
                <td>
                  <div className="d-flex align-items-center">
                    <p className="mb-0">
                      {parseFloat(plan?.attributes?.buy_rate?.attributes?.rate, 10).toFixed(1) ||
                        '---'}
                      {plan?.attributes?.buy_rate?.attributes?.rate && (
                        <>
                          <a
                            href="/#"
                            onClick={(e) => {
                              e.preventDefault();
                            }}
                            data-tooltip-id={`tooltip-buy-rate-${plan?.id}`}
                          >
                            <img className="ps-2" src="/assets/info-admin.svg" alt="" />
                          </a>
                          <Tooltip
                            id={`tooltip-buy-rate-${plan?.id}`}
                            content={`Updated on: ${moment(
                              plan?.attributes?.buy_rate?.attributes?.updated_at
                            ).format('YYYY/MM/DD')}`}
                            place="top"
                          />
                        </>
                      )}
                    </p>
                  </div>
                </td>
              )}
              {column.id === 'buystartnextpulse' && (
                <td>
                  {`${plan?.attributes?.buy_rate?.attributes?.start_pulse} / ${plan?.attributes?.buy_rate?.attributes?.next_pulse}` ||
                    '---'}
                </td>
              )}
              {column.id === 'buyeffectiveon' && (
                <td>
                  {moment(plan?.attributes?.buy_rate?.attributes?.effective_on).format(
                    'DD/MM/YYYY hh:mm A'
                  ) || '---'}
                </td>
              )}
              {column.id === 'sellrate' && (
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <p className="mb-0">
                      {parseInt(plan?.attributes?.sell_rate?.attributes?.rate, 10).toFixed(1) ||
                        '---'}
                      {plan?.attributes?.sell_rate?.attributes?.rate && (
                        <>
                          <a
                            href="/#"
                            data-bs-toggle="tooltip"
                            onClick={(e) => {
                              e.preventDefault();
                            }}
                            data-tooltip-id={`tooltip-sell-rate-${plan?.id}`}
                          >
                            <img className="ps-2" src="/assets/info-admin.svg" alt="" />
                          </a>
                          <Tooltip
                            id={`tooltip-sell-rate-${plan?.id}`}
                            content={`Updated on: ${moment(
                              plan?.attributes?.sell_rate?.attributes?.updated_at
                            ).format('YYYY/MM/DD')}`}
                            place="top"
                          />
                        </>
                      )}
                    </p>
                  </div>
                </td>
              )}
              {column.id === 'sellstartnextpulse' && (
                <td>
                  {`${plan?.attributes?.sell_rate?.attributes?.start_pulse} / ${plan?.attributes?.sell_rate?.attributes?.next_pulse}` ||
                    '---'}
                </td>
              )}
              {column.id === 'selleffectiveon' && (
                <td>
                  <p className="mb-0 text-primary">
                    {moment(plan?.attributes?.sell_rate?.attributes?.effective_on).format(
                      'DD/MM/YYYY hh:mm A'
                    ) || '---'}
                  </p>
                </td>
              )}
              {column.id === 'country' && (
                <td>
                  <p className="mb-0 text-primary">
                    {normalizedData?.country?.[plan?.attributes?.country_id]?.attributes?.name ||
                      '---'}
                  </p>
                </td>
              )}
              {column.id === 'state' && (
                <td>
                  <p className="mb-0 text-primary">
                    {normalizedData?.state?.[plan?.attributes?.state_id]?.attributes?.name || '---'}
                  </p>
                </td>
              )}
              {column.id === 'city' && (
                <td>
                  <p className="mb-0 text-primary">
                    {normalizedData?.city?.[plan?.attributes?.city_id]?.attributes?.name || '---'}
                  </p>
                </td>
              )}
            </>
          )
      )}
      <td>
        <div className="d-flex gap-3 justify-content-between">
          <div className={`dropdown ${isMenu ? '' : 'd-none'}`}>
            <a href="#/" className="" data-bs-toggle="dropdown" aria-expanded="false">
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
                      type: 'plan-details',
                      id: plan?.id,
                      planDetails: {
                        ...plan?.attributes,
                        country_id:
                          normalizedData?.country?.[plan?.attributes?.country_id]?.attributes?.name,
                        state_id:
                          normalizedData?.state?.[plan?.attributes?.state_id]?.attributes?.name,
                        city_id:
                          normalizedData?.city?.[plan?.attributes?.city_id]?.attributes?.name,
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
                    setShow({
                      isVisible: true,
                      type: plan?.attributes?.is_enabled
                        ? 'disable-carrier-plan-rate-sheet'
                        : 'enable-carrier-plan-rate-sheet',
                      key: `${plan?.attributes?.is_enabled ? 'Disable' : 'Enable'}`,
                      id: plan?.id,
                    });
                  }}
                >
                  {plan?.attributes?.is_enabled ? 'Disable' : 'Enable'}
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
                      type: 'set-value',
                      rateSheetDetails: {
                        country: plan?.attributes?.country_id,
                        state: plan?.attributes?.state_id,
                        city: plan?.attributes?.city_id,
                        areaCode: plan?.attributes?.area_code,
                        buy: {
                          startPluse: plan?.attributes?.buy_rate?.attributes?.start_pulse,
                          nextPulse: plan?.attributes?.buy_rate?.attributes?.next_pulse,
                          effectiveDate: plan?.attributes?.buy_rate?.attributes?.effective_on,
                        },
                        sell: {
                          startPluse: plan?.attributes?.sell_rate?.attributes?.start_pulse,
                          nextPulse: plan?.attributes?.sell_rate?.attributes?.next_pulse,
                          effectiveDate: plan?.attributes?.sell_rate?.attributes?.effective_on,
                        },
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
                  className="dropdown-item py-2 px-3"
                  onClick={(e) => {
                    e.preventDefault();
                    formik.setFieldValue('country', plan?.attributes?.country_id);
                    formik.setFieldValue('state', plan?.attributes?.state_id);
                    formik.setFieldValue('city', plan?.attributes?.city_id);
                    formik.setFieldValue('areaCode', plan?.attributes?.area_code);
                    formik.setFieldValue('buyRate', plan?.attributes?.buy_rate?.attributes?.rate);
                    formik.setFieldValue(
                      'buyEffectiveOn',
                      plan?.attributes?.buy_rate?.attributes?.effective_on
                    );
                    formik.setFieldValue(
                      'buyStarPulse',
                      plan?.attributes?.buy_rate?.attributes?.start_pulse
                    );
                    formik.setFieldValue(
                      'buyNextPluse',
                      plan?.attributes?.buy_rate?.attributes?.next_pulse
                    );
                    formik.setFieldValue('sellRate', plan?.attributes?.sell_rate?.attributes?.rate);
                    formik.setFieldValue(
                      'sellEffectiveOn',
                      plan?.attributes?.sell_rate?.attributes?.effective_on
                    );
                    formik.setFieldValue(
                      'sellStarPulse',
                      plan?.attributes?.buy_rate?.attributes?.start_pulse
                    );
                    formik.setFieldValue(
                      'sellNextPluse',
                      plan?.attributes?.buy_rate?.attributes?.next_pulse
                    );
                    formik.setFieldValue('enable', plan?.attributes?.is_enabled);
                    setShow({
                      isVisible: true,
                      type: 'edit-carrier-rate-sheet',
                      id: plan?.id,
                    });
                  }}
                >
                  Edit Entry
                </a>
              </li>
              <li>
                <a
                  href="/#"
                  className="dropdown-item py-2 px-3"
                  onClick={(e) => {
                    e.preventDefault();
                    setShow({
                      isVisible: true,
                      type: 'delete-carrier-plan-rate-sheet',
                      id: plan?.id,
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

export default AddPlanList;
