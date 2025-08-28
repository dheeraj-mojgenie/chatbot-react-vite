import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Chart, registerables } from 'chart.js';
import ButtonWhiteModalCancel from '../../../ChatWidget/components/ButtonWhiteModalCancel';

Chart.register(...registerables);

export function FirstCampaignModal({ show, onCancel }) {
  return (
    <>
      <div className="modal show " style={{ display: show ? 'block' : 'none' }}>
        <div className="modal-dialog ">
          <div className="modal-content border-0">
            <div className="modal-header campaign-first-header border-0">
              <img className="mx-auto" src="/assets/campaign-bannerimg.svg" alt="" />
            </div>
            <div className="modal-body p-5 pt-0 pb-0">
              <div className="p-4 text-center d-flex flex-column justify-content-center">
                <h5 className="fw-medium text-primary mt-3 mb-3">Start your first Campaign</h5>
                <p className="text-secondary text-wrap fs-13px">
                  Start your first campaign by calls, SMS, Email, WhatsApp and direct call by an
                  agent. Choose your way of campaigning and make your business more exciting.
                </p>
              </div>
            </div>
            <div
              data-bs-dismis="modal"
              className="modal-footer border-top-0 justify-content-center px-4 pb-4"
            >
              <Link
                to="start-voice-blast/voice-blast"
                className="btn bg-black fw-medium fs-14px text-white ms-3 px-3 py-12px"
              >
                Continue
              </Link>
              <ButtonWhiteModalCancel text="Skip" onCancel={() => onCancel()} />
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show " style={{ display: show ? '' : 'none' }} />
    </>
  );
}

export function ActivateCampaignModal({ show, title, submitBtn, isSubmitted, onCancel }) {
  return (
    <>
      <div className="modal fade show" style={{ display: show ? 'block' : 'none' }}>
        <div className="modal-dialog">
          <div className="modal-content border-0">
            <div className="modal-body p-5">
              <div className="d-flex justify-content-between w-100">
                <h5 className="m-0 mb-4 fs-16px fw-500">Activate Campaign</h5>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                  onClick={(e) => {
                    e.preventDefault();
                    onCancel();
                  }}
                />
              </div>
              <div>
                <p className="fs-13px fw-400 m-0">
                  This action will activate the selected campaign <strong>“{title}”</strong>
                </p>
              </div>
              <div className="bg-titan-water p-4 rounded mt-3">
                <div className="d-flex gap-3">
                  <div>
                    <img src="/campaign/info-svgrepo-com.svg" alt="" />
                  </div>
                  <div>
                    <p className="m-0 color-blue-active">
                      Once activated. It will be active enough to send to the customer further.
                    </p>
                  </div>
                </div>
              </div>
              <div className="d-flex gap-2 mt-4">
                <button
                  type="button"
                  className="btn bg-black fw-medium fs-14px text-white px-3 py-12px"
                  onClick={submitBtn}
                  disabled={isSubmitted}
                >
                  {isSubmitted ? ' Activating...' : 'Activate'}
                </button>
                <button
                  type="button"
                  className="d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-3 py-12px ms-2"
                  data-bs-dismiss="modal"
                  onClick={(e) => {
                    e.preventDefault();
                    onCancel();
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show" style={{ display: show ? '' : 'none' }} />
    </>
  );
}
export function DeactivateCampaignModal({ show, title, submitBtn, isSubmitted, onCancel }) {
  return (
    <>
      <div className={`modal fade show d-block ${show ? 'd-block' : 'd-none'}`}>
        <div className="modal-dialog">
          <div className="modal-content border-0">
            <div className="modal-body p-5">
              <div className="d-flex justify-content-between w-100">
                <h5 className="m-0 mb-4 fs-16px fw-500">Deactivate Campaign</h5>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                  onClick={(e) => {
                    e.preventDefault();
                    onCancel();
                  }}
                />
              </div>
              <div>
                <p className="fs-13px fw-400 m-0">
                  This action will deactivate the selected campaign <strong>“{title}”</strong>
                </p>
              </div>
              <div className="bg-titan-water p-4 rounded mt-3">
                <div className="d-flex gap-3">
                  <div>
                    <img src="/campaign/info-svgrepo-com.svg" alt="" />
                  </div>
                  <div>
                    <p className="m-0 color-blue-active">
                      Once deactivated. It will not be send to the customer further.
                    </p>
                  </div>
                </div>
              </div>
              <div className="d-flex gap-2 mt-4">
                <button
                  type="button"
                  className="btn bg-black fw-medium fs-14px text-white px-3 py-12px"
                  onClick={submitBtn}
                  disabled={isSubmitted}
                >
                  {isSubmitted ? ' Deactivating...' : 'Deactivate'}
                </button>
                <button
                  type="button"
                  className="d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-3 py-12px ms-2"
                  data-bs-dismiss="modal"
                  onClick={(e) => {
                    e.preventDefault();
                    onCancel();
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show" style={{ display: show ? '' : 'none' }} />
    </>
  );
}

export function ArchiveCampaignModal({ show, submitBtn, isSubmitted, onCancel }) {
  const [key, setKey] = useState('');
  const handleClear = () => {
    onCancel();
    setKey('');
  };
  return (
    <>
      <div className="modal fade publish__popup show" style={{ display: show ? 'block' : 'none' }}>
        <div className="modal-dialog shadow" style={{ maxWidth: '430px ' }}>
          <div className="modal-content border-0">
            <div className="modal-body p-4">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <h4 className="fs-16px fw-500 text-primary m-0">Archive</h4>
                <button
                  type="button"
                  className="btn-close"
                  onClick={(e) => {
                    e.preventDefault();
                    handleClear();
                  }}
                />
              </div>
              <p className="fs-13px text-secondary mb-3">This action will archive the campaign</p>
              <div className="bg-alice-blue p-3 rounded d-flex gap-3 align-items-start mb-3">
                <div>
                  <img src="/campaign/info.svg" alt="" />
                </div>
                <div>
                  <p className="m-0 fs-13px color-blue-active">
                    Once you archive the campaign will be updated at the customer panel
                  </p>
                </div>
              </div>
              <div>
                <label htmlFor="" className="fs-13px mb-2">
                  To confirm this action please type <strong>“Archive”</strong>
                </label>
                <input
                  type="text"
                  placeholder="Type “Archive”"
                  className="form-control bg-white"
                  value={key}
                  onChange={(e) => {
                    setKey(e?.target?.value);
                  }}
                />
              </div>
              <div className="d-flex gap-3 align-items-center mt-4 button__mobile__same__outer">
                <button
                  type="button"
                  className="btn bg-black fw-medium fs-14px text-white px-3 py-12px"
                  onClick={() => {
                    submitBtn();
                    setKey('');
                  }}
                  disabled={key.toLowerCase() !== 'archive' || isSubmitted}
                >
                  {isSubmitted ? ' Archiving...' : 'Archive'}
                </button>
                <button
                  type="button"
                  className="d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-3 py-12px"
                  onClick={(e) => {
                    e.preventDefault();
                    handleClear();
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show" style={{ display: show ? '' : 'none' }} />
    </>
  );
}
export function DuplicateCampaignModal({ show, submitBtn, isSubmitted, onCancel }) {
  const [key, setKey] = useState('');
  const handleClear = () => {
    onCancel();
    setKey('');
  };
  return (
    <>
      <div className="modal fade publish__popup show" style={{ display: show ? 'block' : 'none' }}>
        <div className="modal-dialog shadow" style={{ maxWidth: '430px ' }}>
          <div className="modal-content border-0">
            <div className="modal-body p-4">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <h4 className="fs-16px fw-500 text-primary m-0">Duplicate</h4>
                <button
                  type="button"
                  className="btn-close"
                  onClick={(e) => {
                    e.preventDefault();
                    handleClear();
                  }}
                />
              </div>
              <p className="fs-13px text-secondary mb-3">This action will duplicate the campaign</p>
              <div className="bg-alice-blue p-3 rounded d-flex gap-3 align-items-start mb-3">
                <div>
                  <img src="/campaign/info.svg" alt="" />
                </div>
                <div>
                  <p className="m-0 fs-13px color-blue-active">
                    Once you duplicate the campaign will be updated at the customer panel
                  </p>
                </div>
              </div>
              <div>
                <label htmlFor="" className="fs-13px mb-2">
                  To confirm this action please type <strong>“duplicate”</strong>
                </label>
                <input
                  type="text"
                  placeholder="Type “Duplicate”"
                  className="form-control bg-white"
                  value={key}
                  onChange={(e) => {
                    setKey(e?.target?.value);
                  }}
                />
              </div>
              <div className="d-flex gap-3 align-items-center mt-4 button__mobile__same__outer">
                <button
                  type="button"
                  className="btn bg-black fw-medium fs-14px text-white px-3 py-12px"
                  id="duplicate__toast"
                  onClick={() => {
                    submitBtn();
                    setKey('');
                  }}
                  disabled={key.toLowerCase() !== 'duplicate' || isSubmitted}
                >
                  {isSubmitted ? ' Duplicating...' : 'Duplicate'}
                </button>
                <button
                  type="button"
                  className="d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-3 py-12px"
                  onClick={(e) => {
                    e.preventDefault();
                    handleClear();
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show" style={{ display: show ? '' : 'none' }} />
    </>
  );
}

export function DeleteCampaignModal({ show, submitBtn, isSubmitted, onCancel }) {
  const [key, setKey] = useState('');
  const handleClear = () => {
    onCancel();
    setKey('');
  };
  return (
    <>
      <div className={`modal fade publish__popup show ${show ? 'd-block' : 'd-none'}`}>
        <div className="modal-dialog shadow" style={{ maxWidth: '430px ' }}>
          <div className="modal-content border-0">
            <div className="modal-body p-4">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <h4 className="fs-16px fw-500 text-primary m-0">Delete</h4>
                <button
                  type="button"
                  className="btn-close"
                  onClick={(e) => {
                    e.preventDefault();
                    handleClear();
                  }}
                />
              </div>
              <p className="fs-13px text-secondary mb-3">This action will delete the campaign</p>
              <div className="bg-alice-blue p-3 rounded d-flex gap-3 align-items-start mb-3">
                <div>
                  <img src="/campaign/info.svg" alt="" />
                </div>
                <div>
                  <p className="m-0 fs-13px color-blue-active">
                    Once you delete the campaign will be updated at the customer panel
                  </p>
                </div>
              </div>
              <div>
                <label htmlFor="" className="fs-13px mb-2">
                  To confirm this action please type <strong>“delete”</strong>
                </label>
                <input
                  type="text"
                  placeholder="Type “Delete”"
                  className="form-control bg-white"
                  value={key}
                  onChange={(e) => {
                    setKey(e?.target?.value);
                  }}
                />
              </div>
              <div className="d-flex gap-3 align-items-center mt-4 button__mobile__same__outer">
                <button
                  type="button"
                  className="btn bg-faded-red text-white px-4 py-12px"
                  id="delete__toast"
                  onClick={() => {
                    submitBtn();
                    setKey('');
                  }}
                  disabled={key.toLowerCase() !== 'delete' || isSubmitted}
                >
                  {isSubmitted ? ' Deleting...' : 'Delete'}
                </button>
                <button
                  type="button"
                  className="d-flex align-items-center justify-content-center btn  btn-outline-dark border fw-medium border-gray-blue px-3 py-12px"
                  onClick={(e) => {
                    e.preventDefault();
                    handleClear();
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show" style={{ display: show ? '' : 'none' }} />
    </>
  );
}

export function AnalysisCampaignModal({ show, type, id, title, onCancel }) {
  const chartRef = useRef(null);
  let myChart = null;

  const createChart = () => {
    const ctx = chartRef.current.getContext('2d');
    const data = {
      datasets: [
        {
          data: [8, 11, 20, 30, 70],
          backgroundColor: ['#9F97F7', '#FFB44F', '#F99BAB', '#62B2FD', '#9BDFC4'],
          hoverOffset: 4,
        },
      ],
    };

    const config = {
      type: 'pie',
      data,
    };

    return new Chart(ctx, config);
  };

  const renderChart = () => {
    myChart = createChart();
  };

  useEffect(() => {
    renderChart();
    return () => {
      if (myChart) {
        myChart.destroy();
      }
    };
  }, []);

  return (
    <>
      <div
        className="modal fade show"
        id="chartModal"
        tabIndex="-1"
        style={{ display: show ? 'block' : 'none', marginTop: '55px' }}
      >
        <div className="modal-dialog" style={{ maxWidth: '554px' }}>
          <div className="modal-content border-0">
            <div className="modal-body p-5">
              <div className="d-flex justify-content-between w-100">
                <h5 className="m-0 mb-3 fs-16px fw-500">Campaign Analysis - {title}</h5>
                <button type="button" className="btn-close" onClick={onCancel} />
              </div>
              <div>
                <p className="fs-13px fw-400 m-0">last updated: {'0 '} minutes ago</p>
              </div>
              <div className="row shadow p-3 rounded mt-4">
                <div className="col-md-6">
                  <div>
                    <canvas ref={chartRef} style={{ maxWidth: '100%' }} />
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mt-4">
                    <ul>
                      <li className="d-flex align-items-center justify-content-md-end justify-content-start">
                        <span style={{ flexBasis: '158px' }}>
                          <b>Total calls</b>
                        </span>
                        <span className="text-end" style={{ flexBasis: '100px' }}>
                          <b>0</b>
                        </span>
                      </li>
                      <li className="d-flex align-items-center justify-content-md-end justify-content-start my-2">
                        <span style={{ flexBasis: '158px' }}>
                          <label
                            className="me-1"
                            style={{
                              background: '#9BDFC4',
                              width: '8px',
                              height: '8px',
                              borderRadius: '50%',
                            }}
                          />
                          Completed
                        </span>
                        <span className="text-end" style={{ flexBasis: '100px' }}>
                          <b>0</b>
                        </span>
                      </li>
                      <li className="d-flex align-items-center justify-content-md-end justify-content-start my-2">
                        <span style={{ flexBasis: '158px' }}>
                          <label
                            className="me-1"
                            style={{
                              background: '#62B2FD',
                              width: '8px',
                              height: '8px',
                              borderRadius: '50%',
                            }}
                          />
                          Not Answered
                        </span>
                        <span className="text-end" style={{ flexBasis: '100px' }}>
                          <b>0</b>
                        </span>
                      </li>
                      <li className="d-flex align-items-center justify-content-md-end justify-content-start my-2">
                        <span style={{ flexBasis: '158px' }}>
                          <label
                            className="me-1"
                            style={{
                              background: '#F99BAB',
                              width: '8px',
                              height: '8px',
                              borderRadius: '50%',
                            }}
                          />
                          Failed
                        </span>
                        <span className="text-end" style={{ flexBasis: '100px' }}>
                          <b>0</b>
                        </span>
                      </li>
                      <li className="d-flex align-items-center justify-content-md-end justify-content-start my-2">
                        <span style={{ flexBasis: '158px' }}>
                          <label
                            className="me-1"
                            style={{
                              background: '#FFB44F',
                              width: '8px',
                              height: '8px',
                              borderRadius: '50%',
                            }}
                          />
                          Busy
                        </span>
                        <span className="text-end" style={{ flexBasis: '100px' }}>
                          <b>0</b>
                        </span>
                      </li>
                      <li className="d-flex align-items-center justify-content-md-end justify-content-start my-2">
                        <span style={{ flexBasis: '158px' }}>
                          <label
                            className="me-1"
                            style={{
                              background: '#9F97F7',
                              width: '8px',
                              height: '8px',
                              borderRadius: '50%',
                            }}
                          />
                          Dropped
                        </span>
                        <span className="text-end" style={{ flexBasis: '100px' }}>
                          <b>0</b>
                        </span>
                      </li>
                    </ul>
                  </div>
                  <div className="col-md-12">
                    <div>
                      <h4 className="mt-0 fs-13px fw-500 d-flex align-items-center justify-content-between mb-3">
                        <span>Call attending rate</span>
                        <span>0%</span>
                      </h4>
                      <div
                        className="mb-4"
                        style={{
                          height: '5px',
                          background: '#8190B7',
                          borderRadius: '20px',
                          overflow: 'hidden',
                        }}
                      >
                        <div
                          style={{
                            background: '#645DF6',
                            height: '100%',
                            width: '0%',
                            borderRadius: '20px',
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-4 text-center">
                <Link
                  to={`voice-blast/campaign-detailed/${type}/${id}`}
                  className="color-blue-active"
                >
                  Go to campaign details <img src="/campaign/ArrowRight.svg" alt="" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show " style={{ display: show ? '' : 'none' }} />
    </>
  );
}

export function PreViewModal({ show, onCancel, onSubmit }) {
  return (
    <>
      <div
        className={`modal fade publish__popup show   ${show ? 'd-block' : 'd-none'}`}
        style={{ display: 'block' }}
      >
        <div className="modal-dialog shadow" style={{ maxWidth: '430px ' }}>
          <div className="modal-content border-0">
            <div className="modal-body p-4">
              <div className="d-flex align-items-center justify-content-end mb-3">
                <button type="button" className="btn-close" onClick={onCancel} />
              </div>
              <div className="text-center">
                <img src="/campaign/modal__plane__img.svg" alt="" />
              </div>
              <div>
                <h4 className="text-center fs-16px fw-500 m-0 mt-4">
                  Your Campaign Posted Successfully!
                </h4>
                <p className="text-center fs-13px m-0 mt-3">
                  Campaign <b>Midyear sale_2024</b> is now live.
                </p>
              </div>
              <div className="my-4 text-center">
                <button
                  type="button"
                  className="btn bg-black fw-medium fs-14px text-white px-3 py-12px"
                  onClick={onSubmit}
                >
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show" style={{ display: show ? '' : 'none' }} />
    </>
  );
}
