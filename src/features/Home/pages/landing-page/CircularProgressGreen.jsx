import React from 'react';

function CircularProgressGreen({ value, dataPercentage }) {
  return (
    <div className="gap-2  progress-card  progress-card d-flex flex-row align-items-center flex-md-row">
      <div className="progress-agent" data-percentage={dataPercentage}>
        <span className="progress-left-agent">
          <span className="progress-bar-agent" style={{ borderColor: '#46C478' }} />
        </span>
        <span className="progress-right-agent">
          <span className="progress-bar-agent" style={{ borderColor: '#46C478' }} />
        </span>
        <div className="progress-value-agent">
          <div className="fw-500">{value}</div>
        </div>
      </div>
      <span>Days trial left</span>
    </div>
  );
}

export default CircularProgressGreen;
