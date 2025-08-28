import React from 'react';

function TopDealTab({
  callbackDate,
  number,
  duration,
  statusImg,
  callbackStatus,
  display,
  visibility,
}) {
  return (
    <tr className="vendor-table">
      <td>
        <p className="mb-0 d-flex gap-3 align-items-center">
          <img src="/assets/call_incoming_phone.svg" alt="" /> {number}
        </p>
      </td>

      <td>
        <p className="mb-0">{callbackDate}</p>
      </td>

      <td>
        <p className="mb-0">{duration}</p>
      </td>
      <td>
        <p className="mb-0 d-flex gap-2">
          <img src={statusImg} alt="" /> {callbackStatus}
        </p>
      </td>
      <td>
        <p className={`${display} text-dove-grey2 mb-0 py-1`}>No recording</p>
        <div
          className={`${visibility} d-flex gap-2 align-items-center flex-row card border-0 rounded position-relative`}
        >
          <div className="bg-titan-water d-flex gap-2 align-items-center p-2 py-1 rounded">
            <div
              role="button"
              className="d-flex flex-column align-items-center justify-content-center fs-11px fw-semibold"
            >
              <img height="15px" src="/assets/play-small.svg" alt="play" />
              <img
                height="15px"
                src="/assets/stop-btn.svg"
                alt="stop"
                style={{ display: 'none' }}
              />
            </div>
            <div className="d-flex fs-12px">
              <span>0:00</span> / <span>0:00</span>
            </div>

            <div className="d-flex gap-2">
              <img src="/assets/black-line.svg" alt="" />
              <img src="/assets/speaker-high-volume.svg" alt="" />

              <img src="/assets/pause-icon.svg" alt="" />
            </div>
          </div>
        </div>
      </td>
    </tr>
  );
}

export default TopDealTab;
