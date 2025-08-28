import React from 'react';
import Chart from 'react-apexcharts';
import WorldMapCard from './WorldMapCard';

function ChartCard({ chartkey, chartConfig = {}, filters = {} }) {
  const shouldRenderChart = (chartType) => chartType !== 'map';
  const getChartHeight = () => chartConfig?.height || chartConfig?.hight || 300;

  return (
    <div>
      <div className="p-2">
        <span className="fs-14px fw-500 text-capitalize">{chartConfig?.title}</span>
      </div>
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
      <div className="d-flex justify-content-center">
        <p className="mb-0 text-secondary">{filters?.period?.label || 'No period selected'}</p>
      </div>
    </div>
  );
}

export default ChartCard;
