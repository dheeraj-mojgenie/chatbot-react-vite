import React from 'react';
import { getFormErrorMessage, isFormFieldValid } from '../../../../../common/helpers/utils';

function CampaignNatureOption({ natureType, active, onClick, src, title, description }) {
  const handleClick = () => {
    onClick(natureType);
  };

  return (
    <div
      className={`p-3 d-flex gap-3 bg-white rounded campaign-nature-item shadow cursor-pointer border border-white ${
        active && 'active'
      }`}
      onClick={handleClick}
    >
      <div>
        <div
          className={`p-2 rounded d-flex align-items-center justify-content-center ${
            natureType === 'voice-blast' ? 'call-color' : 'predective-speech-color'
          }`}
        >
          <img src={src} alt={`${title} icon`} />
        </div>
      </div>
      <div>
        <h4 className="fs-13px fw-500 mt-0">{title}</h4>
        <p className="m-0 fs-13px text-secondary">{description}</p>
      </div>
    </div>
  );
}

function GetStarted({ formik, handleClick, onCancel }) {
  const { getStartedName, getStartedNature } = formik.values;

  const handleNatureOptionClick = (natureType) => {
    formik.setFieldValue('getStartedNature', natureType);
  };

  return (
    <div>
      <h4 className="fs-14px fw-bolder ">Get Started</h4>
      <p className="fs-13px ">Provides a unique name for your campaign</p>
      <div className="rounded p-4 bg-seashell">
        <div className="row ">
          <div className="col-md-8">
            <label htmlFor="" className="fs-13px mb-2 mt-0">
              Campaign Name
            </label>
            <input
              type="text"
              className="form-control bg-white campaign-name-input "
              placeholder="Enter campaign name"
              name="getStartedName"
              onChange={formik.handleChange}
              value={getStartedName}
              style={isFormFieldValid(formik, 'getStartedName') ? { border: '1px solid red' } : {}}
            />
            {getFormErrorMessage(formik, 'getStartedName')}
          </div>
        </div>
        <div className="mt-4">
          <label htmlFor="" className="fs-13px mb-2 mt-0">
            Campaign Nature
          </label>
          <div className="row">
            <div className="col-sm-6 col-lg-4 mb-sm-0 mb-3">
              <CampaignNatureOption
                src="/campaign/call-chat-1.svg"
                natureType="voice-blast"
                active={getStartedNature === 'voice-blast'}
                onClick={handleNatureOptionClick}
                title="Voice Blast"
                description="Automated call campaign with pre-recorded voice."
              />
            </div>
            <div className="col-sm-6 col-lg-4">
              <CampaignNatureOption
                src="/campaign/headphone-1.svg"
                natureType="predictive-dialing"
                active={getStartedNature === 'predictive-dialing'}
                onClick={handleNatureOptionClick}
                title="Predictive Dialing"
                description="Campaign performed by agent or group."
              />
            </div>
          </div>
        </div>
      </div>
      <div className="d-flex align-items-center gap-2 mt-4">
        <button
          type="button"
          className="btn bg-black fw-medium fs-14px text-white px-3 py-12px"
          onClick={handleClick}
        >
          Next
        </button>
        <button
          type="button"
          className="btn btn-outline-dark border fw-medium border-gray-blue px-3 py-12px ms-2"
          onClick={onCancel}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default GetStarted;
