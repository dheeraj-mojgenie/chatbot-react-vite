import React from 'react';
import Chart from 'react-apexcharts';

function DonutChart({ data, refreshLive }) {
  const hasData = data?.series && data.series.length > 0 && data.series.some((value) => value > 0);
  const chartData = {
    options: {
      chart: {
        type: 'donut',
      },

      labels: hasData ? data.labels : ['No Data'],
      colors: hasData ? ['#0087E9', '#FF8A00', '#F4BF37'] : ['#E5E5E5'],
      legend: {
        show: false,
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
      stroke: {
        show: false,
        width: 0,
        colors: undefined,
      },

      plotOptions: {
        pie: {
          donut: {
            labels: {
              show: true,
              name: {
                offsetY: 15,
              },
              value: {
                offsetY: -20,
                style: {
                  fontFamily: 'Poppins !important',
                },
              },

              total: {
                show: true,
                label: hasData ? 'Total Calls' : 'No Data',
                fontSize: '13px',
                offsetY: 0,
                formatter(w) {
                  if (!hasData) return '0';
                  return w.globals.seriesTotals.reduce((a, b) => a + b, 0);
                },
              },
            },
          },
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
    series: hasData ? data.series : [100], // Show full circle when no data
  };

  return (
    <div>
      <Chart
        key={refreshLive}
        options={chartData.options}
        series={chartData.series}
        type="donut"
        height={200}
      />
    </div>
  );
}

export default DonutChart;
