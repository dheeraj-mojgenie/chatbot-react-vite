/* eslint-disable implicit-arrow-linebreak */
import React, { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import { getFormErrorMessage, isFormFieldValid } from '../../../../../common/helpers/utils';
import Checkbox from '../../../../../common/components/forms/Checkbox';
import SelectboxUpdated from '../../../../CommVoiceAdmin/components/modals/SelectboxUpdated';
import CheckboxSlider from '../../../../../common/components/forms/CheckboxSlider';
import SelectBoxWithSearch from '../common/SelectBoxWithSearch';
import DateAndTimePicker from '../common/DateAndTimePicker';
import DualDropdown from '../common/DualDropdown';

function Configuration({
  formik,
  handleClick,
  handleBack,
  onCancel,
  didNumberList,
  campainList,
  agentsList,
  departmentsList,
}) {
  const [query, setQuery] = useState('');
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const {
    selectAgentOrGroup,
    configCallRouting,
    configEnableRetry,
    configRetryLimit,
    configRetryInterval,
    configRetryMethod,
    configCampaignStatusName,
    configCallStatusName,
    getStartedNature,
    configStartByAgentName,
    configStartByGroupName,
    configDIDNumberIds,
    configCampaignStatusKey,
    configCallStatusKey,
    configStartByGroupId,
    configStartByAgentId,
    configCampaignEndBy,
    configCampaignStartOn,
  } = formik.values;

  const handleCheckboxChange = (event) => {
    const selectedCheckboxes = formik.values?.configRetryStatus;
    const { name, checked } = event.target;
    if (checked) {
      formik.setFieldValue('configRetryStatus', [...selectedCheckboxes, name]);
    } else {
      formik.setFieldValue(
        'configRetryStatus',
        selectedCheckboxes?.filter((checkboxId) => checkboxId !== name)
      );
    }
  };

  const buttonMinusStyle = {
    position: 'absolute',
    left: '0',
    height: '100%',
    top: '0',
    border: 'none',
    width: '36px',
    borderRight: '1px solid #ddd',
    background: '#fff',
  };

  const buttonPlusStyle = {
    position: 'absolute',
    right: '0',
    height: '100%',
    top: '0',
    border: 'none',
    width: '36px',
    borderLeft: '1px solid #ddd',
    background: '#fff',
  };

  const getCountryNameById = (id, data) => {
    const foundCountry = data.find(({ id: ListId }) => parseInt(ListId, 10) === parseInt(id, 10));
    return foundCountry?.attributes?.name || '';
  };
  const getCountryNameById2 = (id, data) => {
    const foundCountry = data.find(({ id: ListId }) => parseInt(ListId, 10) === parseInt(id, 10));
    return foundCountry?.attributes?.first_name || '';
  };

  useEffect(() => {
    formik.setFieldValue(
      'configCampaignStatusName',
      getCountryNameById(configCampaignStatusKey, campainList)
    );
  }, [configCampaignStatusKey, campainList]);

  useEffect(() => {
    formik.setFieldValue(
      'configCallStatusName',
      getCountryNameById(configCallStatusKey, campainList)
    );
  }, [configCallStatusKey, campainList]);

  useEffect(() => {
    formik.setFieldValue(
      'configStartByGroupName',
      getCountryNameById(configStartByGroupId, departmentsList)
    );
  }, [configStartByGroupId, departmentsList]);

  useEffect(() => {
    formik.setFieldValue(
      'configStartByAgentName',
      getCountryNameById2(configStartByAgentId, agentsList)
    );
  }, [configStartByAgentId, agentsList]);

  const minDateTime = dayjs().startOf('minute');

  return (
    <div>
      <h4 className="fs-14px fw-500">Configure Campaign</h4>
      <p className="fs-13px">Configure your campaign associated data</p>
      <div className="bg-seashell rounded p-4">
        <div className="row">
          <div className="col-lg-12">
            <label className="d-block mb-2" htmlFor="">
              DID Number
            </label>
          </div>
          <div className="col-lg-5 ">
            <div className="upload-wrapper" style={{ maxWidth: '700px', width: '100%' }}>
              <SelectBoxWithSearch
                options={didNumberList}
                nameAttribute="number"
                placeholderText="Select did number"
                isBulkSelection
                bulkSelectionType="did_numbers"
                bulkSelected={configDIDNumberIds}
                bulkOnChange={(item) => {
                  formik.setFieldValue('configDIDNumberIds', item);
                }}
                selectedId={formik.values?.configDIDNumbersId}
                errorBorderColor={isFormFieldValid(formik, 'configDIDNumberIds')}
                errorMessage={getFormErrorMessage(formik, 'configDIDNumberIds')}
              />
            </div>
          </div>

          <div className="col-lg-7 d-md-block d-none pt-3" style={{ marginTop: '-4px' }}>
            <div className="row">
              <div className="col-md-6">
                <div className="d-flex align-items-center gap-4 ps-3">
                  <div>Call Routing:</div>
                  <div className="">
                    <div className="">
                      <input
                        id="sequential"
                        className="gs-radio"
                        name="compose-radio1"
                        type="radio"
                        value="sequential"
                        defaultChecked={configCallRouting === 'sequential'}
                        onClick={(e) => {
                          formik.setFieldValue('configCallRouting', e.target.value);
                        }}
                      />
                      <label
                        htmlFor="sequential"
                        className="radio-tick-label text-primary fs-13px fw-400"
                      >
                        Sequential
                        <span
                          data-bs-toggle="tooltip"
                          data-bs-placement="top"
                          title="Distribute incoming call to a queue of agent or group in a sequential order."
                          className="d-inline-block ms-1"
                        >
                          <img src="/campaign/Info.svg" alt="" />
                        </span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="">
                  <input
                    id="round-robin"
                    className="gs-radio"
                    name="compose-radio1"
                    type="radio"
                    value="round-robin"
                    defaultChecked={configCallRouting === 'round-robin'}
                    onClick={(e) => {
                      formik.setFieldValue('configCallRouting', e.target.value);
                    }}
                  />
                  <label
                    htmlFor="round-robin"
                    className="radio-tick-label text-primary fs-13px fw-400"
                  >
                    Round-robin
                    <span
                      data-bs-toggle="tooltip"
                      data-bs-placement="top"
                      title="Distributes incoming calls evenly among the specific group of agents rather than routing calls to the next available agent."
                      className="d-inline-block ms-1"
                    >
                      <img src="/campaign/Info.svg" alt="" />
                    </span>
                  </label>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-12 d-md-none d-block mt-4">
            <div className="row">
              <div className="col-sm-2 mb-3">
                <div>Call Type:</div>
              </div>
              <div className="col-sm-3 mb-3">
                <div className="">
                  <input
                    id="sequential1"
                    className="gs-radio"
                    name="compose-radio2"
                    type="radio"
                    value="sequential"
                    checked={configCallRouting === 'sequential'}
                    onChange={(e) => {
                      formik.setFieldValue('configCallRouting', e.target.value);
                    }}
                  />
                  <label
                    htmlFor="sequential1"
                    className="radio-tick-label text-primary fs-13px fw-400"
                  >
                    Sequential
                    <span
                      data-bs-toggle="tooltip"
                      data-bs-placement="top"
                      title="Distribute incoming call to a queue of agent or group in a sequential order."
                      className="d-inline-block ms-1"
                    >
                      <img src="/campaign/Info.svg" alt="" />
                    </span>
                  </label>
                </div>
              </div>
              <div className="col-sm-3">
                <div className="">
                  <input
                    id="round-robin1"
                    className="gs-radio"
                    name="compose-radio2"
                    type="radio"
                    value="round-robin"
                    checked={configCallRouting === 'round-robin'}
                    onChange={(e) => {
                      formik.setFieldValue('configCallRouting', e.target.value);
                    }}
                  />
                  <label
                    htmlFor="round-robin1"
                    className="radio-tick-label text-primary fs-13px fw-400"
                  >
                    Round-robin
                    <span
                      data-bs-toggle="tooltip"
                      data-bs-placement="top"
                      title="Distributes incoming calls evenly among the specific group of agents rather than routing calls to the next available agent."
                      className="d-inline-block ms-1"
                    >
                      <img src="/campaign/Info.svg" alt="" />
                    </span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-seashell rounded p-4 mt-3">
        <h4 className="mt-0 mb-2 fs-13px fw-500">Campaign Schedule</h4>
        <div className="row">
          {getStartedNature === 'predictive-dialing' && (
            // <div className="col-lg-5">
            <div className="col-lg-4 ">
              <div>
                <DualDropdown
                  label="Campaign Start by"
                  selectList={selectAgentOrGroup}
                  onclickSelectList1={() => formik.setFieldValue('selectAgentOrGroup', false)}
                  onclickSelectList2={() => formik.setFieldValue('selectAgentOrGroup', true)}
                  selectedoption1={
                    configStartByGroupName === '' ? 'Select agent or group' : configStartByGroupName
                  }
                  selectedoption2={
                    configStartByAgentName === '' ? 'Select agent or group' : configStartByAgentName
                  }
                  options1={departmentsList}
                  options2={agentsList}
                  errorBorder={isFormFieldValid(
                    formik,
                    selectAgentOrGroup ? 'configStartByAgentName' : 'configStartByGroupName'
                  )}
                  errorMessage={
                    selectAgentOrGroup
                      ? getFormErrorMessage(formik, 'configStartByAgentName')
                      : getFormErrorMessage(formik, 'configStartByGroupName')
                  }
                  onChangeOptions1={(id) => {
                    formik.setFieldValue('configStartByGroupId', parseInt(id, 10));
                  }}
                  onChangeOptions2={(id) => {
                    formik.setFieldValue('configStartByAgentId', parseInt(id, 10));
                  }}
                  setQuery={setQuery}
                  query={query}
                />
              </div>
            </div>
          )}
          <div
            className="col-lg-3 mb-md-0 mb-3 "
            style={{ width: screenWidth >= 992 ? 'auto' : '100%' }}
          >
            <DateAndTimePicker
              label="Campaign Start On"
              name="configCampaignStartOn"
              onChanged={(event) => {
                if (event) {
                  formik.setFieldValue(
                    'configCampaignStartOn',
                    event.format('YYYY-MM-DDTHH:mm:ss')
                  );
                }
              }}
              defaultValue={dayjs(configCampaignStartOn)}
              onError={isFormFieldValid(formik, 'configCampaignStartOn')}
              minDateTime={minDateTime}
            />
            {getFormErrorMessage(formik, 'configCampaignStartOn')}
          </div>
          <div className="col-lg-3 " style={{ width: screenWidth >= 992 ? 'auto' : '100%' }}>
            <DateAndTimePicker
              label="Campaign End By"
              name="configCampaignEndBy"
              onChanged={(event) => {
                if (event) {
                  formik.setFieldValue('configCampaignEndBy', event.format('YYYY-MM-DDTHH:mm:ss'));
                }
              }}
              defaultValue={dayjs(configCampaignEndBy)}
              onError={isFormFieldValid(formik, 'configCampaignEndBy')}
            />
            {getFormErrorMessage(formik, 'configCampaignEndBy')}
          </div>
        </div>
      </div>

      <div className="bg-seashell rounded p-4 mt-3">
        <div className="d-flex gap-3 align-items-center">
          <CheckboxSlider
            checked={configEnableRetry}
            onClick={() => {
              formik.setFieldValue('configEnableRetry', !configEnableRetry);
            }}
          />
          <label htmlFor="configEnableRetry">Enable Retry</label>
          {getFormErrorMessage(formik, 'configEnableRetry')}
        </div>

        <div className={`mt-4 settings-section ${configEnableRetry ? '' : 'd-none'}`}>
          <div className="d-flex align-items-center gap-3 mb-3 flex-md-nowrap flex-wrap">
            <div>Retry call if:</div>
            <div>
              <Checkbox
                title="No Answer"
                id="checkbox1"
                name="no-answer"
                checked={formik?.values?.configRetryStatus?.includes('no-answer')}
                onChange={handleCheckboxChange}
              />
            </div>
            <div>
              <Checkbox
                title="Busy"
                id="checkbox2"
                name="busy"
                checked={formik?.values?.configRetryStatus?.includes('busy')}
                onChange={handleCheckboxChange}
              />
            </div>
            <div>
              <Checkbox
                title="Failed"
                id="checkbox3"
                name="failed"
                checked={formik?.values?.configRetryStatus?.includes('failed')}
                onChange={handleCheckboxChange}
              />
            </div>
          </div>
          <div className="row">
            <div className="col-md-3 mb-md-0 mb-3">
              <div>
                <label htmlFor="" className="fs-13px mb-1">
                  Retry limit (Min)
                </label>
                <div
                  className="form-control position-relative overflow-hidden bg-white d-flex align-items-center"
                  style={{ height: '36px', paddingLeft: '50px' }}
                >
                  <button
                    type="button"
                    style={buttonMinusStyle}
                    onClick={() => {
                      formik.setFieldValue('configRetryLimit', Math.max(configRetryLimit - 1, 0));
                    }}
                  >
                    <img src="/campaign/minus.svg" alt="" />
                  </button>
                  <button
                    type="button"
                    style={buttonPlusStyle}
                    onClick={() => {
                      formik.setFieldValue('configRetryLimit', Math.max(configRetryLimit + 1));
                    }}
                  >
                    <img src="/campaign/plus.svg" alt="" />
                  </button>
                  {configRetryLimit}
                </div>
              </div>
            </div>

            <div className="col-md-3 mb-md-0 mb-3">
              <div>
                <label htmlFor="" className="fs-13px mb-1">
                  Retry Interval (Min)
                </label>
                <div
                  className="form-control position-relative overflow-hidden bg-white d-flex align-items-center"
                  style={{ height: '36px', paddingLeft: '50px' }}
                >
                  <button
                    type="button"
                    style={buttonMinusStyle}
                    onClick={() => {
                      formik.setFieldValue(
                        'configRetryInterval',
                        Math.max(configRetryInterval - 1, 0)
                      );
                    }}
                  >
                    <img src="/campaign/minus.svg" alt="" />
                  </button>
                  <button
                    type="button"
                    style={buttonPlusStyle}
                    onClick={() => {
                      formik.setFieldValue(
                        'configRetryInterval',
                        Math.max(configRetryInterval + 1)
                      );
                    }}
                  >
                    <img src="/campaign/plus.svg" alt="" />
                  </button>
                  {configRetryInterval}
                </div>
              </div>
            </div>
            <div className="col-md-3 mb-md-0 mb-3">
              <SelectboxUpdated
                label="Retry Method"
                options={[
                  { id: 0, attributes: { name: 'Linear' } },
                  { id: 1, attributes: { name: 'Exponential' } },
                ]}
                isError={isFormFieldValid(formik, 'configRetryMethod')}
                onChange={(contact) => {
                  formik.setFieldValue(
                    'configRetryMethod',
                    contact?.attributes?.name === 'Linear' ? 'linear' : 'exponential'
                  );
                }}
                initialValue="Linear"
                selected={configRetryMethod}
              />
              {getFormErrorMessage(formik, 'configRetryMethod')}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-seashell rounded p-4 mt-3">
        <div className="row">
          <div className="col-sm-6 mb-md-0 mb-3">
            <SelectboxUpdated
              isError={isFormFieldValid(formik, 'configCampaignStatusKey')}
              label="Campaign Status Callback API"
              name="configCampaignStatusKey"
              options={campainList}
              onChange={(status) => {
                formik.setFieldValue('configCampaignStatusKey', parseInt(status?.id, 10));
                formik.setFieldValue('configCampaignStatusName', status?.attributes?.name);
              }}
              initialValue="Select Api"
              selected={configCampaignStatusName}
            />
            {getFormErrorMessage(formik, 'configCampaignStatusKey')}
          </div>
          <div className="col-sm-6">
            <SelectboxUpdated
              isError={isFormFieldValid(formik, 'configCallStatusKey')}
              label="Call Status Callback API"
              name="configCallStatusKey"
              options={campainList}
              selected={configCallStatusName}
              initialValue="Select Api"
              onChange={(Status) => {
                formik.setFieldValue('configCallStatusKey', parseInt(Status?.id, 10));
                formik.setFieldValue('configCallStatusName', Status?.attributes?.name);
              }}
            />
            {getFormErrorMessage(formik, 'configCallStatusKey')}
          </div>
        </div>
      </div>

      <div className="d-flex align-items-center gap-2 mt-4">
        <button
          type="button"
          className="btn bg-black fw-medium fs-14px text-white px-3 py-12px "
          onClick={handleClick}
        >
          Next
        </button>
        <button
          type="button"
          className="d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-3 py-12px ms-2"
          onClick={handleBack}
        >
          Back
        </button>
        <button
          type="button"
          className="d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-3 py-12px ms-2"
          onClick={onCancel}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default Configuration;
