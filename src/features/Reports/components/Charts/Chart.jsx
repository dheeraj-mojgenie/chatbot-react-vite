import React from 'react';
import ReportHeader from '../ReportHeader';
import CommonChart from '../ChartTypes/CommonChart';
import useStore from '../../store';

function Chart({
  id = '',
  title = '',
  chartType = '',
  type = '',
  options = {},
  series = {},
  setShow,
  isFilterApplied = false,
  onChartExpanded,
  onUpdateChartType,
  chartWidth = '',
}) {
  const { filterUpdate } = useStore();
  const handleMaximizeChart = (e) => {
    onChartExpanded({
      ...e,
      chartType,
      options,
      series,
      type,
    });
  };

  return (
    <div
      className={`${chartWidth !== '' ? 'analytics-two-col col-lg-6' : 'analytics-division'} ${
        isFilterApplied.state ? 'col-lg-6' : 'col-lg-4'
      } `}
    >
      <div className="bg-white rounded shadow-1 rounded p-3 analytics-graph livecall__status__chart__outer ">
        <ReportHeader
          id={id}
          type={chartType}
          activeGraph="active"
          title={title}
          setShow={setShow}
          onChartExpanded={handleMaximizeChart}
          onUpdateChartType={onUpdateChartType}
          colors={options.colors}
        />

        <div>
          <CommonChart
            chartKey={`chart-${filterUpdate?.dateRange}-${chartType}`}
            type={chartType}
            options={options}
            series={series}
          />
        </div>

        <div className="d-flex justify-content-center">
          <p className="mb-0 text-secondary">Time Period - By {filterUpdate?.type || 'month'}</p>
        </div>
      </div>
    </div>
  );
}

export default Chart;
