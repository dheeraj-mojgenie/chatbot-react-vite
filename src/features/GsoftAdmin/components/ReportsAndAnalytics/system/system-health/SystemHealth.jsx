/* eslint-disable no-unused-vars */
import React from 'react';
import ChartSetup from '../../charts-config/ChartLayout';

function SystemHealth({ setToastAction }) {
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
        name: 'Duration',
        data: [
          { label: 'Application\nError', value: 70 },
          { label: 'Network\nIssues', value: 45 },
          { label: 'Security\nIssues', value: 40 },
          { label: 'Unauthorised\nAccess', value: 38 },
          { label: 'Hardware\nIssues', value: 33 },
          { label: 'User\nSpecific', value: 28 },
          { label: 'Others', value: 22 },
        ],
      },
      {
        name: 'Top Up Amount',
        data: [
          { label: 'Application\nError', value: 20 },
          { label: 'Network\nIssues', value: 50 },
          { label: 'Security\nIssues', value: 60 },
          { label: 'Unauthorised\nAccess', value: 65 },
          { label: 'Hardware\nIssues', value: 68 },
          { label: 'User\nSpecific', value: 70 },
          { label: 'Others', value: 72 },
        ],
      },
    ],
  };

  const apiChart2 = {
    series: [
      {
        name: 'Previous Year',
        data: [
          { label: 'Jan', value: 0.5 },
          { label: 'Feb', value: 1.2 },
          { label: 'Mar', value: 1.8 },
          { label: 'Apr', value: 1.7 },
          { label: 'May', value: 1.6 },
          { label: 'Jun', value: 1.1 },
          { label: 'Jul', value: 1.9 },
          { label: 'Aug', value: 2.1 },
          { label: 'Sept', value: 2.0 },
          { label: 'Oct', value: 1.5 },
          { label: 'Nov', value: 1.7 },
          { label: 'Dec', value: 2.5 },
        ],
      },
      {
        name: 'Current Year',
        data: [
          { label: 'Jan', value: 1.2 },
          { label: 'Feb', value: 1.5 },
          { label: 'Mar', value: 2.2 },
          { label: 'Apr', value: 1.9 },
          { label: 'May', value: 1.8 },
          { label: 'Jun', value: 1.9 },
          { label: 'Jul', value: 2.1 },
          { label: 'Aug', value: 2.4 },
          { label: 'Sept', value: 2.6 },
          { label: 'Oct', value: 2.0 },
          { label: 'Nov', value: 2.1 },
          { label: 'Dec', value: 2.7 },
        ],
      },
    ],
  };

  const apiChart3 = {
    series: [
      {
        name: 'Response Time',
        data: [
          { label: 'Jan', value: 300 },
          { label: 'Feb', value: 600 },
          { label: 'Mar', value: 500 },
          { label: 'Apr', value: 700 },
          { label: 'May', value: 650 },
          { label: 'Jun', value: 550 },
          { label: 'Jul', value: 800 },
          { label: 'Aug', value: 750 },
          { label: 'Sept', value: 700 },
          { label: 'Oct', value: 850 },
          { label: 'Nov', value: 600 },
          { label: 'Dec', value: 400 },
        ],
      },
    ],
  };

  // const SystemDowntimeChartOptions = () => {
  //   const { labels, values1, values2 } = extractChartData(apiChart1);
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
  //       labels: {
  //         show: true,
  //         style: {
  //           fontSize: '12px',
  //           fontWeight: 400,
  //           colors: '#333',
  //         },
  //         offsetY: 5,
  //       },
  //     },
  //     yaxis: [
  //       {
  //         title: {
  //           text: 'Duration',
  //         },
  //       },
  //       {
  //         opposite: true,
  //         title: {
  //           text: '% of Total Downtime',
  //         },
  //       },
  //     ],
  //     markers: {
  //       size: 5,
  //     },
  //     colors: ['#FF99A0', '#3366FF'],
  //     stroke: {
  //       width: [0, 2],
  //     },
  //     plotOptions: {
  //       bar: {
  //         columnWidth: '50%',
  //       },
  //     },
  //     legend: {
  //       position: 'top',
  //     },
  //   };
  //   const series = [
  //     {
  //       name: 'Duration',
  //       type: 'column',
  //       data: values1,
  //     },
  //     {
  //       name: 'Top Up Amount',
  //       type: 'line',
  //       data: values2,
  //     },
  //   ];
  //   return { options, series };
  // };

  // const ErrorRateCurrentVsPreviousYearChartOptions = () => {
  //   const { labels, values1, values2 } = extractChartData(apiChart2);
  //   const options = {
  //     chart: {
  //       type: 'line',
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
  //       width: [2, 2],
  //       dashArray: [5, 0],
  //     },
  //     markers: {
  //       size: 5,
  //     },
  //     colors: ['#FF5733', '#FF5733'],
  //     legend: {
  //       position: 'top',
  //       horizontalAlign: 'center',
  //       markers: {
  //         fillColors: ['transparent', '#FF5733'],
  //         strokeWidth: 2,
  //         strokeColor: '#FF5733',
  //       },
  //       labels: {
  //         colors: '#333',
  //       },
  //     },
  //     xaxis: {
  //       categories: labels,
  //     },
  //     yaxis: {
  //       title: {
  //         text: 'Error Rate (%)',
  //       },
  //     },
  //   };
  //   const series = [
  //     {
  //       name: 'Previous Year',
  //       data: values1,
  //     },
  //     {
  //       name: 'Current Year',
  //       data: values2,
  //     },
  //   ];
  //   return { options, series };
  // };

  // const PerformanceBenchmarkChartOptions = () => {
  //   const { labels, values1 } = extractChartData(apiChart3);
  //   const options = {
  //     chart: {
  //       type: 'line',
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
  //       width: [0, 3],
  //       curve: 'straight',
  //     },
  //     markers: {
  //       size: 5,
  //       colors: ['#BF00FF'],
  //     },
  //     colors: ['#A6E1FA', '#BF00FF'],
  //     legend: {
  //       position: 'top',
  //       horizontalAlign: 'center',
  //       labels: {
  //         colors: '#333',
  //       },
  //     },
  //     xaxis: {
  //       categories: labels,
  //     },
  //     yaxis: {
  //       title: {
  //         text: '(ms)',
  //       },
  //     },
  //   };
  //   const responseTimes = values1;
  //   const responseTrend = responseTimes.map((value) => value);
  //   const series = [
  //     {
  //       name: 'Response Time',
  //       type: 'column',
  //       data: responseTimes,
  //     },
  //     {
  //       name: 'Response Trend',
  //       type: 'line',
  //       data: responseTrend,
  //     },
  //   ];
  //   return { options, series };
  // };

  // const chart1Config = SystemDowntimeChartOptions();
  // const chart2Config = ErrorRateCurrentVsPreviousYearChartOptions();
  // const chart3Config = PerformanceBenchmarkChartOptions();

  const CHARTS_ARRAY = {
    // 1: {
    //   id: 1,
    //   title: 'System Downtime',
    //   chartType: 'line',
    //   options: chart1Config?.options,
    //   series: chart1Config?.series,
    //   onlyAllowChart: ['line', 'area', 'bar'],
    // },
    // 2: {
    //   id: 2,
    //   title: 'Error rate Current vs Previous year',
    //   chartType: 'line',
    //   options: chart2Config?.options,
    //   series: chart2Config?.series,
    //   onlyAllowChart: ['line', 'area', 'bar'],
    // },
    // 3: {
    //   id: 3,
    //   title: 'Performance Benchmark',
    //   chartType: 'line',
    //   options: chart3Config?.options,
    //   series: chart3Config?.series,
    //   onlyAllowChart: ['line', 'area', 'bar'],
    // },
  };

  return (
    <ChartSetup title="System Health" setToastAction={setToastAction} CHARTS_ARRAY={CHARTS_ARRAY} />
  );
}

export default SystemHealth;
