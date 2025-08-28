import React from 'react';
import Chart from 'react-apexcharts';

function PieChart({ data, refreshPerformance }) {
  const hasData =
    data?.series && data?.series?.length > 0 && data?.series?.some((value) => value > 0);

  const chartData = {
    options: {
      chart: {
        type: 'pie',
      },
      labels: hasData ? data.labels : ['No Data'],
      colors: hasData ? ['#2DA7FF', '#4271B9', '#5DD3ED'] : ['#E5E5E5'],
      legend: {
        show: false,
      },
      stroke: {
        show: false,
        width: 0,
        colors: undefined,
      },
      animation: {
        enabled: true,
        easing: 'easeinout',
        speed: 800,
        animateGradually: {
          enabled: true,
          delay: 150,
        },
        dynamicAnimation: {
          enabled: true,
          speed: 350,
        },
      },
      dataLabels: {
        enabled: false,
      },
      tooltip: {
        enabled: hasData,
      },
      states: {
        hover: {
          filter: {
            type: hasData ? 'lighten' : 'none',
          },
        },
      },
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 200,
            },
            legend: {
              position: 'bottom',
            },
          },
        },
      ],
    },
    series: hasData ? data.series : [100],
  };

  return (
    <div>
      <Chart
        key={refreshPerformance}
        options={chartData.options}
        series={chartData.series}
        type="pie"
        height={200}
      />
    </div>
  );
}

export default PieChart;
