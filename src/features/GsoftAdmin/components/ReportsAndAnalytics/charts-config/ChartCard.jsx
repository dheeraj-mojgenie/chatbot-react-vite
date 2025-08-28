import React from 'react';
import Chart from 'react-apexcharts';
import ReportHeader from '../components/ReportHeader';
import WorldMapCard from './WorldMapCard';

function ChartCard({
  chartkey,
  chartId,
  filters = {},
  chartConfig = {},
  isExpanded = false,
  onExpand = () => {},
  handleDropDownItemClick = () => {},
}) {
  const containerClass = isExpanded ? 'analytics-expand-division' : 'analytics-two-col col-lg-6';
  const shouldRenderChart = (chartType) => chartType !== 'map';
  const getChartHeight = () => chartConfig?.height || chartConfig?.hight || 300;

  return (
    <div className={containerClass} key={chartkey}>
      <div className="bg-white rounded shadow-1 rounded p-3 analytics-graph livecall__status__chart__outer">
        <ReportHeader
          chartId={chartId}
          title={chartConfig?.title || 'Chart'}
          activeChart={chartConfig?.chartType}
          onlyAllowCharts={chartConfig?.onlyAllowChart}
          onExpand={onExpand}
          handleDropDownItemClick={handleDropDownItemClick}
        />
        <div>
          {shouldRenderChart(chartConfig.chartType) && (
            <Chart
              key={chartkey}
              options={chartConfig?.options}
              series={chartConfig?.series}
              type={chartConfig.chartType || 'line'}
              height={getChartHeight()}
            />
          )}
          {chartConfig.chartType === 'map' && <WorldMapCard data={chartConfig?.locationData} />}
        </div>
        <div className="d-flex justify-content-center">
          <p className="mb-0 text-secondary">{filters?.period?.label || 'No period selected'}</p>
        </div>
      </div>
    </div>
  );
}

export default ChartCard;
