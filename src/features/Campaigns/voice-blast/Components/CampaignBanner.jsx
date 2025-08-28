import React from 'react';
import { Link } from 'react-router-dom';

function CampaignBanner({ filterKey, onClose }) {
  const h100 = {
    height: '100%',
  };

  const voicebackground = {
    background: '#E8F5FC',
  };
  const callbackground = {
    background: '#E8DCFB',
  };

  return (
    <div className="bg-white rounded p-4 shadow-1 scroll-custom" style={h100}>
      <div className="d-flex align-items-md-start align-items-stretch justify-content-between gap-md-4 gap-2 mb-4 flex-md-row flex-column">
        <div className="d-flex gap-3">
          <div
            className="cursor-pointer"
            onClick={(e) => {
              e.preventDefault();
              onClose();
            }}
          >
            <img className="voiceBlast-banner-back" src="/assets/ArrowLeft.svg" alt="" />
          </div>
          <div>
            <h4 className="fs-15px fw-500 text-primary mt-0 mb-2">
              {filterKey === 'voice-blast' ? 'Voice Blast' : 'Call Campaign'}
            </h4>
            <p className="fs-13px mt-0 mb-md-4 mb-2 text-secondary  mb-lg-0">
              Perform campaign by automated calls(voice blast) or by agent or groups (predictive
              dialing).
            </p>
          </div>
        </div>
        <div>
          <Link
            to={`start-voice-blast/${filterKey}`}
            className="btn bg-black fw-medium fs-14px text-white px-3 py-12px text-nowrap d-block"
          >
            New Campaign
          </Link>
        </div>
      </div>
      <div>
        <div className="container-fluid">
          <div
            className="row p-md-5 p-3 align-items-center rounded"
            style={filterKey === 'voice-blast' ? voicebackground : callbackground}
          >
            <div className="col-sm-8">
              <h4 className="fs-18px fw-500 mt-0 mb-4 text-sm-start text-center">
                {filterKey === 'voice-blast'
                  ? 'Start a New Voice Blast Campaign'
                  : 'Start a New Predictive Dialing Campaign'}
              </h4>
              <p className="fs-13px mt-0 text-secondary text-sm-start text-center">
                Start your new {filterKey === 'voice-blast' ? 'call' : 'predictive dialing'}{' '}
                campaign from beginning. Please click the button below to create your first
                campaign.
              </p>
              <div className="my-5 text-md-start text-center">
                <Link
                  to={`start-voice-blast/${filterKey}`}
                  className="btn bg-black fw-medium fs-14px text-white px-3 py-12px mx-md-0 mx-auto"
                >
                  Start Campaign
                </Link>
              </div>
              <div>
                <p className="text-primary fs-13px fw-normal m-0 mt-2 text-lg-start text-md-center  text-sm-start text-center">
                  <span className="me-4 d-inline-block">
                    <img
                      className="me-2 cursor-pointer"
                      src="/assets/how-to.svg"
                      alt=""
                      style={{ width: '16px' }}
                      data-bs-toggle="tooltip"
                      data-bs-placement="top"
                      title="Know more about template"
                    />
                    <span className="color-blue-active fw-500">
                      <a
                        href="#/"
                        onClick={(e) => {
                          e.preventDefault();
                        }}
                        style={{ pointerEvents: 'none' }}
                      >
                        How to?
                      </a>
                    </span>
                  </span>
                  If you having any issue?{' '}
                  <span className="color-blue-active">
                    <a
                      href="#/"
                      onClick={(e) => {
                        e.preventDefault();
                      }}
                      style={{ pointerEvents: 'none' }}
                    >
                      Chat with us
                    </a>
                  </span>
                </p>
              </div>
            </div>
            <div className="col-sm-4">
              <div className="text-center">
                {filterKey === 'voice-blast' ? (
                  <img
                    src="/campaign/video-blast-banner-image.svg"
                    alt=""
                    style={{ maxWidth: '370px', width: '100%' }}
                  />
                ) : (
                  <img
                    src="/campaign/customer_support.svg"
                    alt=""
                    style={{ maxWidth: '370px', width: '100%' }}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CampaignBanner;
