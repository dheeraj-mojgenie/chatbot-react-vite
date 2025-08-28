import React from 'react';
import moment from 'moment';
import '../../../../../styles/scss/components/campaign-post.scss';
import UrlAudioPlayer from '../common/UrlAudioPlayer';

function PreView({ formik, loading, handleBack, onCancel }) {
  const {
    getStartedName,
    getStartedNature,
    composeVoiceUrl,
    configDIDNumberIds,
    configCallRouting,
    configCampaignStartOn,
    configCampaignEndBy,
    configRetryLimit,
    configRetryInterval,
    configRetryMethod,
    configCampaignStatusName,
    configCallStatusName,
    recipientsContactList,
    configRetryStatus,
    recordingChannel,
    composeContentType,
    composeText,
    composeCallflowName,
    composeIVRName,
    configEnableRetry,
  } = formik.values;

  const handleTabClickable = (index) => {
    formik.setFieldValue('clickTabValue', index);
    formik.handleSubmit();
  };

  const handlePostCampaign = (e) => {
    e.preventDefault();
    formik.handleSubmit();
    formik.setFieldValue('campaignIsReady', true);
  };

  return (
    <div className="voice__post__outer">
      <h4 className="fs-14px fw-bolder m-0 mb-3">Preview</h4>
      <div className="p-4 rounded shadow-6 mb-3">
        <div className="d-flex align-items-center justify-content-between mb-2">
          <h4 className="fs-13px m-0">Campaign Name</h4>
          <span
            className="fs-13px color-blue-active cursor-pointer company__edit__section__btn"
            onClick={() => handleTabClickable(0)}
          >
            Edit
          </span>
        </div>
        <div className="row">
          <div className="col-sm-6 mb-sm-0 mb-3">
            <div>
              <input type="text" className="form-control pe-none" value={getStartedName} readOnly />
            </div>
          </div>
          <div className="col-sm-6">
            <div className="d-flex align-items-center gap-2 campaign__name__right__inner">
              <div>
                <p className="fs-13px m-0">Campaign Nature:</p>
              </div>
              <div>
                <span
                  className={`post__icon__outer rounded d-flex align-items-center justify-content-center ${
                    getStartedNature === 'voice-blast' ? 'bg-pale-aqua' : 'predective-speech-color'
                  }`}
                >
                  {getStartedNature === 'voice-blast' ? (
                    <img src="/campaign/post__voice__icon.svg" alt="" />
                  ) : (
                    <img src="/campaign/headphone-1.svg" alt="" />
                  )}
                </span>
              </div>
              <div>
                <p className="fs-13px fw-500 m-0">
                  {getStartedNature === 'voice-blast' ? 'Voice Blast' : 'Predictive Dialing'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="p-4 rounded shadow-6 mb-3">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <h4 className="fs-14px fw-500 m-0">Campaign Content</h4>
          <span
            className="fs-13px color-blue-active cursor-pointer compose__edit__btn"
            onClick={() => {
              handleTabClickable(1);
            }}
          >
            Edit
          </span>
        </div>
        <h4 className="fs-13px m-0 mb-2">
          {composeContentType === 'text' ? 'Text to Voice' : null}
          {composeContentType === 'call-flow' ? 'Play call flow' : null}
          {composeContentType === 'audio' ? 'Play IVR' : null}
          {composeContentType === 'url' ? 'URL' : null}
        </h4>
        {composeContentType === 'url' && (
          <>
            <div>
              <p className="voice__url__textarea form-control p-3 pb-4">{composeVoiceUrl}</p>
            </div>
            <UrlAudioPlayer url={composeVoiceUrl} status={() => {}} />
          </>
        )}
        {composeContentType === 'text' && (
          <div className="col-sm-6 mb-sm-0 mb-3">
            <div>
              <input type="text" className="form-control pe-none" value={composeText} readOnly />
            </div>
          </div>
        )}
        {composeContentType === 'call-flow' && (
          <div className="col-sm-6 mb-sm-0 mb-3">
            <div>
              <input
                type="text"
                className="form-control pe-none"
                value={composeCallflowName}
                readOnly
              />
            </div>
          </div>
        )}
        {composeContentType === 'audio' && (
          <div className="col-sm-6 mb-sm-0 mb-3">
            <div>
              <input type="text" className="form-control pe-none" value={composeIVRName} readOnly />
            </div>
          </div>
        )}
      </div>
      <div className="p-4 rounded shadow-6 mb-3">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <h4 className="fs-14px fw-500 m-0">Configuration</h4>
          <span
            className="fs-13px color-blue-active cursor-pointer configuration__edit__btn"
            onClick={() => handleTabClickable(2)}
          >
            Edit
          </span>
        </div>
        <h4 className="fs-13px m-0 mb-2">DID Numbers</h4>
        <div className="row align-items-sm-center">
          <div className="col-sm-6 mb-sm-0 mb-3">
            <div className="d-flex gap-2">
              {Array.isArray(configDIDNumberIds) &&
                configDIDNumberIds.map((num, index) => (
                  <div key={index} className="bg-beau-blue px-2 py-2 rounded">
                    {typeof num === 'object' && num.value ? num.value : num || ''}
                  </div>
                ))}
            </div>
          </div>
          <div className="col-sm-6">
            <div className="d-flex align-items-center gap-2 campaign__name__right__inner">
              <div>
                <p className="fs-13px m-0">Call Routing:</p>
              </div>
              <div>
                <p className="fs-13px m-0 fw-500">
                  {configCallRouting === 'sequential' ? 'Sequential' : 'Round-robin'}
                </p>
              </div>
              <div>
                <span
                  className="cursor-pointer"
                  title="Distribute incoming call to a queue of agent or group in a sequential order."
                >
                  <img className="mt-n1" src="/campaign/info__blue.svg" alt="" />
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="saperator__line" />
        <div className="row">
          <div className="col-6 col-sm-3">
            <p className="fs-13px m-0 mb-2">Campaign Start On</p>
            <input
              type="text"
              className="form-control pe-none"
              value={
                (configCampaignStartOn &&
                  moment(configCampaignStartOn).format('MM/DD/YYYY hh:mm A')) ||
                ''
              }
              readOnly
            />
          </div>
          <div className="col-6 col-sm-3 mb-sm-0 mb-3">
            <p className="fs-13px m-0 mb-2">Campaign End By</p>
            <input
              type="text"
              className="form-control pe-none"
              value={
                (configCampaignEndBy && moment(configCampaignEndBy).format('MM/DD/YYYY hh:mm A')) ||
                ''
              }
              readOnly
            />
          </div>
        </div>
        <div className="saperator__line" />
        {(configEnableRetry === 1 || configEnableRetry === true) && (
          <>
            <div className="retry__call__outer mb-3">
              <div className="d-flex align-items-center gap-3">
                <div className="fs-13px">Retry call if: </div>
                <div>
                  <div className="check-box">
                    <input
                      type="checkbox"
                      name="retry"
                      id="retry__checkbox__one"
                      checked={configRetryStatus?.includes('no-answer')}
                      readOnly
                    />
                    <label className="text-primary mb-0" htmlFor="retry__checkbox__one">
                      No Answer
                    </label>
                  </div>
                </div>
                <div>
                  <div className="check-box">
                    <input
                      type="checkbox"
                      name="retry"
                      id="retry__checkbox__two"
                      checked={configRetryStatus?.includes('busy')}
                      readOnly
                    />
                    <label className="text-primary mb-0" htmlFor="retry__checkbox__one">
                      Busy
                    </label>
                  </div>
                </div>
                <div>
                  <div className="check-box">
                    <input
                      type="checkbox"
                      name="retry"
                      id="retry__checkbox__three"
                      checked={configRetryStatus?.includes('failed')}
                      readOnly
                    />
                    <label className="text-primary mb-0" htmlFor="retry__checkbox__one">
                      Failed
                    </label>
                  </div>
                </div>
              </div>
            </div>
            <div className="retry__limit__outer d-flex gap-3 w-100 flex-sm-row flex-column">
              <div className="d-flex align-items-center gap-3">
                <p className="m-0 fs-13px">Retry limit</p>
                <input
                  type="text"
                  value={configRetryLimit}
                  className="form-control text-center px-3 retry__limit__input__number pe-none"
                  readOnly
                />
              </div>
              <div className="d-flex align-items-center gap-3">
                <p className="m-0 fs-13px">Retry Interval (Min)</p>
                <input
                  type="text"
                  value={configRetryInterval}
                  className="form-control text-center px-3 retry__limit__input__number pe-none"
                  readOnly
                />
              </div>
              <div className="d-flex align-items-center gap-3">
                <p className="m-0 fs-13px">Retry Method</p>
                <input
                  type="text"
                  value={configRetryMethod === 'linear' ? 'Linear' : 'Exponential'}
                  className="form-control text-center px-3 retry__limit__input__text pe-none"
                  readOnly
                />
              </div>
            </div>
            <div className="saperator__line" />
          </>
        )}
        <h4 className="fs-13px fw-500 m-0 mb-2">Call Recording</h4>
        <div className="d-flex align-items-center gap-3">
          <div className="fs-13px">Recording Side:</div>
          <div>
            <div className="mb-2">
              <input
                id="voice__recording__radio"
                className="gs-radio"
                name="voice__recording__radio"
                type="radio"
                checked={recordingChannel === 'customer_side'}
                readOnly
              />
              <label className="radio-tick-label text-primary">Customer side</label>
            </div>
          </div>
        </div>
        <div className="saperator__line" />
        <div className="row">
          <div className="col-sm-6 mb-sm-0 mb-3">
            <div>
              <label htmlFor="" className="mb-2">
                Campaign Status Callback API
              </label>
              <input
                type="text"
                className="form-control pe-none"
                value={configCampaignStatusName}
                readOnly
              />
            </div>
          </div>
          <div className="col-sm-6 mb-sm-0 mb-3">
            <div>
              <label htmlFor="" className="mb-2">
                Call Status Callback API
              </label>
              <input
                type="text"
                className="form-control pe-none"
                value={configCallStatusName}
                readOnly
              />
            </div>
          </div>
        </div>
      </div>
      <div className="p-4 rounded shadow-6 mb-4">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <h4 className="fs-14px fw-500 m-0">Recipients</h4>
          <span
            className="fs-13px color-blue-active cursor-pointer recipient__edit__btn"
            onClick={() => handleTabClickable(3)}
          >
            Edit
          </span>
        </div>
        <h4 className="fs-13px m-0 mb-2">Contact list</h4>
        <div className="mt-2 d-flex align-items-center gap-2 justify-content-sm-start flex-wrap">
          {Array.isArray(recipientsContactList) &&
            recipientsContactList.map((num, index) => (
              <span key={index} className="rounded px-2 py-1" style={{ background: '#F5DBB8' }}>
                {typeof num === 'object' ? num.value : num || '_'}
              </span>
            ))}
        </div>
      </div>
      <div className="d-flex gap-3">
        <button
          type="button"
          className="btn bg-black fw-medium fs-14px text-white px-3 py-12px"
          disabled={loading}
          onClick={handlePostCampaign}
        >
          {loading ? 'Posting...' : 'Post Campaign'}
        </button>
        <button
          type="button"
          className="d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-3 py-12px"
          onClick={handleBack}
        >
          Back
        </button>
        <button
          type="button"
          className="d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-3 py-12px"
          onClick={onCancel}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default PreView;
