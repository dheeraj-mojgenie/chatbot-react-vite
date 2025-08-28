import React from 'react';
import ReactApexChart from 'react-apexcharts';
import ReportHeaderExpand from '../ReportHeaderExpand';

function ExpandedChart({
  activechartType = '',
  title = '',
  options = {},
  series = {},

  onChartMinimize,
}) {
  return (
    <div id="analytic-graph-expand-section" className="col-lg-12">
      <div className="row p-3 pb-0">
        <div className="analytics-expand-division">
          <div className="bg-white rounded shadow-1 rounded p-3 analytics-expand-graph livecall__status__chart__outer">
            <ReportHeaderExpand title={title} onChartMinimize={onChartMinimize} />

            <div>
              <div>
                <ReactApexChart
                  options={options}
                  series={series}
                  type={activechartType}
                  height={400}
                />
              </div>{' '}
            </div>

            <div className="d-flex justify-content-center">
              <p className="mb-0 text-secondary">Time Period - By Month</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExpandedChart;
