import React from 'react';

function CallLog({ CallLogData, setIsModalOpen }) {
  const dummyCallInfoData = [
    [
      { label: 'Talk time', value: '00m 00s' },
      { label: 'Hold time', value: '00m 00s' },
      { label: 'Acknowledgement time', value: '00m 00s' },
    ],
    [
      { label: 'Wait time', value: '00m 00s' },
      { label: 'Call Cost', value: '$0.45' },
      { label: 'IVR time', value: '00m 00s' },
    ],
    [
      { label: 'Ringing time', value: '00m 00s' },
      { label: 'Time to answer', value: '00m 00s' },
    ],
  ];

  const dummyTimelineData = [
    {
      id: 1,
      action: 'Call dialed to',
      phone: '+91234-3456-345',
      time: '05:13:20',
      type: 'user-history',
    },
    {
      id: 2,
      action: 'Ringing at',
      phone: '+91234-3456-345',
      time: '05:13:20',
      type: 'user-call-timeline',
    },
    {
      id: 3,
      action: 'Call picked up by',
      phone: '+91234-3456-345',
      time: '05:13:20',
      type: 'user-call-timeline',
    },
    {
      id: 4,
      action: 'Call disconnected',
      phone: '+91234-3456-345',
      time: '05:13:20',
      type: 'user-call-timeline user-call-timeline-end',
    },
  ];
  const dummydata = {
    attributes: {},
  };
  return (
    <tr>
      <td>
        <div className="d-flex align-items-center gap-3">
          <div>
            <img src="/assets/call-log.svg" alt="" />
          </div>
          <div className="d-flex flex-column">
            <p className="mb-0 text-primary fs-13px">
              {CallLogData?.attributes?.date}, {CallLogData?.attributes?.time}
            </p>
            <p className="mb-0 text-secondary fs-12px">{CallLogData?.attributes?.timeZone}</p>
          </div>
          <div role="button" className="audio-play-btn">
            <div className="audio-play speaker play-animate">
              <img src="/assets/speaker-high.svg" alt="" />
            </div>
            <div className="playing play-animate" style={{ display: 'none' }}>
              <span className="playing__bar playing__bar1" />
              <span className="playing__bar playing__bar2" />
              <span className="playing__bar playing__bar3" />
            </div>
          </div>
        </div>
      </td>
      <td>
        <p className="mb-0 text-notification-blue">{CallLogData?.attributes?.name}</p>
      </td>
      <td>
        <p className="mb-0 text-primary">{CallLogData?.attributes?.duration}</p>
      </td>
      <td>
        <p className="mb-0 text-primary">{CallLogData?.attributes?.status}</p>
      </td>
      <td>
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            setIsModalOpen({
              isVisible: true,
              type: 'call-log-details',
              data: dummydata,
            });
          }}
        >
          <img src="/assets/call-info.svg" alt="" />
        </a>
      </td>
      <td>
        <a href="#/" className="mb-0 text-notification-blue" onClick={(e) => e.preventDefault()}>
          call log
        </a>
      </td>
    </tr>
  );
}

export default CallLog;
