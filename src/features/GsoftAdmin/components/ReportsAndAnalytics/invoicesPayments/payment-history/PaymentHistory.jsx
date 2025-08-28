import React from 'react';
import ChartSetup from '../../charts-config/ChartLayout';

function PaymentHistory({ setToastAction }) {
  const extractChartData = (response) => {
    if (!response.series || response.series.length === 0) {
      return { labels: [] };
    }
    const maxLength = Math.max(...response.series.map((s) => s.data.length));
    const labels = Array.from({ length: maxLength }, (_, i) => {
      const label = response.series[0]?.data?.[i]?.label;
      return typeof label === 'string' ? label : 'Unknown';
    });
    const result = { labels };
    response.series.forEach((seriesData, index) => {
      const nameProp = `name${index + 1}`;
      const valuesProp = `values${index + 1}`;
      result[nameProp] = seriesData.name;
      const values = Array.from({ length: maxLength }, (_, i) => {
        const val = seriesData.data?.[i]?.value;
        return typeof val === 'number' && !Number?.isNaN(val) ? val : 0;
      });
      result[valuesProp] = values;
    });
    return result;
  };

  const apiChart1 = {
    series: [
      {
        name: 'Payments Collected',
        data: [
          { label: 'Jan', value: 60_000 },
          { label: 'Feb', value: 65_000 },
          { label: 'Mar', value: 48_000 },
          { label: 'Apr', value: 38_000 },
          { label: 'May', value: 72_000 },
          { label: 'Jun', value: 45_000 },
          { label: 'Jul', value: 68_000 },
          { label: 'Aug', value: 67_000 },
          { label: 'Sept', value: 43_000 },
          { label: 'Oct', value: 55_000 },
          { label: 'Nov', value: 58_000 },
          { label: 'Dec', value: 76_000 },
        ],
      },
    ],
  };

  const apiChart2 = {
    series: [
      {
        name: 'Payment Status Overview',
        data: [
          { label: 'Completed Payments', value: 90 },
          { label: 'Failed Payments', value: 10 },
        ],
      },
    ],
  };

  const apiChart3 = {
    series: [
      {
        name: 'Most Used Payment Modes',
        data: [
          { label: 'AutoPay', value: 120 },
          { label: 'Wire Transfer', value: 340 },
        ],
      },
    ],
  };

  // const apiChart4 = {
  //   series: [
  //     {
  //       name: 'Transaction By Product wise',
  //       data: [
  //         { label: 'Comm Voice', value: 70 },
  //         { label: 'Comm Chat', value: 65 },
  //         { label: 'Comm Desk', value: 45 },
  //         { label: 'Comm Campaign', value: 63 },
  //       ],
  //     },
  //   ],
  // };

  const PaymentsCollectedChartOptions = () => {
    const { labels, values1 } = extractChartData(apiChart1);
    const options = {
      chart: {
        type: 'bar',
        toolbar: {
          show: true,
          tools: {
            download: true,
            selection: false,
            zoom: false,
            zoomin: false,
            zoomout: false,
            pan: false,
            reset: false,
          },
        },
      },
      xaxis: {
        categories: labels,
      },
      yaxis: {
        title: {
          text: 'Payment Collected',
          style: {
            fontSize: '12px',
            fontWeight: 'normal',
          },
        },
        labels: {
          formatter: (value) => `${value / 1000}K`,
        },
      },
      legend: {
        position: 'top',
        horizontalAlign: 'center',
        showForSingleSeries: true,
        markers: {
          fillColors: ['#87CEEB'],
        },
      },
      colors: ['#87CEEB'],
      dataLabels: {
        enabled: false,
      },
    };
    const series = [
      {
        name: 'Payments',
        data: values1,
      },
    ];
    return { options, series };
  };

  const PaymentStatusOverviewChartOptions = () => {
    const { labels, values1 } = extractChartData(apiChart2);
    const options = {
      chart: {
        type: 'pie',
        toolbar: {
          show: true,
          tools: {
            download: true,
            selection: false,
            zoom: false,
            zoomin: false,
            zoomout: false,
            pan: false,
            reset: false,
          },
        },
      },
      labels,
      legend: {
        position: 'right',
        horizontalAlign: 'center',
      },
      plotOptions: {
        pie: {
          expandOnClick: false,
        },
      },
      fill: {
        opacity: 1,
      },
      states: {
        hover: {
          filter: {
            type: 'none',
          },
        },
      },
      dataLabels: {
        enabled: true,
        formatter: (value) => `${value.toFixed(2)}%`,
      },
      colors: ['#fde9e4', '#9a3b3b'],
    };
    const series = values1;
    return { options, series };
  };

  const MostUsedPaymentModesChartOptions = () => {
    const { labels, values1 } = extractChartData(apiChart3);
    const options = {
      chart: {
        type: 'bar',
        toolbar: {
          show: true,
          tools: {
            download: true,
            selection: false,
            zoom: false,
            zoomin: false,
            zoomout: false,
            pan: false,
            reset: false,
          },
        },
      },
      plotOptions: {
        bar: {
          horizontal: true,
          barHeight: '50%',
        },
      },
      dataLabels: {
        enabled: false,
      },
      grid: {
        show: false,
      },
      legend: {
        position: 'top',
        horizontalAlign: 'center',
      },
      colors: ['#7da2ff'],
      xaxis: {
        categories: labels,
        labels: {
          formatter: (val) => `${val}`,
        },
      },
      yaxis: {
        title: {
          text: 'Payment Modes',
        },
      },
    };
    const series = [
      {
        name: 'Number of Transactions',
        data: values1,
      },
    ];
    return { options, series };
  };

  // const TransactionByProductWiseChartOptions = () => {
  //   const { labels, values1 } = extractChartData(apiChart4);
  //   const options = {
  //     chart: {
  //       type: 'bar',
  //       toolbar: {
  //         show: true,
  //         tools: {
  //           download: true,
  //           selection: false,
  //           zoom: false,
  //           zoomin: false,
  //           zoomout: false,
  //           pan: false,
  //           reset: false,
  //         },
  //       },
  //     },
  //     xaxis: {
  //       categories: labels,
  //     },
  //     yaxis: {
  //       labels: {
  //         formatter: (value) => `${value}K`,
  //       },
  //       title: {
  //         text: 'Amount',
  //       },
  //     },
  //     legend: {
  //       position: 'top',
  //       horizontalAlign: 'center',
  //       labels: {
  //         colors: '#333',
  //       },
  //     },
  //     plotOptions: {
  //       bar: {
  //         columnWidth: '45%',
  //         distributed: true,
  //       },
  //     },
  //     colors: ['#9370DB', '#66C2FF', '#7BA7FF', '#4AC6DA'],
  //     dataLabels: {
  //       enabled: false,
  //     },
  //   };
  //   const series = [
  //     {
  //       data: values1,
  //     },
  //   ];
  //   return { options, series };
  // };

  const chart1Config = PaymentsCollectedChartOptions();
  const chart2Config = PaymentStatusOverviewChartOptions();
  const chart3Config = MostUsedPaymentModesChartOptions();
  // const chart4Config = TransactionByProductWiseChartOptions();

  const CHARTS_ARRAY = {
    1: {
      id: 1,
      title: 'Payments Collected',
      chartType: 'bar',
      options: chart1Config?.options,
      series: chart1Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
    2: {
      id: 2,
      title: 'Payment Status Overview',
      chartType: 'pie',
      options: chart2Config?.options,
      series: chart2Config?.series,
      onlyAllowChart: ['pie'],
    },
    3: {
      id: 3,
      title: 'Most Used Payment Modes',
      chartType: 'bar',
      options: chart3Config?.options,
      series: chart3Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
    // 4: {
    //   id: 4,
    //   title: 'Transaction By Product wise',
    //   chartType: 'bar',
    //   options: chart4Config?.options,
    //   series: chart4Config?.series,
    //   onlyAllowChart: ['line', 'area', 'bar'],
    // },
  };

  return (
    <ChartSetup
      title="Payment History"
      setToastAction={setToastAction}
      CHARTS_ARRAY={CHARTS_ARRAY}
    />
  );
}

export default PaymentHistory;
