/* eslint-disable no-unused-vars */
import React from 'react';
import ChartSetup from '../../charts-config/ChartLayout';

function AlertReports({ setToastAction }) {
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
        name: 'Overall Wallet Usage',
        data: [
          { label: 'Server Performace', value: 30 },
          { label: 'Network Connectivity', value: 12 },
          { label: 'Database Issues', value: 10 },
          { label: 'Application Errors', value: 18 },
          { label: 'Monitoring Alerts', value: 16 },
          { label: 'Other Alerts', value: 5 },
        ],
      },
    ],
  };

  const apiChart2 = {
    series: [
      {
        name: 'Alert generated monthly',
        data: [
          { label: 'Jan', value: 15 },
          { label: 'Feb', value: 25 },
          { label: 'Mar', value: 40 },
          { label: 'Apr', value: 42 },
          { label: 'May', value: 50 },
          { label: 'Jun', value: 48 },
          { label: 'Jul', value: 65 },
          { label: 'Aug', value: 55 },
          { label: 'Sept', value: 50 },
          { label: 'Oct', value: 54 },
          { label: 'Nov', value: 53 },
          { label: 'Dec', value: 58 },
        ],
      },
    ],
  };

  // const KeyOperationalAlertsAndResolutionsChartOptions = () => {
  //   const { labels, values1 } = extractChartData(apiChart1);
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
  //     plotOptions: {
  //       bar: {
  //         columnWidth: '40%',
  //       },
  //     },
  //     xaxis: {
  //       categories: labels,
  //       labels: {
  //         rotate: -90,
  //         formatter: (value) => value.replace(' ', '\n'),
  //         style: {
  //           fontSize: '11px',
  //           fontWeight: '500',
  //           wordWrap: 'break-word',
  //           maxWidth: 50,
  //         },
  //       },
  //     },
  //     yaxis: {
  //       title: {
  //         text: 'No Of Alerts Generated',
  //         style: { fontSize: '11px', fontWeight: '500' },
  //       },
  //     },
  //     colors: ['#3f93ff'],
  //     legend: {
  //       position: 'top',
  //       labels: {
  //         style: {
  //           fontSize: '11px',
  //           fontWeight: '500',
  //         },
  //       },
  //     },
  //     dataLabels: {
  //       enabled: false,
  //     },
  //     grid: {
  //       show: true,
  //     },
  //   };
  //   const series = [
  //     {
  //       name: 'Alerts',
  //       data: values1,
  //     },
  //   ];
  //   return { options, series };
  // };

  // const AlertGeneratedMonthlyChartOptions = () => {
  //   const { labels, values1 } = extractChartData(apiChart2);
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
  //       curve: 'straight',
  //       width: 2,
  //     },
  //     markers: {
  //       size: 5,
  //     },
  //     xaxis: {
  //       categories: labels,
  //       labels: {
  //         show: false,
  //       },
  //       axisBorder: {
  //         show: false,
  //       },
  //       axisTicks: {
  //         show: false,
  //       },
  //     },
  //     yaxis: {
  //       title: {
  //         text: 'No. of Alerts',
  //         style: { fontSize: '12px', fontWeight: '500' },
  //       },
  //     },
  //     colors: ['#E74C3C'],
  //     legend: {
  //       position: 'top',
  //       labels: {
  //         style: {
  //           fontSize: '11px',
  //           fontWeight: '500',
  //         },
  //       },
  //     },
  //     dataLabels: {
  //       enabled: false,
  //     },
  //     grid: {
  //       show: true,
  //     },
  //   };
  //   const series = [
  //     {
  //       name: 'Alert Generated',
  //       data: values1,
  //     },
  //   ];
  //   return { options, series };
  // };

  // const chart1Config = KeyOperationalAlertsAndResolutionsChartOptions();
  // const chart2Config = AlertGeneratedMonthlyChartOptions();

  const CHARTS_ARRAY = {
    // 1: {
    //   id: 1,
    //   title: 'Key operational alerts and resolutions',
    //   chartType: 'bar',
    //   options: chart1Config?.options,
    //   series: chart1Config?.series,
    //   onlyAllowChart: ['line', 'area', 'bar'],
    // },
    // 2: {
    //   id: 2,
    //   title: 'Alert generated monthly',
    //   chartType: 'line',
    //   options: chart2Config?.options,
    //   series: chart2Config?.series,
    //   onlyAllowChart: ['line', 'area', 'bar'],
    // },
  };

  return (
    <ChartSetup title="Alert Reports" setToastAction={setToastAction} CHARTS_ARRAY={CHARTS_ARRAY} />
  );
}

export default AlertReports;
