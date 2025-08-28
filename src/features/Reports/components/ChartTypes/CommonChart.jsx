import React, { Suspense } from 'react';

const Chart = React.lazy(() => import('react-apexcharts'));

function CommonChart({ chartKey, options = {}, series = {}, type = '', height = 200 }) {
  return (
    <Suspense fallback={<div>Loading chart...</div>}>
      <Chart key={chartKey} options={options} series={series} type={type} height={height} />
    </Suspense>
  );
}

export default CommonChart;
