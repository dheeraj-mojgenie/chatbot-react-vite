import { Chart, ArcElement, PieController, Tooltip, Legend } from 'chart.js';
import React, { useEffect, useRef } from 'react';

// Register the necessary components
Chart.register(ArcElement, PieController, Tooltip, Legend);

function CampaignDetailTopLeft() {
  const chartRef = useRef(null);
  let myChart = null;

  const renderStat = (label, value, color) => (
    <li className="d-flex align-items-center justify-content-md-end my-2">
      <span style={{ flexBasis: '158px' }}>
        {color && (
          <label
            className="me-1"
            style={{
              background: color,
              width: '8px',
              height: '8px',
              borderRadius: '50%',
            }}
          />
        )}
        {label}
      </span>
      <span className="text-end" style={{ flexBasis: '100px' }}>
        <b>{value}</b>
      </span>
    </li>
  );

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
    <div className="row">
      <div className="col-md-12">
        <div className="d-flex align-items-center justify-content-sm-end gap-2 justify-content-center">
          <p className="m-0 text-secondary">Last updated: {'0 '}min ago</p>
          <div
            className="h-4 w-4 rounded d-flex align-items-center justify-content-center cursor-pointer voice-main-back-btn bg-black-hover"
            style={{ background: '#8190B7' }}
          >
            <img src="/campaign/refresh.svg" alt="" />
          </div>
        </div>
      </div>
      <div className="col-md-6">
        <div>
          <h4 className="mt-0 mb-4 fs-14px fw-500 text-sm-strat text-center">Campaign Summary</h4>
          <div className="text-center text-sm-start" style={{ width: '200px', height: '200px' }}>
            <canvas ref={chartRef} style={{ maxWidth: '100%', maxHeight: '100%' }} />
          </div>
        </div>
      </div>
      <div className="col-md-6">
        <div className="mt-4">
          <ul className="campaign-detail-left-call-list">
            <li className="d-flex align-items-center justify-content-md-end">
              <span style={{ flexBasis: '158px' }}>
                <b>Total calls</b>
              </span>
              <span className="text-end" style={{ flexBasis: '100px' }}>
                <b>0</b>
              </span>
            </li>
            {renderStat('Completed', 0, '#9BDFC4')}
            {renderStat('Not Answered', 0, '#62B2FD')}
            {renderStat('Failed', 0, '#F99BAB')}
            {renderStat('Busy', 0, '#FFB44F')}
            {renderStat('Dropped', 0, '#9F97F7')}
          </ul>
        </div>
      </div>
      <div className="col-md-12">
        <div>
          <h4 className="fs-13px fw-400 mt-5 mb-3">
            Total Calls <strong className="fs-21px fw-bolder">0</strong>
          </h4>
        </div>
        <div>
          <h4 className="mt-0 fs-13px fw-500 d-flex align-items-center justify-content-between mb-3">
            <span>Call attending rate</span>
            <span>0%</span>
          </h4>
          <div
            className="mb-4"
            style={{
              height: '5px',
              background: '#8190B760',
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
  );
}

export default CampaignDetailTopLeft;
