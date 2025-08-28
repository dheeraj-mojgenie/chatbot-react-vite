import React from 'react';
import CommonChart from './ChartTypes/CommonChart';

function PrintCard({
  chartKey = '',
  title = '',
  chartType = '',
  options = {},
  series = {},
  timePeriod = '',
}) {
  return (
    <div key={chartKey} style={{ flexGrow: 1, flexBasis: '0' }}>
      <div className="analytics__print__item rounded p-4">
        <span className="fs-14px fw-500 text-capitalize">{title}</span>
        <div>
          <CommonChart type={chartType} options={options} series={series} />
        </div>
        <div className="d-flex justify-content-center">
          <p className="mb-0 text-secondary">Time Period - By {timePeriod || 'month'}</p>
        </div>
      </div>
    </div>
  );
}

export default PrintCard;
