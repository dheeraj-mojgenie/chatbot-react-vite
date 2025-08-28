import React from 'react';
import ChartSetup from '../../charts-config/ChartLayout';

function UsageTrends({ setToastAction }) {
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
        name: 'Monthly Usage trends - Calls',
        data: [
          { label: 'Jan', value: 1500 },
          { label: 'Feb', value: 2000 },
          { label: 'Mar', value: 2500 },
          { label: 'Apr', value: 2300 },
          { label: 'May', value: 2100 },
          { label: 'Jun', value: 2200 },
          { label: 'Jul', value: 2400 },
          { label: 'Aug', value: 2800 },
          { label: 'Sept', value: 3200 },
          { label: 'Oct', value: 2700 },
          { label: 'Nov', value: 2500 },
          { label: 'Dec', value: 3100 },
        ],
      },
    ],
  };

  // const apiChart2 = {
  //   series: [
  //     {
  //       name: 'Monthly Usage trends - SMS',
  //       data: [
  //         { label: 'Jan', value: 1200 },
  //         { label: 'Feb', value: 2800 },
  //         { label: 'Mar', value: 2500 },
  //         { label: 'Apr', value: 1800 },
  //         { label: 'May', value: 2000 },
  //         { label: 'Jun', value: 2300 },
  //         { label: 'Jul', value: 2600 },
  //         { label: 'Aug', value: 2700 },
  //         { label: 'Sept', value: 2500 },
  //         { label: 'Oct', value: 2200 },
  //         { label: 'Nov', value: 2600 },
  //         { label: 'Dec', value: 2900 },
  //       ],
  //     },
  //   ],
  // };

  const apiChart3 = {
    series: [
      {
        name: 'Monthly Usage trends - SMS',
        data: [
          { label: 'Starstruck Solutions', value: 140 },
          { label: 'Nanotech Systems', value: 130 },
          { label: 'Digital Controlz', value: 120 },
          { label: 'MagnaCore', value: 110 },
          { label: 'Hyperbotics', value: 100 },
          { label: 'Pixel Sharp', value: 95 },
          { label: 'Cody Fisher', value: 70 },
          { label: 'BeyondTech', value: 60 },
          { label: 'Electronix Systemz', value: 55 },
          { label: 'ZenByte', value: 50 },
        ],
      },
    ],
  };

  // const apiChart4 = {
  //   series: [
  //     {
  //       name: 'Monthly Usage trends - SMS',
  //       data: [
  //         { label: 'Starstruck Solutions', value: 140 },
  //         { label: 'Nanotech Systems', value: 130 },
  //         { label: 'Digital Controlz', value: 120 },
  //         { label: 'MagnaCore', value: 110 },
  //         { label: 'Hyperbotics', value: 100 },
  //         { label: 'Pixel Sharp', value: 95 },
  //         { label: 'Cody Fisher', value: 70 },
  //         { label: 'BeyondTech', value: 60 },
  //         { label: 'Electronix Systemz', value: 55 },
  //         { label: 'ZenByte', value: 50 },
  //       ],
  //     },
  //   ],
  // };

  const MonthlyUsageTrendsCallsChartOptions = () => {
    const { labels, values1 } = extractChartData(apiChart1);
    const options = {
      chart: {
        type: 'line',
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
      stroke: {
        width: 2,
        curve: 'straight',
      },
      markers: {
        size: 5,
        colors: ['#2F5597'],
      },
      colors: ['#2F5597'],
      legend: {
        show: true,
        position: 'top',
        horizontalAlign: 'center',
        fontSize: '14px',
        fontWeight: 400,
        labels: {
          colors: '#333',
        },
        markers: {
          width: 10,
          height: 10,
          radius: 10,
        },
        itemMargin: {
          horizontal: 10,
          vertical: 5,
        },
      },
      xaxis: {
        categories: labels,
      },
      yaxis: {
        title: {
          text: 'No. Of Calls',
        },
        labels: {
          formatter: (value) => `${value / 1000}K`,
        },
      },
    };
    const series = [
      {
        name: 'Calls performed',
        data: values1,
      },
    ];
    return { options, series };
  };

  // const MonthlyUsageTrendsSmsChartOptions = () => {
  //   const { labels, values1 } = extractChartData(apiChart2);
  //   const options = {
  //     chart: {
  //       type: 'line',
  //       height: 300,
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
  //     stroke: {
  //       width: 2,
  //       curve: 'straight',
  //     },
  //     markers: {
  //       size: 5,
  //       colors: ['#27C4F2'],
  //     },
  //     colors: ['#27C4F2'],
  //     legend: {
  //       show: true,
  //       position: 'top',
  //       horizontalAlign: 'center',
  //       fontSize: '11px',
  //       fontWeight: 500,
  //       labels: {
  //         colors: '#333',
  //       },
  //       markers: {
  //         width: 10,
  //         height: 10,
  //         radius: 10,
  //         fillColors: ['#27C4F2'],
  //       },
  //     },
  //     xaxis: {
  //       categories: labels,
  //       labels: {
  //         style: {
  //           fontSize: '11px',
  //           fontWeight: 500,
  //           colors: '#666',
  //         },
  //       },
  //     },
  //     yaxis: {
  //       title: {
  //         text: 'No. Of SMS',
  //         style: {
  //           fontSize: '11px',
  //           fontWeight: 400,
  //         },
  //       },
  //       labels: {
  //         formatter: (value) => `${value / 1000}K`,
  //         style: {
  //           fontSize: '11px',
  //           fontWeight: 500,
  //           colors: '#666',
  //         },
  //       },
  //     },
  //   };
  //   const series = [
  //     {
  //       name: 'SMS Used',
  //       data: values1,
  //     },
  //   ];
  //   return { options, series };
  // };

  const Top10CustomersCallUsageChartOptions = () => {
    const { labels, values1 } = extractChartData(apiChart3);
    const options = {
      chart: {
        type: 'bar',
        toolbar: {
          show: true,
          tools: {
            download: true,
          },
        },
      },
      plotOptions: {
        bar: {
          horizontal: true,
          barHeight: '70%',
          borderRadius: 4,
        },
      },
      colors: ['#FB923C'],
      dataLabels: {
        enabled: false,
      },
      xaxis: {
        categories: labels,
        labels: {
          style: {
            fontSize: '11px',
            fontWeight: 500,
          },
        },
        axisBorder: {
          show: false,
        },
      },
      grid: {
        show: false,
      },
      yaxis: {
        title: {
          text: 'Customers',
          style: {
            fontSize: '11px',
            fontWeight: 600,
          },
        },
        labels: {
          style: {
            fontSize: '11px',
            fontWeight: 500,
          },
        },
      },
      legend: {
        show: false,
      },
    };
    const series = [
      {
        name: 'Calls',
        data: values1,
      },
    ];
    return { options, series };
  };

  // const Top10CustomersSmsUsageChartOptions = () => {
  //   const { labels, values1 } = extractChartData(apiChart4);
  //   const options = {
  //     chart: {
  //       type: 'bar',
  //       toolbar: {
  //         show: true,
  //         tools: {
  //           download: true,
  //         },
  //       },
  //     },
  //     plotOptions: {
  //       bar: {
  //         horizontal: true,
  //         barHeight: '70%',
  //         borderRadius: 4,
  //       },
  //     },
  //     colors: ['#6B9080'],
  //     dataLabels: {
  //       enabled: false,
  //     },
  //     xaxis: {
  //       categories: labels,
  //       labels: {
  //         style: {
  //           fontSize: '11px',
  //           fontWeight: 500,
  //         },
  //       },
  //       axisBorder: {
  //         show: false,
  //       },
  //     },
  //     yaxis: {
  //       title: {
  //         text: 'Customers',
  //         style: {
  //           fontSize: '11px',
  //           fontWeight: 600,
  //         },
  //       },
  //       labels: {
  //         style: {
  //           fontSize: '11px',
  //           fontWeight: 500,
  //         },
  //       },
  //     },
  //     grid: {
  //       show: false,
  //     },
  //     legend: {
  //       position: 'top',
  //       horizontalAlign: 'center',
  //       fontSize: '11px',
  //       markers: {
  //         width: 10,
  //         height: 10,
  //       },
  //     },
  //   };
  //   const series = [
  //     {
  //       name: 'SMS Used',
  //       data: values1,
  //     },
  //   ];
  //   return { options, series };
  // };

  const chart1Config = MonthlyUsageTrendsCallsChartOptions();
  // const chart2Config = MonthlyUsageTrendsSmsChartOptions();
  const chart3Config = Top10CustomersCallUsageChartOptions();
  // const chart4Config = Top10CustomersSmsUsageChartOptions();

  const CHARTS_ARRAY = {
    1: {
      id: 1,
      title: 'Monthly Usage trends - Calls',
      chartType: 'line',
      options: chart1Config?.options,
      series: chart1Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
    // 2: {
    //   id: 2,
    //   title: 'Monthly Usage trends - SMS',
    //   chartType: 'line',
    //   options: chart2Config?.options,
    //   series: chart2Config?.series,
    //   onlyAllowChart: ['line', 'area', 'bar'],
    // },
    3: {
      id: 3,
      title: 'Top 10 customers - Call Usage',
      chartType: 'bar',
      options: chart3Config?.options,
      series: chart3Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
    // 4: {
    //   id: 4,
    //   title: 'Top 10 customers - SMS Usage',
    //   chartType: 'bar',
    //   options: chart4Config?.options,
    //   series: chart4Config?.series,
    //   onlyAllowChart: ['line', 'area', 'bar'],
    // },
  };

  return (
    <ChartSetup title="Usage Trends" setToastAction={setToastAction} CHARTS_ARRAY={CHARTS_ARRAY} />
  );
}

export default UsageTrends;
