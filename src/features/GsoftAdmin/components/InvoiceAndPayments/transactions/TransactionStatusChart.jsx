import React from 'react';
import Chart from 'react-apexcharts';

function TransactionStatusChart({ paymentStatus }) {
  const chartData = {
    options: {
      chart: {
        type: 'pie',
      },
      labels: ['Completed Payments', 'Failed Payments'],
      colors: ['#C6F0D3', '#CE3B3B'],
      stroke: {
        show: false,
        width: 0,
        colors: undefined,
      },
      fill: {
        opacity: 1,
      },
      states: {
        normal: {
          filter: {
            type: 'none',
          },
          opacity: 1,
        },
        hover: {
          filter: {
            type: 'none',
          },
          opacity: 0.9,
        },
        active: {
          filter: {
            type: 'none',
          },
        },
      },
      legend: {
        show: true,
        position: 'bottom',
        showForSingleSeries: true,
        labels: {
          style: {
            fontFamily: 'Poppins',
            fontWeight: '500',
          },
        },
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
        style: {
          fontFamily: 'Poppins',
          fontSize: '10px',
        },
      },
      responsive: [
        {
          breakpoint: 1024,
          options: {
            chart: { width: '100%' },
            legend: { position: 'right' },
          },
        },
        {
          breakpoint: 768,
          options: {
            chart: { width: '100%' },
            legend: { position: 'bottom' },
          },
        },
        {
          breakpoint: 480,
          options: {
            chart: { width: '100%' },
            legend: { position: 'bottom' },
          },
        },
      ],
    },
    series: [
      parseInt(paymentStatus?.completedPersentage, 10),
      parseInt(paymentStatus?.failedPersentage, 10),
    ],
  };

  const isChartDataValid =
    Array.isArray(chartData.series) &&
    chartData.series.length > 0 &&
    Array.isArray(chartData.options?.labels) &&
    chartData.options.labels.length === chartData.series.length;

  return (
    <div>
      {isChartDataValid ? (
        <Chart
          options={chartData.options}
          series={[
            parseInt(paymentStatus?.completedPersentage, 10),
            parseInt(paymentStatus?.failedPersentage, 10),
          ]}
          type="pie"
          height={250}
        />
      ) : (
        <p>Chart data is invalid or incomplete.</p>
      )}
    </div>
  );
}

export default TransactionStatusChart;
