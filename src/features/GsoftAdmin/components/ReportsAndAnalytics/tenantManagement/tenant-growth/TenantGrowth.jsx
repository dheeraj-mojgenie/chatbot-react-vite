import React from 'react';
import ChartSetup from '../../charts-config/ChartLayout';

function TenantGrowth({ setToastAction }) {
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
        name: 'Tenant growth Trend',
        data: [
          { label: 'Jan', value: 90 },
          { label: 'Feb', value: 40 },
          { label: 'Mar', value: 45 },
          { label: 'Apr', value: 50 },
          { label: 'May', value: 49 },
          { label: 'Jun', value: 60 },
          { label: 'Jul', value: 40 },
          { label: 'Aug', value: 80 },
          { label: 'Sept', value: 75 },
          { label: 'Oct', value: 20 },
          { label: 'Nov', value: 99 },
          { label: 'Dec', value: 40 },
        ],
      },
    ],
  };

  // const apiChart2 = {
  //   series: [
  //     {
  //       name: 'Tenant shrinking Trend',
  //       data: [
  //         { label: 'Jan', value: 90 },
  //         { label: 'Feb', value: 40 },
  //         { label: 'Mar', value: 45 },
  //         { label: 'Apr', value: 50 },
  //         { label: 'May', value: 49 },
  //         { label: 'Jun', value: 60 },
  //         { label: 'Jul', value: 40 },
  //         { label: 'Aug', value: 80 },
  //         { label: 'Sept', value: 75 },
  //         { label: 'Oct', value: 20 },
  //         { label: 'Nov', value: 99 },
  //         { label: 'Dec', value: 40 },
  //       ],
  //     },
  //   ],
  // };

  const TenantGrowthTrendChartOptions = () => {
    const { labels, values1 } = extractChartData(apiChart1);
    const options = {
      chart: {
        id: 'line-chart',
        type: 'line',
        zoom: {
          enabled: false,
        },
      },
      xaxis: {
        categories: labels,
      },
      legend: {
        position: 'top',
        showForSingleSeries: true,
      },
      colors: ['#2828FF'],
      stroke: {
        width: 2,
        curve: 'straight',
      },
      markers: {
        size: 3,
      },
      yaxis: {
        axisBorder: {
          show: true,
        },
        axisTicks: {
          show: true,
        },
        labels: {
          formatter(value) {
            return `${value}K`;
          },
        },
        title: {
          text: 'No. of Registration',
          align: 'center',
        },
      },
      grid: {
        show: false,
      },
    };
    const series = [
      {
        name: 'Newly Registered Tenants',
        data: values1,
      },
    ];
    return { options, series };
  };

  // const TenantShrinkingTrendChartOptions = () => {
  //   const { labels, values1 } = extractChartData(apiChart2);
  //   const options = {
  //     chart: {
  //       id: 'line-chart',
  //       type: 'line',
  //       zoom: {
  //         enabled: false,
  //       },
  //     },
  //     xaxis: {
  //       categories: labels,
  //     },
  //     legend: {
  //       position: 'top',
  //       showForSingleSeries: true,
  //     },
  //     colors: ['#F01717'],
  //     stroke: {
  //       width: 2,
  //       curve: 'straight',
  //     },
  //     markers: {
  //       size: 3,
  //     },
  //     yaxis: {
  //       axisBorder: {
  //         show: true,
  //       },
  //       axisTicks: {
  //         show: true,
  //       },
  //       labels: {
  //         formatter(value) {
  //           return `${value}K`;
  //         },
  //       },
  //       title: {
  //         text: 'No. of Cancellation',
  //         align: 'center',
  //       },
  //     },

  //     grid: {
  //       show: false,
  //     },
  //   };
  //   const series = [
  //     {
  //       name: 'Cancelled Tenants',
  //       data: values1,
  //     },
  //   ];
  //   return { options, series };
  // };

  const chart1Config = TenantGrowthTrendChartOptions();
  // const chart2Config = TenantShrinkingTrendChartOptions();

  const CHARTS_ARRAY = {
    1: {
      id: 1,
      title: 'Tenant growth Trend',
      chartType: 'line',
      options: chart1Config?.options,
      series: chart1Config?.series,
      onlyAllowChart: ['line', 'area', 'bar'],
    },
    // 2: {
    //   id: 2,
    //   title: 'Tenant shrinking Trend',
    //   chartType: 'line',
    //   options: chart2Config?.options,
    //   series: chart2Config?.series,
    //   onlyAllowChart: ['line', 'area', 'bar'],
    // },
  };

  return (
    <ChartSetup title="Tenant Growth" setToastAction={setToastAction} CHARTS_ARRAY={CHARTS_ARRAY} />
  );
}

export default TenantGrowth;
