import React, { useEffect, useState } from 'react';

function ProgressBarOverlay({ active }) {
  const [percent, setPercent] = useState(0);
  // function inc() {
  //     if (percent < 100) {
  //         setPercent(100);
  //     }
  // }
  useEffect(() => {
    if (active === true) {
      setTimeout(setPercent(100), 5000);
    }
  });
  if (active === true) {
    return (
      <div className="position-absolute d-flex align-items-center justify-content-center bg-gainsboro top-n10px bottom-n10px start-n10px end-n10px zindex-2 o-68">
        <div className="bg-white rounded-3 d-flex align-items-center justify-content-between py-3 px-4 gap-3 col-3">
          <p className="text-dark fw-medium ws-nowrap mb-0">Migration initiated</p>
          <div className="progress col-4" style={{ height: '5px' }}>
            <div
              className="progress-bar"
              role="progressbar"
              aria-label="Example 20px high"
              style={{ width: `${percent}%` }}
              aria-valuenow="25"
              aria-valuemin="0"
              aria-valuemax="100"
            />
          </div>
          <p className="text-dark fw-medium mb-0">{percent} %</p>
        </div>
      </div>
    );
  }
}

export default ProgressBarOverlay;
